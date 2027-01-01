// Puhu 3D-tarzı parlak vektör ikon seti (4. sınıf için canlı, sıcak, cihazdan bağımsız).
// Her ikon kendi gradyan kimliklerini kullanır (çakışma olmaz) ve tamamen çevrimdışı çalışır.
window.IC = (function () {
  "use strict";
  var uid = 0;

  var DEFS = {
    // TÜRKÇE: Kırmızı-altın açık hikâye kitabı ve sarı kurşun kalem
    tr: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF6B81"/><stop offset="100%" stop-color="#C9184A"/></linearGradient>' +
        '<linearGradient id="' + p + 'p" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFDF7"/><stop offset="100%" stop-color="#F2E6D0"/></linearGradient>' +
        '<linearGradient id="' + p + 'k" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE066"/><stop offset="100%" stop-color="#F59F00"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="32" cy="57" rx="22" ry="4" fill="#231942" opacity=".14"/>' +
        '<path d="M8 19 C8 16 11 14 14 15 L31 19 L48 15 C51 14 54 16 54 19 L54 49 C54 52 51 54 48 53 L31 50 L14 53 C11 54 8 52 8 49Z" fill="url(#' + p + 'c)"/>' +
        '<path d="M11 17 C17 15 25 16 31 20 L31 48 C25 45 17 45 11 47Z" fill="url(#' + p + 'p)"/>' +
        '<path d="M51 17 C45 15 37 16 31 20 L31 48 C37 45 45 45 51 47Z" fill="#FFF9ED"/>' +
        '<path d="M31 20 V48" stroke="#D8C7A8" stroke-width="1.8"/>' +
        '<path d="M15 24 H26 M15 29 H27 M15 34 H24 M36 24 H47 M36 29 H46 M36 34 H43" stroke="#C5B293" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M21 47 V56 L24 53 L27 56 V47Z" fill="#FFD166"/>' +
        '<g transform="rotate(34 45 25)">' +
        '<rect x="41" y="8" width="8" height="27" rx="2.5" fill="url(#' + p + 'k)"/>' +
        '<rect x="41" y="8" width="8" height="6" rx="2" fill="#FF758F"/>' +
        '<rect x="41" y="13" width="8" height="2.8" fill="#CED4DA"/>' +
        '<path d="M41 35 L45 43 L49 35Z" fill="#F4CFA0"/>' +
        '<path d="M43.5 40 L45 43 L46.5 40Z" fill="#2B2D42"/>' +
        '<rect x="42.5" y="16" width="2" height="17" rx="1" fill="#FFF" opacity=".45"/>' +
        '</g>';
    },

    // MATEMATİK: Parlak 3D 4 işlem taşları (+ − × ÷)
    mat: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4CC9F0"/><stop offset="100%" stop-color="#1D70B8"/></linearGradient>' +
        '<linearGradient id="' + p + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF9F1C"/><stop offset="100%" stop-color="#E85D04"/></linearGradient>' +
        '<linearGradient id="' + p + 'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#52D681"/><stop offset="100%" stop-color="#1B8A4B"/></linearGradient>' +
        '<linearGradient id="' + p + 'd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#B388FF"/><stop offset="100%" stop-color="#6A4CF0"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="32" cy="58" rx="22" ry="4" fill="#231942" opacity=".14"/>' +
        '<rect x="8" y="8" width="22" height="22" rx="7" fill="url(#' + p + 'a)"/>' +
        '<rect x="10" y="10" width="18" height="6" rx="3" fill="#FFF" opacity=".28"/>' +
        '<path d="M19 14 V24 M14 19 H24" stroke="#FFF" stroke-width="3.4" stroke-linecap="round"/>' +
        '<rect x="34" y="8" width="22" height="22" rx="7" fill="url(#' + p + 'b)"/>' +
        '<rect x="36" y="10" width="18" height="6" rx="3" fill="#FFF" opacity=".28"/>' +
        '<path d="M40 19 H50" stroke="#FFF" stroke-width="3.6" stroke-linecap="round"/>' +
        '<rect x="8" y="34" width="22" height="22" rx="7" fill="url(#' + p + 'c)"/>' +
        '<rect x="10" y="36" width="18" height="6" rx="3" fill="#FFF" opacity=".25"/>' +
        '<path d="M15 41 L23 49 M23 41 L15 49" stroke="#FFF" stroke-width="3.4" stroke-linecap="round"/>' +
        '<rect x="34" y="34" width="22" height="22" rx="7" fill="url(#' + p + 'd)"/>' +
        '<rect x="36" y="36" width="18" height="6" rx="3" fill="#FFF" opacity=".25"/>' +
        '<path d="M40 45 H50" stroke="#FFF" stroke-width="3.2" stroke-linecap="round"/>' +
        '<circle cx="45" cy="40" r="2.1" fill="#FFF"/><circle cx="45" cy="50" r="2.1" fill="#FFF"/>';
    },

    // FEN BİLİMLERİ: Parlayan yeşil-turkuaz cam deney balonu ve kabarcıklar
    fen: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E0FBFC"/><stop offset="100%" stop-color="#B8E0F6"/></linearGradient>' +
        '<linearGradient id="' + p + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38F9D7"/><stop offset="100%" stop-color="#059669"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="32" cy="58" rx="19" ry="4" fill="#231942" opacity=".14"/>' +
        '<path d="M25 14 H39 V24 L52 46 C54 50 51 55 46 55 H18 C13 55 10 50 12 46 L25 24Z" fill="url(#' + p + 'g)" stroke="#63B3ED" stroke-width="2"/>' +
        '<path d="M19 36 Q26 33 32 36 T45 36 L50 46 C51.5 49.5 49 53 45.5 53 H18.5 C15 53 12.5 49.5 14 46Z" fill="url(#' + p + 'l)"/>' +
        '<rect x="22" y="10" width="20" height="5.5" rx="2.7" fill="#3B82F6"/>' +
        '<path d="M27 25 L19 42" stroke="#FFF" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
        '<circle cx="27" cy="46" r="3" fill="#FFF" opacity=".65"/><circle cx="36" cy="43" r="2.2" fill="#FFF" opacity=".75"/>' +
        '<circle cx="33" cy="30" r="2.4" fill="#38F9D7"/><circle cx="29" cy="19" r="2" fill="#6EE7B7"/>' +
        '<circle cx="41" cy="11" r="2.6" fill="#34D399" opacity=".9"/>' +
        '<path d="M49 17 l1.6-4 1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6z" fill="#FFD166"/>';
    },

    // SOSYAL BİLGİLER: 3D Dünya küresi, altın meridyeni ve ahşap kaide
    sos: function (p) {
      return '<defs>' +
        '<radialGradient id="' + p + 'o" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#60D3FF"/><stop offset="55%" stop-color="#1D8FE1"/><stop offset="100%" stop-color="#134E9B"/></radialGradient>' +
        '<linearGradient id="' + p + 'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D99B52"/><stop offset="100%" stop-color="#8C5220"/></linearGradient>' +
        '<clipPath id="' + p + 'cl"><circle cx="31" cy="28" r="18"/></clipPath>' +
        '</defs>' +
        '<ellipse cx="32" cy="58" rx="18" ry="3.5" fill="#231942" opacity=".15"/>' +
        '<path d="M44 12 A22 22 0 0 1 19 46" fill="none" stroke="#F4A261" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="29" y="47" width="6" height="6" rx="2" fill="#E09F3E"/>' +
        '<path d="M19 55 C19 51 24 50 32 50 C40 50 45 51 45 55 C45 56.5 43 57 41 57 H23 C21 57 19 56.5 19 55Z" fill="url(#' + p + 'w)"/>' +
        '<circle cx="31" cy="28" r="18" fill="url(#' + p + 'o)"/>' +
        '<g clip-path="url(#' + p + 'cl)">' +
        '<path d="M16 20 Q23 15 28 21 Q26 27 22 29 Q25 36 21 41 L14 38Z" fill="#52C41A"/>' +
        '<path d="M33 13 Q42 14 47 21 Q44 27 38 26 Q35 31 41 37 Q37 43 32 39 Q30 33 34 27 Q31 21 33 13Z" fill="#6DD432"/>' +
        '<ellipse cx="24" cy="20" rx="6" ry="3.5" transform="rotate(-28 24 20)" fill="#FFF" opacity=".35"/>' +
        '</g>';
    },

    // İNGİLİZCE: Parlak 3D konuşma balonu içinde renkli yıldızlı dil rozeti (GB yazısı olmadan!)
    ing: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8B72FF"/><stop offset="100%" stop-color="#4C2FD6"/></linearGradient>' +
        '<linearGradient id="' + p + 'y" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE066"/><stop offset="100%" stop-color="#F77F00"/></linearGradient>' +
        '<clipPath id="' + p + 'f"><circle cx="29" cy="28" r="13"/></clipPath>' +
        '</defs>' +
        '<ellipse cx="32" cy="58" rx="19" ry="3.8" fill="#231942" opacity=".14"/>' +
        '<path d="M10 26 C10 15 19 8 31 8 C43 8 52 15 52 26 C52 37 43 44 31 44 C27 44 23 43.2 20 41.8 L11 47 L14 38 C11.4 34.7 10 30.6 10 26Z" fill="url(#' + p + 'b)"/>' +
        '<ellipse cx="24" cy="14" rx="10" ry="3.5" fill="#FFF" opacity=".24"/>' +
        '<g clip-path="url(#' + p + 'f)">' +
        '<rect x="16" y="15" width="26" height="26" fill="#1D4ED8"/>' +
        '<path d="M16 15 L42 41 M42 15 L16 41" stroke="#FFF" stroke-width="5"/>' +
        '<path d="M16 15 L42 41 M42 15 L16 41" stroke="#EF233C" stroke-width="2.2"/>' +
        '<path d="M29 15 V41 M16 28 H42" stroke="#FFF" stroke-width="6.5"/>' +
        '<path d="M29 15 V41 M16 28 H42" stroke="#EF233C" stroke-width="3.6"/>' +
        '</g>' +
        '<circle cx="29" cy="28" r="13" fill="none" stroke="#FFF" stroke-width="2.2"/>' +
        '<path d="M36 40 C36 33 42 29 48 29 C54 29 58 33 58 39 C58 45 54 49 48 49 C46 49 44 48.5 42.5 47.8 L37 51 L38.5 45.8 C36.9 44.2 36 42.2 36 40Z" fill="url(#' + p + 'y)"/>' +
        '<circle cx="43.5" cy="39" r="2" fill="#FFF"/><circle cx="48.5" cy="39" r="2" fill="#FFF"/><circle cx="53.5" cy="39" r="2" fill="#FFF"/>';
    },

    // DİN KÜLTÜRÜ: Turkuaz kubbeli, altın hilalli sıcak 3D cami
    din: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38D9A9"/><stop offset="100%" stop-color="#0C8599"/></linearGradient>' +
        '<linearGradient id="' + p + 'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF9EB"/><stop offset="100%" stop-color="#EADBC2"/></linearGradient>' +
        '<linearGradient id="' + p + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE066"/><stop offset="100%" stop-color="#F59F00"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="32" cy="58" rx="22" ry="3.8" fill="#231942" opacity=".14"/>' +
        '<rect x="10" y="21" width="6.5" height="33" rx="2" fill="url(#' + p + 'w)"/>' +
        '<path d="M9.5 22 L13.25 12 L17 22Z" fill="url(#' + p + 'd)"/>' +
        '<rect x="47.5" y="21" width="6.5" height="33" rx="2" fill="url(#' + p + 'w)"/>' +
        '<path d="M47 22 L50.75 12 L54.5 22Z" fill="url(#' + p + 'd)"/>' +
        '<path d="M18 35 C18 22 25 16 32 16 C39 16 46 22 46 35Z" fill="url(#' + p + 'd)"/>' +
        '<path d="M23 30 C24 23 28 19 31 19" stroke="#FFF" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".45"/>' +
        '<rect x="15" y="34" width="34" height="21" rx="4" fill="url(#' + p + 'w)"/>' +
        '<path d="M26 55 V44 C26 40 29 38 32 38 C35 38 38 40 38 44 V55Z" fill="#0C8599"/>' +
        '<path d="M32 5.5 A4.8 4.8 0 1 0 36.2 13.2 A3.6 3.6 0 1 1 32 5.5Z" fill="url(#' + p + 'g)"/>' +
        '<path d="M31.5 13.8 V17" stroke="#F59F00" stroke-width="2" stroke-linecap="round"/>';
    },

    // MANTIK: Parlayan altın ampul + 3D yapboz kıvılcımı
    man: function (p) {
      return '<defs>' +
        '<radialGradient id="' + p + 'b" cx="38%" cy="32%" r="65%"><stop offset="0%" stop-color="#FFF3A1"/><stop offset="55%" stop-color="#FFD166"/><stop offset="100%" stop-color="#F59F00"/></radialGradient>' +
        '<linearGradient id="' + p + 'm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#94A3B8"/><stop offset="100%" stop-color="#475569"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="32" cy="58" rx="14" ry="3.5" fill="#231942" opacity=".14"/>' +
        '<path d="M32 6 V11 M13 15 L17 19 M51 15 L47 19 M9 30 H14 M50 30 H55" stroke="#FFB703" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M32 14 C22 14 16 21 16 30 C16 36 20 40 23 44 L24 47 H40 L41 44 C44 40 48 36 48 30 C48 21 42 14 32 14Z" fill="url(#' + p + 'b)"/>' +
        '<ellipse cx="25" cy="24" rx="4.5" ry="7" transform="rotate(-24 25 24)" fill="#FFF" opacity=".5"/>' +
        '<path d="M27 32 Q32 26 37 32 M32 30 V41" stroke="#D97706" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<rect x="24" y="46" width="16" height="5" rx="2.5" fill="url(#' + p + 'm)"/>' +
        '<rect x="26" y="51" width="12" height="4.5" rx="2.2" fill="#64748B"/>' +
        '<path d="M29 55.5 H35 A3 3 0 0 1 29 55.5Z" fill="#334155"/>';
    },

    // SÖZLÜK: Mor 3D kitap + parlak cam büyüteç
    sozluk: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'k" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#A855F7"/><stop offset="100%" stop-color="#6B21A8"/></linearGradient>' +
        '<radialGradient id="' + p + 'g" cx="35%" cy="35%" r="65%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#BAE6FD"/></radialGradient>' +
        '</defs>' +
        '<ellipse cx="30" cy="58" rx="19" ry="3.8" fill="#231942" opacity=".14"/>' +
        '<rect x="11" y="10" width="33" height="44" rx="7" fill="url(#' + p + 'k)"/>' +
        '<rect x="11" y="10" width="8" height="44" rx="4" fill="#581C87"/>' +
        '<rect x="22" y="16" width="17" height="10" rx="3" fill="#FFF" opacity=".92"/>' +
        '<path d="M25 20 H36 M25 23 H33" stroke="#9333EA" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="15" y="46" width="26" height="5" rx="2.5" fill="#F3E8FF"/>' +
        '<path d="M47 45 L55 53" stroke="#F59F00" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="40" cy="38" r="11" fill="url(#' + p + 'g)" stroke="#38BDF8" stroke-width="3.5"/>' +
        '<path d="M35 33 Q38 30 42 32" stroke="#FFF" stroke-width="2.5" stroke-linecap="round" fill="none"/>';
    },

    // GELİŞİMİM: Gökkuşağı 3D yükselen sütunlar + altın yıldız
    gelisim: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#60D3FF"/><stop offset="100%" stop-color="#2563EB"/></linearGradient>' +
        '<linearGradient id="' + p + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#52D681"/><stop offset="100%" stop-color="#15803D"/></linearGradient>' +
        '<linearGradient id="' + p + 'c" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFE066"/><stop offset="100%" stop-color="#F59F00"/></linearGradient>' +
        '</defs>' +
        '<rect x="10" y="36" width="11" height="18" rx="4" fill="url(#' + p + 'a)"/>' +
        '<rect x="26" y="26" width="11" height="28" rx="4" fill="url(#' + p + 'b)"/>' +
        '<rect x="42" y="15" width="11" height="39" rx="4" fill="url(#' + p + 'c)"/>' +
        '<path d="M12 28 L28 19 L46 9" stroke="#FFF" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<polygon points="48,4 50,9 55,9 51,12 52.5,17 48,14 43.5,17 45,12 41,9 46,9" fill="#FFD166"/>';
    },

    // TAKİBİM: 3D kontrol panosu ve yeşil tikler
    takip: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFB703"/><stop offset="100%" stop-color="#D97706"/></linearGradient>' +
        '</defs>' +
        '<rect x="12" y="11" width="40" height="46" rx="8" fill="url(#' + p + 'b)"/>' +
        '<rect x="16" y="16" width="32" height="37" rx="5" fill="#FFFDF7"/>' +
        '<rect x="23" y="7" width="18" height="9" rx="4" fill="#64748B"/>' +
        '<circle cx="32" cy="11.5" r="2" fill="#FFF"/>' +
        '<path d="M21 26 L23.5 28.5 L28 23.5 M21 35 L23.5 37.5 L28 32.5" stroke="#22A861" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M31 26 H43 M31 35 H43 M22 44 H40" stroke="#94A3B8" stroke-width="2.6" stroke-linecap="round"/>';
    },

    // ANA SAYFA: Şirin 3D kırmızı çatılı ev
    home: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'r" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF6B6B"/><stop offset="100%" stop-color="#D62828"/></linearGradient>' +
        '<linearGradient id="' + p + 'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF8E8"/><stop offset="100%" stop-color="#F1DEC9"/></linearGradient>' +
        '</defs>' +
        '<path d="M14 30 H50 V52 C50 54.5 48 56 45.5 56 H18.5 C16 56 14 54.5 14 52Z" fill="url(#' + p + 'w)"/>' +
        '<path d="M8 31 L32 10 L56 31" fill="none" stroke="url(#' + p + 'r)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M12 31 L32 14 L52 31Z" fill="url(#' + p + 'r)"/>' +
        '<path d="M26 56 V42 C26 39 28.5 37 32 37 C35.5 37 38 39 38 42 V56Z" fill="#5B3FD9"/>' +
        '<circle cx="35" cy="47" r="1.6" fill="#FFD166"/>' +
        '<circle cx="32" cy="26" r="4.2" fill="#90E0EF" stroke="#FFF" stroke-width="1.8"/>';
    },

    // KONULAR: 3 renkli kitap yığını
    konular: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'a" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#0284C7"/></linearGradient>' +
        '<linearGradient id="' + p + 'b" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#4ADE80"/><stop offset="100%" stop-color="#16A34A"/></linearGradient>' +
        '<linearGradient id="' + p + 'c" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#FF758F"/><stop offset="100%" stop-color="#E11D48"/></linearGradient>' +
        '</defs>' +
        '<rect x="10" y="39" width="44" height="14" rx="5" fill="url(#' + p + 'a)"/>' +
        '<rect x="14" y="43" width="35" height="6" rx="3" fill="#E0F2FE"/>' +
        '<rect x="13" y="25" width="41" height="14" rx="5" fill="url(#' + p + 'b)"/>' +
        '<rect x="17" y="29" width="32" height="6" rx="3" fill="#DCFCE7"/>' +
        '<rect x="10" y="11" width="42" height="14" rx="5" fill="url(#' + p + 'c)"/>' +
        '<rect x="14" y="15" width="33" height="6" rx="3" fill="#FFE4E6"/>' +
        '<path d="M40 11 V23 L43 20.5 L46 23 V11Z" fill="#FFD166"/>';
    },

    // OYUNLAR: 3D mor-turuncu oyun kumandası
    oyunlar: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#4C1D95"/></linearGradient>' +
        '</defs>' +
        '<path d="M18 20 H46 C53 20 58 26 57 35 L55 46 C54 51 49 53 45 49 L39 43 H25 L19 49 C15 53 10 51 9 46 L7 35 C6 26 11 20 18 20Z" fill="url(#' + p + 'g)"/>' +
        '<path d="M17 24 H47" stroke="#FFF" stroke-width="2.5" stroke-linecap="round" opacity=".28"/>' +
        '<path d="M21 29 V39 M16 34 H26" stroke="#FFE066" stroke-width="3.6" stroke-linecap="round"/>' +
        '<circle cx="43" cy="30" r="3" fill="#FF6B81"/><circle cx="48" cy="35" r="3" fill="#38F9D7"/>' +
        '<circle cx="38" cy="35" r="3" fill="#FFD166"/><circle cx="43" cy="40" r="3" fill="#60D3FF"/>';
    },

    // DENEMELER: Parlak 3D altın kupa
    denemeler: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF099"/><stop offset="45%" stop-color="#FFD166"/><stop offset="100%" stop-color="#E08E00"/></linearGradient>' +
        '</defs>' +
        '<path d="M18 17 H11 C9 17 8 20 9.5 24 C11 29 15 31 20 31" fill="none" stroke="#F59F00" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M46 17 H53 C55 17 56 20 54.5 24 C53 29 49 31 44 31" fill="none" stroke="#F59F00" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M18 12 H46 V26 C46 35 40 41 32 41 C24 41 18 35 18 26Z" fill="url(#' + p + 'g)"/>' +
        '<path d="M23 16 V26 C23 30 25 33 27 35" stroke="#FFF" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/>' +
        '<rect x="28" y="40" width="8" height="9" rx="2" fill="#E08E00"/>' +
        '<rect x="20" y="48" width="24" height="7" rx="3.5" fill="#B45309"/>' +
        '<polygon points="32,17 34,22 39,22 35,25 36.5,30 32,27 27.5,30 29,25 25,22 30,22" fill="#FFF"/>';
    },

    // BURSLULUK KAMPI: 3D hedef tahtası ve tam isabet ok
    kamp: function (p) {
      return '<defs>' +
        '<radialGradient id="' + p + 'r" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#FF758F"/><stop offset="100%" stop-color="#C9184A"/></radialGradient>' +
        '</defs>' +
        '<circle cx="30" cy="34" r="22" fill="url(#' + p + 'r)"/>' +
        '<circle cx="30" cy="34" r="15" fill="#FFF"/>' +
        '<circle cx="30" cy="34" r="8.5" fill="#EF233C"/>' +
        '<circle cx="30" cy="34" r="3.5" fill="#FFD166"/>' +
        '<path d="M31 33 L52 12" stroke="#1E293B" stroke-width="3.6" stroke-linecap="round"/>' +
        '<path d="M47 17 L50 8 L56 14Z M47 17 L56 14 L52 21Z" fill="#38BDF8"/>' +
        '<circle cx="30" cy="34" r="2.2" fill="#FFF"/>';
    },

    // PUHU'YA SOR: Parlak 3D sohbet balonu + sihirli yıldızlar
    sor: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 's" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#E4DCFF"/></linearGradient>' +
        '</defs>' +
        '<path d="M10 28 C10 16 20 9 32 9 C44 9 54 16 54 28 C54 40 44 47 32 47 C27.5 47 23.5 46 20 44.3 L10 50 L13.5 40.5 C11.2 37 10 32.7 10 28Z" fill="url(#' + p + 's)"/>' +
        '<polygon points="32,16 34.8,23.5 42.5,26 34.8,28.5 32,36 29.2,28.5 21.5,26 29.2,23.5" fill="#7B2CBF"/>' +
        '<polygon points="44,15 45.4,18.4 49,19.6 45.4,20.8 44,24.2 42.6,20.8 39,19.6 42.6,18.4" fill="#FFD166"/>' +
        '<circle cx="21" cy="34" r="2.4" fill="#F15BB5"/>';
    },

    // YANLIŞLARIM: 3D yenileme okları + altın yıldız
    yanlis: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'y" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#D8F3FF"/></linearGradient>' +
        '</defs>' +
        '<path d="M18 26 A15 15 0 0 1 44 20" fill="none" stroke="url(#' + p + 'y)" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M46 13 L47 24 L36 22Z" fill="#FFF"/>' +
        '<path d="M46 38 A15 15 0 0 1 20 44" fill="none" stroke="#FFD166" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M18 51 L17 40 L28 42Z" fill="#FFD166"/>' +
        '<polygon points="32,24 34,29 39.5,29 35,32.5 36.8,37.5 32,34.3 27.2,37.5 29,32.5 24.5,29 30,29" fill="#FFF"/>';
    },

    // Açık zemin için koyu renkli sürüm
    yanlisK: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'y" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#1D70B8"/></linearGradient>' +
        '</defs>' +
        '<path d="M18 26 A15 15 0 0 1 44 20" fill="none" stroke="url(#' + p + 'y)" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M46 13 L47 24 L36 22Z" fill="#1D70B8"/>' +
        '<path d="M46 38 A15 15 0 0 1 20 44" fill="none" stroke="#F08C00" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M18 51 L17 40 L28 42Z" fill="#F08C00"/>' +
        '<polygon points="32,24 34,29 39.5,29 35,32.5 36.8,37.5 32,34.3 27.2,37.5 29,32.5 24.5,29 30,29" fill="#E5384F"/>';
    },

    // VİDEOLAR: 3D kırmızı oynat ekranı
    video: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'v" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF5C72"/><stop offset="100%" stop-color="#C9184A"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="32" cy="56" rx="20" ry="3.5" fill="#231942" opacity=".14"/>' +
        '<rect x="7" y="14" width="50" height="36" rx="12" fill="url(#' + p + 'v)"/>' +
        '<rect x="11" y="17" width="42" height="9" rx="4.5" fill="#FFF" opacity=".24"/>' +
        '<path d="M27 23 L43 32 L27 41Z" fill="#FFF" stroke="#FFF" stroke-width="2" stroke-linejoin="round"/>';
    },

    // GEÇMİŞ SINAVLAR: 3D sarı klasör + sınav kâğıdı + yıldız mühür
    gecmis: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFD166"/><stop offset="100%" stop-color="#F59F00"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="32" cy="57" rx="21" ry="3.5" fill="#231942" opacity=".14"/>' +
        '<path d="M9 17 C9 14 11.5 12 14.5 12 H25 L29 17 H49.5 C52.5 17 55 19.5 55 22.5 V48 C55 51 52.5 53 49.5 53 H14.5 C11.5 53 9 51 9 48Z" fill="#E08E00"/>' +
        '<rect x="16" y="15" width="32" height="22" rx="4" fill="#FFFDF7"/>' +
        '<path d="M21 21 H42 M21 26 H36" stroke="#94A3B8" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M8 26 C8 23.5 10 22 12.5 22 H51.5 C54 22 56 23.5 56 26 L54 49 C54 51.5 52 53 49.5 53 H14.5 C12 53 10 51.5 10 49Z" fill="url(#' + p + 'f)"/>' +
        '<rect x="13" y="25" width="38" height="4.5" rx="2" fill="#FFF" opacity=".35"/>' +
        '<circle cx="44" cy="42" r="6" fill="#EF233C"/>' +
        '<path d="M41.5 42 L43.3 43.8 L46.8 40" stroke="#FFF" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    },

    // BU MU, O MU?: üst üste iki kart (mavi ve turuncu) + yer değiştirme okları
    karistir: function (p) {
      return '<defs>' +
        '<linearGradient id="' + p + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4DABF7"/><stop offset="100%" stop-color="#1864AB"/></linearGradient>' +
        '<linearGradient id="' + p + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFA94D"/><stop offset="100%" stop-color="#D9480F"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="32" cy="57" rx="22" ry="3.5" fill="#231942" opacity=".14"/>' +
        '<rect x="8" y="9" width="28" height="38" rx="7" fill="url(#' + p + 'a)" transform="rotate(-8 22 28)"/>' +
        '<rect x="28" y="15" width="28" height="38" rx="7" fill="url(#' + p + 'b)" transform="rotate(8 42 34)"/>' +
        '<circle cx="32" cy="32" r="13" fill="#FFF"/>' +
        '<path d="M25 28.5 H38 M34.5 25 L38.3 28.5 L34.5 32 M39 36 H26 M29.5 32.5 L25.7 36 L29.5 39.5" stroke="#5B3FD9" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    }
  };

  function svg(name, size) {
    var fn = DEFS[name];
    if (!fn) return "";
    size = size || 36;
    var p = "ic" + (++uid) + "_";
    return '<svg class="ico" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true">' + fn(p) + "</svg>";
  }

  return { svg: svg, has: function (n) { return !!DEFS[n]; } };
})();
