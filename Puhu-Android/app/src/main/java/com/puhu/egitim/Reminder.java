package com.puhu.egitim;

import android.Manifest;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.os.Build;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Locale;

/**
 * Günlük hatırlatıcı: velinin seçtiği saatte telefonun kendi ürettiği bildirim. Sunucu yoktur.
 * Saat SharedPreferences'ta durur; metin, sayfanın gönderdiği plan özetinden (js/hatirla.js) o anda hesaplanır.
 * Kesin alarm izni istenmez. Aynı saate iki alarm kurulur, önce çalan ötekini ertesi güne taşır:
 * biri telefon kullanımdayken en çok 10 dakika içinde, öteki telefon derin uykudayken de (1 saate kadar gecikmeyle) çalar.
 */
public class Reminder extends BroadcastReceiver {
    private static final String ACTION = "com.puhu.egitim.REMIND";
    private static final String CHANNEL = "gunluk";
    private static final String KEY = "remind_at";
    private static final int ID = 1;

    @Override
    public void onReceive(Context ctx, Intent intent) {
        // Telefon yeniden başlayınca, uygulama güncellenince ya da saat değişince alarm yeniden kurulur
        if (intent != null && ACTION.equals(intent.getAction())) show(ctx);
        schedule(ctx);
    }

    private static SharedPreferences prefs(Context ctx) { return ctx.getSharedPreferences("puhu", Context.MODE_PRIVATE); }

    /** Saati ve bugünkü planın özetini kaydet, alarmı kur; saat boş ya da geçersizse hatırlatıcı kapanır. */
    static void set(Context ctx, String time, String day, int done, int total, String last, int streak) {
        SharedPreferences.Editor e = prefs(ctx).edit().putString("remind_day", day).putInt("remind_done", done)
                .putInt("remind_total", total).putString("remind_last", last).putInt("remind_streak", streak);
        if (ReminderText.parseTime(time) == null) e.remove(KEY); else e.putString(KEY, time);
        e.apply();
        schedule(ctx);
    }

    static void schedule(Context ctx) {
        AlarmManager am = ctx.getSystemService(AlarmManager.class);
        if (am == null) return;
        PendingIntent near = alarm(ctx, 0), idle = alarm(ctx, 1);
        int[] t = ReminderText.parseTime(prefs(ctx).getString(KEY, ""));
        if (t == null) { am.cancel(near); am.cancel(idle); return; }
        long at = ReminderText.next(t[0], t[1], Calendar.getInstance());
        am.setWindow(AlarmManager.RTC_WAKEUP, at, 10L * 60 * 1000, near);
        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, idle);
    }

    private static PendingIntent alarm(Context ctx, int req) {
        Intent i = new Intent(ctx, Reminder.class).setAction(ACTION);
        return PendingIntent.getBroadcast(ctx, req, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static NotificationManager manager(Context ctx) {
        NotificationManager nm = ctx.getSystemService(NotificationManager.class);
        NotificationChannel ch = new NotificationChannel(CHANNEL, "Günlük hatırlatıcı", NotificationManager.IMPORTANCE_DEFAULT);
        ch.setDescription("Seçtiğin saatte günde bir kez gelir");
        nm.createNotificationChannel(ch); // kanal varsa kullanıcının ayarına dokunmaz
        return nm;
    }

    static boolean hasPermission(Context ctx) {
        return Build.VERSION.SDK_INT < 33 || ctx.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
    }

    /** İzin verilmiş ve kullanıcı bildirimleri telefon ayarlarından kapatmamış mı? */
    static boolean allowed(Context ctx) {
        NotificationManager nm = manager(ctx);
        NotificationChannel ch = nm.getNotificationChannel(CHANNEL);
        return hasPermission(ctx) && nm.areNotificationsEnabled() && (ch == null || ch.getImportance() != NotificationManager.IMPORTANCE_NONE);
    }

    /** Uygulama açılınca bekleyen hatırlatma kalkar. */
    static void clear(Context ctx) {
        NotificationManager nm = ctx.getSystemService(NotificationManager.class);
        if (nm != null) nm.cancel(ID);
    }

    private static void show(Context ctx) {
        if (MainActivity.visible || !allowed(ctx)) return; // çocuk zaten uygulamadaysa bölme
        SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd", Locale.US);
        Calendar c = Calendar.getInstance();
        String today = f.format(c.getTime());
        c.add(Calendar.DAY_OF_YEAR, -1);
        SharedPreferences p = prefs(ctx);
        String[] m = ReminderText.message(today, f.format(c.getTime()), p.getString("remind_day", ""), p.getInt("remind_done", 0),
                p.getInt("remind_total", 0), p.getString("remind_last", ""), p.getInt("remind_streak", 0));
        if (m == null) return;
        Notification n = new Notification.Builder(ctx, CHANNEL)
                .setSmallIcon(R.drawable.ic_notif)
                .setColor(Color.parseColor("#5B3FD9"))
                .setContentTitle(m[0])
                .setContentText(m[1])
                .setStyle(new Notification.BigTextStyle().bigText(m[1]))
                .setCategory(Notification.CATEGORY_REMINDER)
                .setContentIntent(PendingIntent.getActivity(ctx, 2, new Intent(ctx, MainActivity.class)
                        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE))
                .setAutoCancel(true)
                .setOnlyAlertOnce(true) // iki alarm aynı anda çalarsa ikinci kez ses çıkmasın
                .setTimeoutAfter(12L * 60 * 60 * 1000)
                .build();
        manager(ctx).notify(ID, n);
    }
}
