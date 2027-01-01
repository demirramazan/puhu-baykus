package com.puhu.egitim;

import java.util.Calendar;

/** Günlük hatırlatıcının metni ve zamanı. Android sınıfı kullanmaz; bu yüzden telefon olmadan da sınanabilir. */
final class ReminderText {
    private ReminderText() { }

    /** "18:30" → {18, 30}; geçersizse null. */
    static int[] parseTime(String s) {
        if (s == null || !s.matches("([01][0-9]|2[0-3]):[0-5][0-9]")) return null;
        return new int[]{Integer.parseInt(s.substring(0, 2)), Integer.parseInt(s.substring(3))};
    }

    /** Verilen andan sonraki ilk hatırlatma anı: bugün o saat geçtiyse yarın. */
    static long next(int hour, int minute, Calendar now) {
        Calendar c = (Calendar) now.clone();
        c.set(Calendar.HOUR_OF_DAY, hour);
        c.set(Calendar.MINUTE, minute);
        c.set(Calendar.SECOND, 0);
        c.set(Calendar.MILLISECOND, 0);
        if (c.getTimeInMillis() <= now.getTimeInMillis()) c.add(Calendar.DAY_OF_YEAR, 1);
        return c.getTimeInMillis();
    }

    /**
     * Bildirim metni: {başlık, metin}. Bugünün planı bittiyse null (bildirim gösterilmez).
     * Çocuğun adı yazılmaz: bildirim kilit ekranında görünebilir.
     *
     * @param today     bugün (yyyy-MM-dd)
     * @param yesterday dün (yyyy-MM-dd)
     * @param day       planın ait olduğu gün; bugün değilse plana henüz bakılmamıştır
     * @param last      en son çalışılan gün, streak o güne kadarki seri
     */
    static String[] message(String today, String yesterday, String day, int done, int total, String last, int streak) {
        boolean bugun = today.equals(day);
        if (bugun && total > 0 && done >= total) return null;
        if (bugun && done > 0) return new String[]{"Bugünün planında az kaldı 🦉", done + " iş bitti, " + (total - done) + " iş kaldı."};
        String text = "Bugünün planı hazır: üç kısa iş.";
        if (streak > 1 && (today.equals(last) || yesterday.equals(last))) text += " " + streak + " günlük serin sürüyor.";
        return new String[]{"Puhu seni bekliyor 🦉", text};
    }
}
