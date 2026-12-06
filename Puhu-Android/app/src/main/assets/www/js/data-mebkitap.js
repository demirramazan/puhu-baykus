// MEB ODSGM 4. sınıf çalışma kitapları (birleştirilmiş fasiküller).
// Her ünite, çoktan seçmeli soruları 18–20'şerlik "parça"lara bölünmüş hâlde tutulur:
//   parts[].q      -> kitaptaki soru numarası aralığı
//   parts[].pages  -> o soruların bulunduğu PDF sayfaları (Çöz ekranında yalnız bunlar gösterilir)
//   parts[].key    -> kitabın kendi cevap anahtarından o aralığın cevapları (X = anahtarda harf yok)
// units[].mc       -> ünitedeki çoktan seçmeli sorular bu sayfalarda biter; sonrası etkinlik/açık uçlu.
// Sayfa aralıkları ve anahtarlar PDF'lerden makineyle çıkarılıp örnekleme ile kontrol edildi.
window.MEB_WORKBOOKS = [
 {
  "id": "mk_4turkce2",
  "s": "tr",
  "t": "Türkçe",
  "url": "https://cdn.eba.gov.tr/yardimcikaynaklar/2022/01/odsgm/ekitap/veri/4turkce_2.pdf",
  "pages": 410,
  "units": [
   {
    "name": "1. ve 2. Temalar",
    "start": 10,
    "end": 113,
    "keyPage": 107,
    "mc": [
     10,
     47
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       10,
       17
      ],
      "key": "CADCBACBBCDADCDCDA"
     },
     {
      "q": [
       19,
       36
      ],
      "pages": [
       18,
       25
      ],
      "key": "CBAADBCADDCACDCBDB"
     },
     {
      "q": [
       37,
       54
      ],
      "pages": [
       26,
       32
      ],
      "key": "BDACCABDAXCCAABBDD"
     },
     {
      "q": [
       55,
       73
      ],
      "pages": [
       33,
       41
      ],
      "key": "BDBABACBADDACDBACBC"
     },
     {
      "q": [
       74,
       87
      ],
      "pages": [
       42,
       47
      ],
      "key": "BDCBBACDABDABD"
     }
    ]
   },
   {
    "name": "3. ve 4. Temalar",
    "start": 114,
    "end": 221,
    "keyPage": 215,
    "mc": [
     114,
     151
    ],
    "parts": [
     {
      "q": [
       1,
       21
      ],
      "pages": [
       114,
       119
      ],
      "key": "BADCDBDBCBDAAADACDBBB"
     },
     {
      "q": [
       22,
       40
      ],
      "pages": [
       120,
       127
      ],
      "key": "DAADCACBBCBCDCCBDAC"
     },
     {
      "q": [
       41,
       58
      ],
      "pages": [
       128,
       134
      ],
      "key": "BDCCDDCABBDBADBCCD"
     },
     {
      "q": [
       59,
       77
      ],
      "pages": [
       135,
       140
      ],
      "key": "CDCCDAACCDBCCABCBCA"
     },
     {
      "q": [
       78,
       96
      ],
      "pages": [
       141,
       147
      ],
      "key": "CBACCDCBDDBDADCDBCD"
     },
     {
      "q": [
       97,
       103
      ],
      "pages": [
       148,
       151
      ],
      "key": "ACDBADC"
     }
    ]
   },
   {
    "name": "5. ve 6. Temalar",
    "start": 222,
    "end": 321,
    "keyPage": 315,
    "mc": [
     222,
     254
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       222,
       227
      ],
      "key": "BDBCDBDBCABDADBCAC"
     },
     {
      "q": [
       19,
       37
      ],
      "pages": [
       228,
       232
      ],
      "key": "CADCBCBCADDCBBDDBAD"
     },
     {
      "q": [
       38,
       55
      ],
      "pages": [
       233,
       240
      ],
      "key": "CBCCACCDCAAACCBDCB"
     },
     {
      "q": [
       56,
       76
      ],
      "pages": [
       241,
       246
      ],
      "key": "CDCDACCBBCDBCCDCDCCAA"
     },
     {
      "q": [
       77,
       95
      ],
      "pages": [
       247,
       251
      ],
      "key": "BCBABACCDBDABBDBACD"
     },
     {
      "q": [
       96,
       104
      ],
      "pages": [
       252,
       254
      ],
      "key": "CCDBDADDA"
     }
    ]
   },
   {
    "name": "7. ve 8. Temalar",
    "start": 322,
    "end": 410,
    "keyPage": 406,
    "mc": [
     322,
     358
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       322,
       328
      ],
      "key": "CCDDAABCACCCDCBABC"
     },
     {
      "q": [
       19,
       36
      ],
      "pages": [
       329,
       334
      ],
      "key": "ACBDDADDCDBBCABABA"
     },
     {
      "q": [
       37,
       54
      ],
      "pages": [
       335,
       340
      ],
      "key": "CDCDADBAADDBADBABA"
     },
     {
      "q": [
       55,
       72
      ],
      "pages": [
       341,
       347
      ],
      "key": "CCBDCBDBCCBBBDACAB"
     },
     {
      "q": [
       73,
       90
      ],
      "pages": [
       348,
       354
      ],
      "key": "BDBCCBDBBDDBBCACDC"
     },
     {
      "q": [
       91,
       103
      ],
      "pages": [
       355,
       358
      ],
      "key": "DCADCBCCBCCCD"
     }
    ]
   }
  ]
 },
 {
  "id": "mk_4mat",
  "s": "mat",
  "t": "Matematik",
  "url": "https://cdn.eba.gov.tr/yardimcikaynaklar/2022/01/odsgm/ekitap/veri/4mat.pdf",
  "pages": 354,
  "units": [
   {
    "name": "1. Ünite",
    "start": 10,
    "end": 63,
    "keyPage": 56,
    "mc": [
     10,
     37
    ],
    "parts": [
     {
      "q": [
       1,
       20
      ],
      "pages": [
       10,
       18
      ],
      "key": "DBACDBCCCDCCADACCADD"
     },
     {
      "q": [
       21,
       38
      ],
      "pages": [
       19,
       26
      ],
      "key": "DBABABBDDDBBAADDAB"
     },
     {
      "q": [
       39,
       58
      ],
      "pages": [
       27,
       36
      ],
      "key": "BBDBBDBDCBBCDDCACACA"
     },
     {
      "q": [
       59,
       61
      ],
      "pages": [
       37,
       37
      ],
      "key": "CCD"
     }
    ]
   },
   {
    "name": "2. Ünite",
    "start": 64,
    "end": 119,
    "keyPage": 110,
    "mc": [
     64,
     88
    ],
    "parts": [
     {
      "q": [
       1,
       19
      ],
      "pages": [
       64,
       71
      ],
      "key": "BDBBCABADDBADAABBCD"
     },
     {
      "q": [
       20,
       37
      ],
      "pages": [
       72,
       78
      ],
      "key": "CDACCABACADACCCCCB"
     },
     {
      "q": [
       38,
       57
      ],
      "pages": [
       79,
       86
      ],
      "key": "ACCACBDADBCBADDCDDDC"
     },
     {
      "q": [
       58,
       61
      ],
      "pages": [
       87,
       88
      ],
      "key": "DBAB"
     }
    ]
   },
   {
    "name": "3. Ünite",
    "start": 120,
    "end": 173,
    "keyPage": 163,
    "mc": [
     120,
     143
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       120,
       125
      ],
      "key": "DCCABCBDBCADBDDCBC"
     },
     {
      "q": [
       19,
       36
      ],
      "pages": [
       126,
       132
      ],
      "key": "BDBCABBDDCDDCCCCBC"
     },
     {
      "q": [
       37,
       56
      ],
      "pages": [
       133,
       139
      ],
      "key": "CBABAADCBCBCADAAAABD"
     },
     {
      "q": [
       57,
       71
      ],
      "pages": [
       140,
       143
      ],
      "key": "BBCACDCCACDABBD"
     }
    ]
   },
   {
    "name": "4. Ünite",
    "start": 174,
    "end": 247,
    "keyPage": 230,
    "mc": [
     174,
     204
    ],
    "parts": [
     {
      "q": [
       1,
       21
      ],
      "pages": [
       174,
       181
      ],
      "key": "CBCBCBCBBDBBBBDBDBDDA"
     },
     {
      "q": [
       22,
       39
      ],
      "pages": [
       182,
       190
      ],
      "key": "BACCCAAADACCBCCBDD"
     },
     {
      "q": [
       40,
       57
      ],
      "pages": [
       191,
       197
      ],
      "key": "CBBCDDBCDBBCBBCDBD"
     },
     {
      "q": [
       58,
       68
      ],
      "pages": [
       198,
       204
      ],
      "key": "BCBDBAADDDB"
     }
    ]
   },
   {
    "name": "5. Ünite",
    "start": 248,
    "end": 301,
    "keyPage": 288,
    "mc": [
     248,
     268
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       248,
       256
      ],
      "key": "CABABDCCDBDABDCBCD"
     },
     {
      "q": [
       19,
       36
      ],
      "pages": [
       257,
       265
      ],
      "key": "BCBCAAACBBDCCDCABD"
     },
     {
      "q": [
       37,
       41
      ],
      "pages": [
       266,
       268
      ],
      "key": "BCCDC"
     }
    ]
   },
   {
    "name": "6. Ünite",
    "start": 302,
    "end": 354,
    "keyPage": 346,
    "mc": [
     302,
     328
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       302,
       309
      ],
      "key": "ADBBDBBDBCDBACCBDC"
     },
     {
      "q": [
       19,
       37
      ],
      "pages": [
       310,
       318
      ],
      "key": "BBAADCDAAABCBBACDCC"
     },
     {
      "q": [
       38,
       55
      ],
      "pages": [
       319,
       326
      ],
      "key": "DBBDACABABDBADDADB"
     },
     {
      "q": [
       56,
       59
      ],
      "pages": [
       327,
       328
      ],
      "key": "ABCA"
     }
    ]
   }
  ]
 },
 {
  "id": "mk_4fen",
  "s": "fen",
  "t": "Fen Bilimleri",
  "url": "https://cdn.eba.gov.tr/yardimcikaynaklar/2022/01/odsgm/ekitap/veri/4fen.pdf",
  "pages": 312,
  "units": [
   {
    "name": "1. Ünite",
    "start": 10,
    "end": 57,
    "keyPage": 53,
    "mc": [
     10,
     31
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       10,
       16
      ],
      "key": "DBCCDDBCDADBDBBDAB"
     },
     {
      "q": [
       19,
       38
      ],
      "pages": [
       17,
       23
      ],
      "key": "BDDDBCDBDBCDDBCDBDDC"
     },
     {
      "q": [
       39,
       56
      ],
      "pages": [
       24,
       30
      ],
      "key": "CBBDDBDBDADDDCACAC"
     },
     {
      "q": [
       57,
       57
      ],
      "pages": [
       31,
       31
      ],
      "key": "B"
     }
    ]
   },
   {
    "name": "2. Ünite",
    "start": 58,
    "end": 101,
    "keyPage": 91,
    "mc": [
     58,
     72
    ],
    "parts": [
     {
      "q": [
       1,
       19
      ],
      "pages": [
       58,
       62
      ],
      "key": "BDDCCBCDCDACBDBDBDC"
     },
     {
      "q": [
       20,
       39
      ],
      "pages": [
       63,
       69
      ],
      "key": "CCBBAADDDDCBBDAABBAB"
     },
     {
      "q": [
       40,
       47
      ],
      "pages": [
       70,
       72
      ],
      "key": "DCBCACDB"
     }
    ]
   },
   {
    "name": "3. Ünite",
    "start": 102,
    "end": 141,
    "keyPage": 138,
    "mc": [
     102,
     121
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       102,
       108
      ],
      "key": "CDACCABCDBDDCDCDCC"
     },
     {
      "q": [
       19,
       38
      ],
      "pages": [
       109,
       116
      ],
      "key": "BCBDCBDCCBAAABBBCBAB"
     },
     {
      "q": [
       39,
       50
      ],
      "pages": [
       117,
       121
      ],
      "key": "BACBDDCBDCDC"
     }
    ]
   },
   {
    "name": "4. Ünite",
    "start": 142,
    "end": 193,
    "keyPage": 182,
    "mc": [
     142,
     163
    ],
    "parts": [
     {
      "q": [
       1,
       20
      ],
      "pages": [
       142,
       149
      ],
      "key": "DCBDAABDCCAADCAACDCB"
     },
     {
      "q": [
       21,
       39
      ],
      "pages": [
       150,
       155
      ],
      "key": "BDDCABCBCCDBDBCCBBB"
     },
     {
      "q": [
       40,
       58
      ],
      "pages": [
       156,
       163
      ],
      "key": "CCCADDDCADCDCAACBBA"
     }
    ]
   },
   {
    "name": "5. Ünite",
    "start": 194,
    "end": 231,
    "keyPage": 227,
    "mc": [
     194,
     211
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       194,
       199
      ],
      "key": "BDDCBADDBBABBCADCA"
     },
     {
      "q": [
       19,
       36
      ],
      "pages": [
       200,
       205
      ],
      "key": "BCBDCADBBCBDBDBCDB"
     },
     {
      "q": [
       37,
       50
      ],
      "pages": [
       206,
       211
      ],
      "key": "AABCACDBBBCAAD"
     }
    ]
   },
   {
    "name": "6. Ünite",
    "start": 232,
    "end": 273,
    "keyPage": 267,
    "mc": [
     232,
     247
    ],
    "parts": [
     {
      "q": [
       1,
       20
      ],
      "pages": [
       232,
       238
      ],
      "key": "DBADDCDDBCCADBDDCBAD"
     },
     {
      "q": [
       21,
       39
      ],
      "pages": [
       239,
       246
      ],
      "key": "DCCDACADBDCBDDCCADD"
     },
     {
      "q": [
       40,
       41
      ],
      "pages": [
       247,
       247
      ],
      "key": "BD"
     }
    ]
   },
   {
    "name": "7. Ünite",
    "start": 274,
    "end": 312,
    "keyPage": 309,
    "mc": [
     274,
     293
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       274,
       280
      ],
      "key": "DBACAADBDBDDDBBCAD"
     },
     {
      "q": [
       19,
       36
      ],
      "pages": [
       281,
       287
      ],
      "key": "BACDDBADCCBBDDDCDD"
     },
     {
      "q": [
       37,
       49
      ],
      "pages": [
       288,
       293
      ],
      "key": "CCBDCDABDCABC"
     }
    ]
   }
  ]
 },
 {
  "id": "mk_4sosyal",
  "s": "sos",
  "t": "Sosyal Bilgiler",
  "url": "https://cdn.eba.gov.tr/yardimcikaynaklar/2022/01/odsgm/ekitap/veri/4sosyal.pdf",
  "pages": 358,
  "units": [
   {
    "name": "1. Ünite",
    "start": 10,
    "end": 41,
    "keyPage": 35,
    "mc": [
     10,
     21
    ],
    "parts": [
     {
      "q": [
       1,
       20
      ],
      "pages": [
       10,
       17
      ],
      "key": "CBBADBBCDBDDCCDCDDCC"
     },
     {
      "q": [
       21,
       27
      ],
      "pages": [
       18,
       21
      ],
      "key": "BCDDDCA"
     }
    ]
   },
   {
    "name": "2. Ünite",
    "start": 42,
    "end": 99,
    "keyPage": 85,
    "mc": [
     42,
     62
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       42,
       51
      ],
      "key": "DCCBCCCDCBADCBDDAC"
     },
     {
      "q": [
       19,
       36
      ],
      "pages": [
       52,
       60
      ],
      "key": "CDCDDCBDBABAACCBDB"
     },
     {
      "q": [
       37,
       40
      ],
      "pages": [
       61,
       62
      ],
      "key": "DABA"
     }
    ]
   },
   {
    "name": "3. Ünite",
    "start": 100,
    "end": 169,
    "keyPage": 156,
    "mc": [
     100,
     132
    ],
    "parts": [
     {
      "q": [
       1,
       19
      ],
      "pages": [
       100,
       110
      ],
      "key": "CBBCCDBDBADACDCCABB"
     },
     {
      "q": [
       20,
       37
      ],
      "pages": [
       111,
       120
      ],
      "key": "DBCBDBADCDDAACDCDB"
     },
     {
      "q": [
       38,
       57
      ],
      "pages": [
       121,
       130
      ],
      "key": "DBAABBCDCDDDCBDCAADA"
     },
     {
      "q": [
       58,
       61
      ],
      "pages": [
       131,
       132
      ],
      "key": "DDBD"
     }
    ]
   },
   {
    "name": "4. Ünite",
    "start": 170,
    "end": 215,
    "keyPage": 210,
    "mc": [
     170,
     186
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       170,
       177
      ],
      "key": "DCBDCCBDADABCCCDCB"
     },
     {
      "q": [
       19,
       36
      ],
      "pages": [
       178,
       184
      ],
      "key": "DCDBBCDCCDDDDCDBBC"
     },
     {
      "q": [
       37,
       38
      ],
      "pages": [
       185,
       186
      ],
      "key": "CB"
     }
    ]
   },
   {
    "name": "5. Ünite",
    "start": 216,
    "end": 277,
    "keyPage": 268,
    "mc": [
     216,
     238
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       216,
       224
      ],
      "key": "CADCDDCDDCABAADDAC"
     },
     {
      "q": [
       19,
       36
      ],
      "pages": [
       225,
       232
      ],
      "key": "BCBCDBACABBBCBDAAB"
     },
     {
      "q": [
       37,
       54
      ],
      "pages": [
       233,
       238
      ],
      "key": "DBCCDCCBBDCABDCCAD"
     },
     {
      "q": [
       55,
       55
      ],
      "pages": [
       239,
       239
      ],
      "key": "B"
     }
    ]
   },
   {
    "name": "6. Ünite",
    "start": 278,
    "end": 315,
    "keyPage": 312,
    "mc": [
     278,
     300
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       278,
       285
      ],
      "key": "DAABAADADCDDCBCBDA"
     },
     {
      "q": [
       19,
       37
      ],
      "pages": [
       286,
       294
      ],
      "key": "DDBBDBABCCABCCACCDB"
     },
     {
      "q": [
       38,
       52
      ],
      "pages": [
       295,
       300
      ],
      "key": "ABDCCCDCACADBBB"
     }
    ]
   },
   {
    "name": "7. Ünite",
    "start": 316,
    "end": 358,
    "keyPage": 354,
    "mc": [
     316,
     336
    ],
    "parts": [
     {
      "q": [
       1,
       19
      ],
      "pages": [
       316,
       322
      ],
      "key": "DDCABCBACBDBBABDACB"
     },
     {
      "q": [
       20,
       38
      ],
      "pages": [
       323,
       327
      ],
      "key": "CCABCABDCCDBAABDBCB"
     },
     {
      "q": [
       39,
       57
      ],
      "pages": [
       328,
       334
      ],
      "key": "BDBCCCBADDDADCACBCD"
     },
     {
      "q": [
       58,
       62
      ],
      "pages": [
       335,
       336
      ],
      "key": "DDBDB"
     }
    ]
   }
  ]
 },
 {
  "id": "mk_4ing1",
  "s": "ing",
  "t": "İngilizce 1 (1–5. Üniteler)",
  "url": "https://cdn.eba.gov.tr/yardimcikaynaklar/2022/01/odsgm/ekitap/veri/4ing_1.pdf",
  "pages": 325,
  "units": [
   {
    "name": "1. Ünite",
    "start": 10,
    "end": 66,
    "keyPage": 60,
    "mc": [
     10,
     23
    ],
    "parts": [
     {
      "q": [
       1,
       19
      ],
      "pages": [
       10,
       16
      ],
      "key": "CADBACCABDDACBCDABA"
     },
     {
      "q": [
       20,
       36
      ],
      "pages": [
       17,
       23
      ],
      "key": "BDCBCBCDADCACBDAC"
     }
    ]
   },
   {
    "name": "2. Ünite",
    "start": 67,
    "end": 126,
    "keyPage": 118,
    "mc": [
     67,
     79
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       67,
       75
      ],
      "key": "CCBCDDBADACBCDDCBD"
     },
     {
      "q": [
       19,
       26
      ],
      "pages": [
       76,
       79
      ],
      "key": "ABBAADBA"
     }
    ]
   },
   {
    "name": "3. Ünite",
    "start": 127,
    "end": 196,
    "keyPage": 189,
    "mc": [
     127,
     145
    ],
    "parts": [
     {
      "q": [
       1,
       19
      ],
      "pages": [
       127,
       133
      ],
      "key": "CDBDBADCBCADCBCDABD"
     },
     {
      "q": [
       20,
       38
      ],
      "pages": [
       134,
       142
      ],
      "key": "DCBBDADCDBAACBCABAD"
     },
     {
      "q": [
       39,
       46
      ],
      "pages": [
       143,
       145
      ],
      "key": "CBABCDCB"
     }
    ]
   },
   {
    "name": "4. Ünite",
    "start": 197,
    "end": 272,
    "keyPage": 263,
    "mc": [
     197,
     217
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       197,
       204
      ],
      "key": "AACCDACBCBCCBCDCBA"
     },
     {
      "q": [
       19,
       36
      ],
      "pages": [
       205,
       213
      ],
      "key": "ACBACDBABDDBCBADCB"
     },
     {
      "q": [
       37,
       44
      ],
      "pages": [
       214,
       217
      ],
      "key": "DDCBDBDA"
     }
    ]
   },
   {
    "name": "5. Ünite",
    "start": 273,
    "end": 325,
    "keyPage": 319,
    "mc": [
     273,
     289
    ],
    "parts": [
     {
      "q": [
       1,
       19
      ],
      "pages": [
       273,
       281
      ],
      "key": "AADADABCACCBDBDCABD"
     },
     {
      "q": [
       20,
       35
      ],
      "pages": [
       282,
       289
      ],
      "key": "CBCACDDABBDCCBCA"
     }
    ]
   }
  ]
 },
 {
  "id": "mk_4ing2",
  "s": "ing",
  "t": "İngilizce 2 (6–10. Üniteler)",
  "url": "https://cdn.eba.gov.tr/yardimcikaynaklar/2022/01/odsgm/ekitap/veri/4ing_2.pdf",
  "pages": 268,
  "units": [
   {
    "name": "6. Ünite",
    "start": 10,
    "end": 62,
    "keyPage": 54,
    "mc": [
     10,
     24
    ],
    "parts": [
     {
      "q": [
       1,
       19
      ],
      "pages": [
       10,
       18
      ],
      "key": "CBADBACCADBDBACACCD"
     },
     {
      "q": [
       20,
       30
      ],
      "pages": [
       19,
       24
      ],
      "key": "BADDACBDABB"
     }
    ]
   },
   {
    "name": "7. Ünite",
    "start": 63,
    "end": 142,
    "keyPage": 132,
    "mc": [
     63,
     85
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       63,
       73
      ],
      "key": "CBDBDCCAADBDCADDAC"
     },
     {
      "q": [
       19,
       36
      ],
      "pages": [
       74,
       81
      ],
      "key": "CADBCADDCADBACBCAD"
     },
     {
      "q": [
       37,
       44
      ],
      "pages": [
       82,
       85
      ],
      "key": "BABCABDC"
     }
    ]
   },
   {
    "name": "8. Ünite",
    "start": 143,
    "end": 172,
    "keyPage": 168,
    "mc": [
     143,
     151
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       143,
       148
      ],
      "key": "ADCDBCBAABDBDCDDCA"
     },
     {
      "q": [
       19,
       26
      ],
      "pages": [
       149,
       151
      ],
      "key": "ABCBDCBC"
     }
    ]
   },
   {
    "name": "9. Ünite",
    "start": 173,
    "end": 222,
    "keyPage": 216,
    "mc": [
     173,
     189
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       173,
       179
      ],
      "key": "ADDBCBDDABBCAACBCD"
     },
     {
      "q": [
       19,
       36
      ],
      "pages": [
       180,
       187
      ],
      "key": "CCDBACBDDDBAACBCDA"
     },
     {
      "q": [
       37,
       40
      ],
      "pages": [
       188,
       189
      ],
      "key": "BCAC"
     }
    ]
   },
   {
    "name": "10. Ünite",
    "start": 223,
    "end": 268,
    "keyPage": 262,
    "mc": [
     223,
     236
    ],
    "parts": [
     {
      "q": [
       1,
       19
      ],
      "pages": [
       223,
       231
      ],
      "key": "DCBADDACDDBBCBAADCD"
     },
     {
      "q": [
       20,
       30
      ],
      "pages": [
       232,
       236
      ],
      "key": "ADABABACAAC"
     }
    ]
   }
  ]
 },
 {
  "id": "mk_4dkab",
  "s": "din",
  "t": "Din Kültürü ve Ahlak Bilgisi",
  "url": "https://cdn.eba.gov.tr/yardimcikaynaklar/2022/01/odsgm/ekitap/veri/4dkab.pdf",
  "pages": 142,
  "units": [
   {
    "name": "1. Ünite",
    "start": 10,
    "end": 35,
    "keyPage": 33,
    "mc": [
     10,
     24
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       10,
       14
      ],
      "key": "CADDADCCACADBCCDAC"
     },
     {
      "q": [
       19,
       37
      ],
      "pages": [
       15,
       19
      ],
      "key": "DCDBDBDBDADABDCAABC"
     },
     {
      "q": [
       38,
       55
      ],
      "pages": [
       20,
       24
      ],
      "key": "ACADABBCCCADCBDAAD"
     }
    ]
   },
   {
    "name": "2. Ünite",
    "start": 36,
    "end": 61,
    "keyPage": 59,
    "mc": [
     36,
     51
    ],
    "parts": [
     {
      "q": [
       1,
       20
      ],
      "pages": [
       36,
       41
      ],
      "key": "CCABDCDADBDCDCADADAB"
     },
     {
      "q": [
       21,
       38
      ],
      "pages": [
       42,
       47
      ],
      "key": "DCABCACABADCDBCAAC"
     },
     {
      "q": [
       39,
       55
      ],
      "pages": [
       48,
       51
      ],
      "key": "CABBADBDBCDDCDBBA"
     }
    ]
   },
   {
    "name": "3. Ünite",
    "start": 62,
    "end": 89,
    "keyPage": 86,
    "mc": [
     62,
     79
    ],
    "parts": [
     {
      "q": [
       1,
       19
      ],
      "pages": [
       62,
       66
      ],
      "key": "CCDCDCBCDDBCADABDBC"
     },
     {
      "q": [
       20,
       38
      ],
      "pages": [
       67,
       73
      ],
      "key": "CABDBADDCADBBDBCBCD"
     },
     {
      "q": [
       39,
       57
      ],
      "pages": [
       74,
       78
      ],
      "key": "CAAACCDBCBCBDABADBA"
     },
     {
      "q": [
       58,
       60
      ],
      "pages": [
       79,
       79
      ],
      "key": "DAB"
     }
    ]
   },
   {
    "name": "4. Ünite",
    "start": 90,
    "end": 117,
    "keyPage": 115,
    "mc": [
     90,
     107
    ],
    "parts": [
     {
      "q": [
       1,
       20
      ],
      "pages": [
       90,
       95
      ],
      "key": "ADAACDBDADBCDCABCDCB"
     },
     {
      "q": [
       21,
       41
      ],
      "pages": [
       96,
       101
      ],
      "key": "ABBABBCADDBCAADBDADDB"
     },
     {
      "q": [
       42,
       62
      ],
      "pages": [
       102,
       107
      ],
      "key": "CBCDDBCAAADBCCACCDBCB"
     }
    ]
   },
   {
    "name": "5. Ünite",
    "start": 118,
    "end": 142,
    "keyPage": 141,
    "mc": [
     118,
     132
    ],
    "parts": [
     {
      "q": [
       1,
       18
      ],
      "pages": [
       118,
       122
      ],
      "key": "CACDBDBABADDDBDBAC"
     },
     {
      "q": [
       19,
       37
      ],
      "pages": [
       123,
       129
      ],
      "key": "BDBBCBCCAABDDBBDBAD"
     },
     {
      "q": [
       38,
       48
      ],
      "pages": [
       130,
       132
      ],
      "key": "ABCCCDBCCDA"
     }
    ]
   }
  ]
 }
];
