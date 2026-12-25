/*
  The library: music that lives on this site, so it has no advertisements and
  can never be taken down. One piece is shown on every day that has no dated
  entry and no concert, in this order, and when the list ends it starts again.

  Each piece has:
    parts     the recordings, played one after another: audio/<id>.mp3
    pages     the score, if there is one: [file in /scores without ".png", width, height]
    kicker    one short line saying why this piece (Bach days get theirs from the set)
    headline, story (two or three paragraphs), listenFor
    sources   where the facts were checked (shown only in preview)

  The Bach recordings and scores are Kimiko Ishizaka's Open Well-Tempered Clavier
  and Open Goldberg Variations. The other recordings were made for Musopen.
  All of them are in the public domain.
*/
window.LIBRARY = {
 "sets": {
  "wtc": {
   "name": "The Well-Tempered Clavier",
   "count": 24,
   "composer": "Johann Sebastian Bach",
   "performers": "Kimiko Ishizaka, piano. She gave this recording to the public domain in 2015.",
   "caption": "The whole piece, from the Open Well-Tempered Clavier edition.",
   "sources": [
    "https://en.wikipedia.org/wiki/The_Well-Tempered_Clavier",
    "https://archive.org/details/bach-well-tempered-clavier-book-1"
   ]
  },
  "gold": {
   "name": "The Goldberg Variations",
   "count": 12,
   "composer": "Johann Sebastian Bach",
   "performers": "Kimiko Ishizaka, piano. She gave this recording to the public domain in 2012.",
   "caption": "From the Open Goldberg Variations edition.",
   "sources": [
    "https://en.wikipedia.org/wiki/Goldberg_Variations",
    "https://archive.org/details/OpenGoldbergVariations"
   ]
  },
  "musopen": {
   "name": "",
   "count": 18,
   "composer": "",
   "performers": "A recording made for Musopen, a nonprofit that pays for recordings of classical music and gives them to the public domain.",
   "caption": "",
   "sources": [
    "https://archive.org/details/MusopenCollectionAsFlac"
   ]
  }
 },
 "items": [
  {
   "id": "wtc-01",
   "set": "wtc",
   "title": "Prelude and Fugue No. 1 in C major",
   "headline": "Broken chords, and what a fugue is",
   "story": [
    "Bach dated the book 1722 and called it The Well-Tempered Clavier. On the title page he wrote that it was “for the profit and use of musical youth desirous of learning, and especially for the pastime of those already skilled in this study.” It holds a prelude and a fugue in each of the 24 keys, and it starts here, in C major.",
    "The prelude is 35 bars long and almost all of it is one idea: a chord, spread out one note at a time. An earlier version is in the little keyboard book Bach kept for his son Wilhelm Friedemann. Much later, Charles Gounod wrote a melody to go over the top of it, which became his “Ave Maria.”",
    "Every prelude in this book is followed by a fugue in the same key. A fugue starts with one voice alone, playing a short tune called the subject. Then a second voice takes up the same tune while the first carries on with something new, and so on until everyone is in. Bach marked this one “a 4 voci”, for four voices, though it is all played by two hands. In this fugue he hardly lets go of the subject at all. Again and again a voice starts the tune before the last one has finished it. Musicians call that overlapping stretto."
   ],
   "listenFor": "In the prelude: Nearly every bar has the same shape: one pattern of eight notes, played twice. Follow the lowest note of each bar down the page and you can watch the harmony move. In the fugue: The subject is the first bar and a half: a little climb up the scale, then a turn back. Watch for that shape moving between the upper and lower staff.",
   "parts": [
    {
     "id": "wtc1-p01",
     "name": "Prelude",
     "sec": 163
    },
    {
     "id": "wtc1-f01",
     "name": "Fugue",
     "sec": 116
    }
   ],
   "pages": [
    [
     "wtc1-p01-1",
     1693,
     2188
    ],
    [
     "wtc1-p01-2",
     1693,
     2305
    ],
    [
     "wtc1-p01-3",
     1693,
     2326
    ],
    [
     "wtc1-f01-1",
     1693,
     2177
    ],
    [
     "wtc1-f01-2",
     1693,
     2318
    ],
    [
     "wtc1-f01-3",
     1693,
     2290
    ]
   ],
   "intro": "Every few days from now on, this page will bring you the next prelude and fugue from a single book of Bach’s, in the order he set them down, with the score to follow. In between, you will meet other composers."
  },
  {
   "id": "suk-meditation",
   "composer": "Josef Suk",
   "kicker": "A new name: Josef Suk",
   "title": "Meditation on the Old Czech Chorale “St. Wenceslas”",
   "headline": "Good King Wenceslas, at home",
   "story": [
    "The Wenceslas of the Christmas carol was a real man: a Duke of Bohemia in the tenth century, and the patron saint of the Czechs. The English words about him looking out on the Feast of Stephen were written in 1853. The Czechs have had their own hymn to him for far longer. Its roots go back to the twelfth century, and it is one of the oldest chants in Europe still sung.",
    "Josef Suk was one of Dvořák’s favorite pupils, and in 1898 he married Dvořák’s daughter Otilie. You heard his father-in-law’s quartet on New Year’s Day. Suk spent most of his working life as the second violinist of a string quartet, so he knew this kind of writing from the inside.",
    "He wrote this meditation in 1914, the year the First World War began, when the Czech lands were still ruled from Vienna. The old hymn asks the saint not to let his people perish. Suk takes the tune and turns it over slowly, as if thinking aloud."
   ],
   "listenFor": "It begins very quietly and takes its time. The loudest point comes about two-thirds of the way through, and then the music dies away to almost nothing.",
   "sources": [
    "https://en.wikipedia.org/wiki/Saint_Wenceslas_Chorale",
    "https://en.wikipedia.org/wiki/Good_King_Wenceslas",
    "https://en.wikipedia.org/wiki/Josef_Suk_(composer)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "suk-meditation",
     "name": "",
     "sec": 405
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-02",
   "set": "wtc",
   "title": "Prelude and Fugue No. 2 in C minor",
   "headline": "A machine that breaks down",
   "story": [
    "The second key is C minor. After C major Bach goes up the keyboard one small step at a time, giving each note a major-key pair and then a minor-key pair, until all 24 keys have had their turn. Both hands run in quick, even notes almost to the end. Then the pattern comes apart: Bach writes Presto, then Adagio, then Allegro, three changes of speed in the last page. Markings like that are rare in this book.",
    "This fugue is for three voices. The middle one starts alone, the top one answers, and the lowest comes in last. Between the entries of the subject Bach writes lighter passages where no voice has the whole tune. Those are called episodes, and they give the ear a rest before the subject comes back."
   ],
   "listenFor": "In the prelude: On the page the first two dozen bars all look alike. Watch for the word Presto, where the hands suddenly chase each other. In the fugue: The subject keeps returning to the same note, with a little rhythm like a knock at the door. Once you have it, you can spot it each time it comes back.",
   "parts": [
    {
     "id": "wtc1-p02",
     "name": "Prelude",
     "sec": 107
    },
    {
     "id": "wtc1-f02",
     "name": "Fugue",
     "sec": 116
    }
   ],
   "pages": [
    [
     "wtc1-p02-1",
     1693,
     2199
    ],
    [
     "wtc1-p02-2",
     1693,
     2258
    ],
    [
     "wtc1-p02-3",
     1693,
     2295
    ],
    [
     "wtc1-p02-4",
     1693,
     2321
    ],
    [
     "wtc1-f02-1",
     1693,
     2350
    ],
    [
     "wtc1-f02-2",
     1693,
     2282
    ],
    [
     "wtc1-f02-3",
     1693,
     2295
    ]
   ]
  },
  {
   "id": "mozart-figaro-overture",
   "composer": "Wolfgang Amadeus Mozart",
   "kicker": "For the bassoon",
   "title": "The Marriage of Figaro: Overture",
   "headline": "Four minutes, flat out",
   "story": [
    "This is the Mozart of the starling concerto, two years on. It starts as a whisper: the strings and the bassoons scurrying together in quick notes, as quietly as they can play. Then the whole orchestra bursts in. Mozart marked it Presto, very fast, and it never lets up.",
    "The opera it introduces opened in Vienna on May 1, 1786. It is a comedy in which two servants, Figaro and Susanna, are trying to get married, and have to outwit the Count they work for to do it. The French play it comes from was subtitled “The Mad Day,” because everything happens between one morning and the same night.",
    "The overture does not use a single tune from the opera. It simply sets the pace."
   ],
   "listenFor": "The very first sound. The bassoons are playing the same notes as the strings, so softly that you may want to turn it up.",
   "sources": [
    "https://en.wikipedia.org/wiki/The_Marriage_of_Figaro"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "mozart-figaro-overture",
     "name": "",
     "sec": 241
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-03",
   "set": "wtc",
   "title": "Prelude and Fugue No. 3 in C-sharp major",
   "headline": "Seven sharps",
   "story": [
    "Look at the start of each line: seven sharps, one for every note of the scale. Keys like this were hardly used in Bach’s day, because on most keyboards of the time they sounded sour. His title, “well-tempered,” means a way of tuning in which every key can be played. This book was his demonstration. A version of this prelude is in the keyboard book Bach began in 1720 for his eldest son, Wilhelm Friedemann.",
    "Three voices again, and a bright, leaping subject. Bach was not the first to write fugues, but students have been set these ones as models for close to three hundred years."
   ],
   "listenFor": "In the prelude: The two hands take turns. One has the quick running notes while the other marks the beat, and then they swap. In the fugue: The subject begins with a quick turn and then jumps in wide steps. The top voice has it first.",
   "parts": [
    {
     "id": "wtc1-p03",
     "name": "Prelude",
     "sec": 75
    },
    {
     "id": "wtc1-f03",
     "name": "Fugue",
     "sec": 155
    }
   ],
   "pages": [
    [
     "wtc1-p03-1",
     1693,
     2173
    ],
    [
     "wtc1-p03-2",
     1693,
     2269
    ],
    [
     "wtc1-p03-3",
     1693,
     2267
    ],
    [
     "wtc1-p03-4",
     1693,
     2277
    ],
    [
     "wtc1-p03-5",
     1693,
     2288
    ],
    [
     "wtc1-f03-1",
     1693,
     2337
    ],
    [
     "wtc1-f03-2",
     1693,
     2321
    ],
    [
     "wtc1-f03-3",
     1693,
     2314
    ],
    [
     "wtc1-f03-4",
     1693,
     2328
    ],
    [
     "wtc1-f03-5",
     1693,
     2291
    ],
    [
     "wtc1-f03-6",
     1693,
     2271
    ],
    [
     "wtc1-f03-7",
     1693,
     2162
    ]
   ]
  },
  {
   "id": "grieg-morning-mood",
   "composer": "Edvard Grieg",
   "kicker": "Flute and oboe",
   "title": "Peer Gynt: Morning Mood",
   "headline": "A sunrise in the wrong country",
   "story": [
    "You will know this tune. A flute plays it, an oboe answers, and they hand it back and forth while the strings warm up underneath. Most people picture a Norwegian fjord at dawn, since Grieg was Norwegian.",
    "He wrote it in 1875 for Henrik Ibsen’s play Peer Gynt, and in the play the sun is coming up over Africa. It opens the fourth act, where Peer has been abandoned in the Moroccan desert by companions who made off with his yacht while he slept. Ibsen’s stage direction reads: “Dawn. Acacias and palm trees.”",
    "The play was first given with Grieg’s music in February 1876. The same score includes “In the Hall of the Mountain King.”"
   ],
   "listenFor": "The tune passes from flute to oboe and back. The loudest moment comes early, about a minute in, when the full orchestra takes it: that is the sun clearing the horizon.",
   "sources": [
    "https://en.wikipedia.org/wiki/Morning_Mood",
    "https://en.wikipedia.org/wiki/Peer_Gynt_(Grieg)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "grieg-morning-mood",
     "name": "",
     "sec": 229
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-04",
   "set": "wtc",
   "title": "Prelude and Fugue No. 4 in C-sharp minor",
   "headline": "Five voices",
   "story": [
    "From the brightest key Bach turns to its minor twin, and the mood changes completely. This prelude is slow and grave, with a melody that passes from one hand to the other. It also appears in Wilhelm Friedemann’s keyboard book. Eleven of the preludes in this collection began there, as lessons for a boy of about ten.",
    "Bach marked this fugue “a 5 voci.” Of all the fugues in the two books of The Well-Tempered Clavier, only two are for five voices, and this is the first. Two hands have to keep five separate lines going. The subject is only a handful of slow notes. It begins at the very bottom and the voices enter one above another, like a building going up."
   ],
   "listenFor": "In the prelude: The opening figure in the right hand, a slow turn around one note, is answered at once by the left. That conversation runs through the whole piece. In the fugue: Count the entries at the start: the lowest voice first, then four more, each higher than the last.",
   "parts": [
    {
     "id": "wtc1-p04",
     "name": "Prelude",
     "sec": 178
    },
    {
     "id": "wtc1-f04",
     "name": "Fugue",
     "sec": 161
    }
   ],
   "pages": [
    [
     "wtc1-p04-1",
     1693,
     2318
    ],
    [
     "wtc1-p04-2",
     1694,
     2260
    ],
    [
     "wtc1-p04-3",
     1693,
     2309
    ],
    [
     "wtc1-p04-4",
     1693,
     2306
    ],
    [
     "wtc1-f04-1",
     1693,
     2306
    ],
    [
     "wtc1-f04-2",
     1693,
     2273
    ],
    [
     "wtc1-f04-3",
     1693,
     2305
    ],
    [
     "wtc1-f04-4",
     1693,
     2325
    ],
    [
     "wtc1-f04-5",
     1693,
     2339
    ],
    [
     "wtc1-f04-6",
     1693,
     2299
    ]
   ]
  },
  {
   "id": "haydn-lark-1",
   "composer": "Joseph Haydn",
   "kicker": "Natural history",
   "title": "String Quartet in D major, “The Lark”: first movement",
   "headline": "Another bird",
   "story": [
    "After Mozart’s starling, Haydn’s lark. The piece begins with three of the four players stepping along quietly on a plain, short-noted figure. Then the first violin comes in high above them with a long, soaring melody. That entrance is what earned the quartet its nickname, which was not Haydn’s own.",
    "He wrote it in 1790, one of a set of six dedicated to Johann Tost, a Hungarian violinist turned merchant who had helped him find a publisher. Haydn was 58 and had spent nearly thirty years as the house composer of the Esterházy princes.",
    "A string quartet is two violins, a viola and a cello. Haydn did not invent it, but he wrote so many, and made them so much a conversation among four equals, that he is called its father. It is four voices, as in a Bach fugue, with a player for each."
   ],
   "listenFor": "The first bars are only the three lower players. Wait for the first violin, and notice how far above the others it sits.",
   "sources": [
    "https://en.wikipedia.org/wiki/String_Quartets,_Op._64_(Haydn)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "haydn-lark-1",
     "name": "",
     "sec": 372
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-05",
   "set": "wtc",
   "title": "Prelude and Fugue No. 5 in D major",
   "headline": "A string of pearls, and a French strut",
   "story": [
    "The right hand runs without a break from the first bar almost to the last, while the left hand plucks single notes underneath, like a cello played with the fingers. This is another of the pieces Bach first wrote out for his son Wilhelm Friedemann.",
    "Four voices, and a subject that starts with a flourish of very fast notes and then struts in long-short, long-short rhythms. That jerky, ceremonial rhythm was the fashion at the French court, where it opened operas and ballets. Bach borrows the manner for a fugue."
   ],
   "listenFor": "In the prelude: The running stops only near the end, where the music halts on big spread chords before the final bars. In the fugue: The quick swirl of notes at the start of the subject is easy to see on the page. It turns up in every voice.",
   "parts": [
    {
     "id": "wtc1-p05",
     "name": "Prelude",
     "sec": 93
    },
    {
     "id": "wtc1-f05",
     "name": "Fugue",
     "sec": 108
    }
   ],
   "pages": [
    [
     "wtc1-p05-1",
     1693,
     2179
    ],
    [
     "wtc1-p05-2",
     1693,
     2277
    ],
    [
     "wtc1-p05-3",
     1693,
     2289
    ],
    [
     "wtc1-p05-4",
     1693,
     2284
    ],
    [
     "wtc1-f05-1",
     1693,
     2363
    ],
    [
     "wtc1-f05-2",
     1693,
     2338
    ],
    [
     "wtc1-f05-3",
     1693,
     2301
    ],
    [
     "wtc1-f05-4",
     1693,
     2359
    ]
   ]
  },
  {
   "id": "dvorak-american-2",
   "composer": "Antonín Dvořák",
   "kicker": "Written in Iowa",
   "title": "String Quartet No. 12, “American”: slow movement",
   "headline": "The other side of Spillville",
   "story": [
    "On New Year’s Day you heard the movement of this quartet with the bird in it. This is the slow movement that comes just before it, written in the same few weeks of June 1893 in Spillville, Iowa, where Dvořák was spending the summer among Czech settlers.",
    "The first violin sings a long, wide melody over a pulsing accompaniment from the second violin and viola. People have been trying ever since to say where the tune comes from. Some hear a spiritual, others a Native American song. Dvořák never said.",
    "What can be said is that the whole quartet leans on a scale of only five notes, the one you get from the black keys of a piano. That scale turns up in folk music all over the world, Bohemia included, which may be why this music sounds like home to so many different people."
   ],
   "listenFor": "The melody belongs to the violin at the start. Near the end the cello takes it, over almost nothing.",
   "sources": [
    "https://en.wikipedia.org/wiki/String_Quartet_No._12_(Dvořák)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "dvorak-american-2",
     "name": "",
     "sec": 472
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-06",
   "set": "wtc",
   "title": "Prelude and Fugue No. 6 in D minor",
   "headline": "The tune turned upside down",
   "story": [
    "The right hand plays in groups of three quick notes all the way through, over a left hand that steps along in even beats. It is another prelude from Wilhelm Friedemann’s book, and it feels like a study for keeping the fingers even.",
    "Three voices. Listen to the subject at the start, because later Bach plays it upside down: where the tune went up, it now goes down by the same steps. The trick is called inversion, and he uses it here alongside the tune in its ordinary form."
   ],
   "listenFor": "In the prelude: Near the end the steady bass stops and the right hand comes tumbling down before the last chords. In the fugue: The subject climbs by step and has a little trill near its end. When you see the same shape falling, that is the tune turned over.",
   "parts": [
    {
     "id": "wtc1-p06",
     "name": "Prelude",
     "sec": 98
    },
    {
     "id": "wtc1-f06",
     "name": "Fugue",
     "sec": 129
    }
   ],
   "pages": [
    [
     "wtc1-p06-1",
     1693,
     2174
    ],
    [
     "wtc1-p06-2",
     1693,
     2295
    ],
    [
     "wtc1-p06-3",
     1693,
     2300
    ],
    [
     "wtc1-p06-4",
     1693,
     2350
    ],
    [
     "wtc1-f06-1",
     1693,
     2323
    ],
    [
     "wtc1-f06-2",
     1693,
     2325
    ],
    [
     "wtc1-f06-3",
     1693,
     2302
    ],
    [
     "wtc1-f06-4",
     1693,
     2303
    ]
   ]
  },
  {
   "id": "mendelssohn-hebrides",
   "composer": "Felix Mendelssohn",
   "kicker": "A new composer: Felix Mendelssohn",
   "title": "The Hebrides (Fingal’s Cave)",
   "headline": "A sea cave made of columns",
   "story": [
    "In the summer of 1829 Felix Mendelssohn, who was twenty, went walking in Scotland. A boat took him out to the island of Staffa, where the sea runs into a cave walled with black pillars of basalt. He wrote the opening bars of this piece into a letter home, telling his sister Fanny that he was sending them to show her how extraordinarily the Hebrides had affected him.",
    "He finished the piece the next year, revised it, and it was first played in London on May 14, 1832. That opening figure, a short phrase that falls like a wave, begins in the violas, cellos and bassoons and is hardly ever out of earshot afterward.",
    "You have Mendelssohn to thank for some of the Bach on this page. A few months before the trip to Scotland he conducted the St. Matthew Passion in Berlin. It had hardly been heard since Bach’s death, and that concert did more than anything else to bring Bach’s music back."
   ],
   "listenFor": "The first bar: a little falling figure, low down, played again and again, a little higher each time. Count how often it returns.",
   "sources": [
    "https://en.wikipedia.org/wiki/The_Hebrides_(overture)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "mendelssohn-hebrides",
     "name": "",
     "sec": 683
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-07",
   "set": "wtc",
   "title": "Prelude and Fugue No. 7 in E-flat major",
   "headline": "A prelude with a fugue inside it",
   "story": [
    "This is the longest prelude so far, and it is built in sections. It opens with running notes, slows into something like a hymn, and then combines the two ideas in what amounts to a fugue of its own, before the real fugue has even begun.",
    "After so weighty a prelude Bach writes a quick, cheerful fugue for three voices. Haydn and Mozart both studied this book closely. It was not printed until 1801, so they and their contemporaries knew it from handwritten copies passed from one musician to the next."
   ],
   "listenFor": "In the prelude: After the opening run, look for the place where the notes turn long and slow. Both ideas come back together in the last part. In the fugue: The subject is a quick swirl of notes followed by a few bouncing ones. The top voice has it first.",
   "parts": [
    {
     "id": "wtc1-p07",
     "name": "Prelude",
     "sec": 214
    },
    {
     "id": "wtc1-f07",
     "name": "Fugue",
     "sec": 109
    }
   ],
   "pages": [
    [
     "wtc1-p07-1",
     1693,
     2334
    ],
    [
     "wtc1-p07-2",
     1693,
     2322
    ],
    [
     "wtc1-p07-3",
     1693,
     2339
    ],
    [
     "wtc1-p07-4",
     1693,
     2338
    ],
    [
     "wtc1-p07-5",
     1693,
     2264
    ],
    [
     "wtc1-p07-6",
     1693,
     2321
    ],
    [
     "wtc1-f07-1",
     1693,
     2316
    ],
    [
     "wtc1-f07-2",
     1693,
     2285
    ],
    [
     "wtc1-f07-3",
     1693,
     2294
    ],
    [
     "wtc1-f07-4",
     1693,
     2325
    ]
   ]
  },
  {
   "id": "mozart-symphony-40-1",
   "composer": "Wolfgang Amadeus Mozart",
   "kicker": "Mozart in a minor key",
   "title": "Symphony No. 40 in G minor: first movement",
   "headline": "No introduction",
   "story": [
    "Symphonies of Mozart’s time liked to begin with a loud chord or a slow, grand opening. This one begins with an accompaniment, the violas murmuring, and almost at once the violins are in with a restless, sighing tune. It is as if you had walked in on something.",
    "He wrote it in the summer of 1788, along with two other symphonies, his last three, all within a few weeks. Nobody knows for certain what they were for. Of all his symphonies only two are in a minor key, and both are in G minor.",
    "There are no trumpets and no drums. Mozart later added a pair of clarinets, so the piece exists in two versions. Both manuscripts ended up, decades later, in the hands of Johannes Brahms, whom you will meet before long."
   ],
   "listenFor": "The tune is built from one little pattern: two quick notes and a longer one, falling. It is in the very first second, and it is everywhere after that.",
   "sources": [
    "https://en.wikipedia.org/wiki/Symphony_No._40_(Mozart)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "mozart-symphony-40-1",
     "name": "",
     "sec": 359
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-08",
   "set": "wtc",
   "title": "Prelude and Fugue No. 8 in E-flat minor",
   "headline": "Six flats, six sharps, the same notes",
   "story": [
    "A slow, solemn piece in the rhythm of a sarabande, the stately Spanish dance in three. The left hand spreads full chords like a lute while the right hand sings above them. It is written in E-flat minor, with six flats. The fugue that follows it is in D-sharp minor, with six sharps. On the keyboard they are the very same notes.",
    "The fugue has six sharps where the prelude had six flats, and it sounds in the same key. Bach first wrote the fugue in D minor and moved it here to fill the place. It is for three voices and it is one of the most learned in the book. He plays the subject upside down, and later stretches it out to twice its length in one voice while the others carry on at the usual speed."
   ],
   "listenFor": "In the prelude: Watch the wavy lines beside the chords. They tell the player to roll the chord from the bottom up. In the fugue: The subject begins with a rising leap and then comes gently down by step. Late in the piece, look for it in long notes.",
   "parts": [
    {
     "id": "wtc1-p08",
     "name": "Prelude",
     "sec": 238
    },
    {
     "id": "wtc1-f08",
     "name": "Fugue",
     "sec": 235
    }
   ],
   "pages": [
    [
     "wtc1-p08-1",
     1693,
     2185
    ],
    [
     "wtc1-p08-2",
     1693,
     2288
    ],
    [
     "wtc1-p08-3",
     1693,
     2299
    ],
    [
     "wtc1-f08-1",
     1693,
     2191
    ],
    [
     "wtc1-f08-2",
     1693,
     2311
    ],
    [
     "wtc1-f08-3",
     1693,
     2274
    ],
    [
     "wtc1-f08-4",
     1693,
     2298
    ],
    [
     "wtc1-f08-5",
     1693,
     2290
    ],
    [
     "wtc1-f08-6",
     1693,
     2330
    ]
   ]
  },
  {
   "id": "borodin-steppes",
   "composer": "Alexander Borodin",
   "kicker": "A new composer: Alexander Borodin",
   "title": "In the Steppes of Central Asia",
   "headline": "The chemist’s caravan",
   "story": [
    "Alexander Borodin was a chemist. He was a professor in St. Petersburg, respected for his laboratory work, and he wrote music in whatever time was left over.",
    "This piece dates from 1880. It was meant for a pageant marking twenty-five years of the Tsar’s reign, which in the end never took place. Borodin described the scene himself: a caravan crossing the empty plain under the guard of Russian soldiers. First you hear a calm Russian song. Then comes a winding eastern melody on the English horn, the oboe’s deeper-voiced cousin. Plucked strings underneath are the plodding of horses and camels.",
    "Then he does what you have heard Bach do: he plays both tunes at once. At the end only the Russian song is left, fading into the distance."
   ],
   "listenFor": "It starts almost from silence, with one high note held by the violins like heat over the plain. Listen for the English horn’s tune, and later for the moment the two melodies are played together.",
   "sources": [
    "https://en.wikipedia.org/wiki/In_the_Steppes_of_Central_Asia",
    "https://en.wikipedia.org/wiki/Alexander_Borodin"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "borodin-steppes",
     "name": "",
     "sec": 458
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-09",
   "set": "wtc",
   "title": "Prelude and Fugue No. 9 in E major",
   "headline": "A pastoral, and a fugue over in a moment",
   "story": [
    "A short, gentle piece that rocks along in a lilting rhythm. Music like this, easy and swaying, was how composers of Bach’s time pictured shepherds and the countryside.",
    "A brisk fugue for three voices, and one of the shortest in the book. The subject is two quick notes, a breath, and then a run.",
    "“Clavier” simply meant keyboard. Bach did not say which one he had in mind: the harpsichord, the soft-voiced clavichord he kept at home, or even a small organ. The piano was a new invention that he hardly knew. Here the music is played on a modern concert grand."
   ],
   "listenFor": "In the prelude: The melody is in the right hand almost throughout, over long held notes in the bass. In the fugue: That opening, two notes and a pause, makes each new entry easy to hear.",
   "parts": [
    {
     "id": "wtc1-p09",
     "name": "Prelude",
     "sec": 105
    },
    {
     "id": "wtc1-f09",
     "name": "Fugue",
     "sec": 81
    }
   ],
   "pages": [
    [
     "wtc1-p09-1",
     1700,
     2322
    ],
    [
     "wtc1-p09-2",
     1693,
     2309
    ],
    [
     "wtc1-f09-1",
     1693,
     2319
    ],
    [
     "wtc1-f09-2",
     1693,
     2316
    ],
    [
     "wtc1-f09-3",
     1693,
     2320
    ]
   ]
  },
  {
   "id": "beethoven-egmont",
   "composer": "Ludwig van Beethoven",
   "kicker": "History",
   "title": "Egmont: Overture",
   "headline": "A count who lost his head",
   "story": [
    "Count Egmont was a nobleman of the Low Countries in the sixteenth century, when they were ruled by Spain. He stood up to the Spanish governor, the Duke of Alba, and in 1568 Alba had him beheaded in the main square of Brussels. His death helped turn unrest into the long revolt that made the Netherlands a country.",
    "Goethe wrote a play about him, and in 1809 Beethoven was asked for music to go with a new production in Vienna. He revered Goethe, and Vienna had just been shelled and occupied by Napoleon’s army. The music was first heard on June 15, 1810.",
    "The overture tells the story in nine minutes. The heavy, slow chords at the start are often heard as the weight of Spanish rule, and the fast music as the struggle. Then, about two minutes before the end, everything stops. After the silence come a few hushed chords, and then a blaze of triumph in the major key. Beethoven called that ending a Symphony of Victory."
   ],
   "listenFor": "The silence near the end. What follows it is the point of the whole piece.",
   "sources": [
    "https://en.wikipedia.org/wiki/Egmont_(Beethoven)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "beethoven-egmont",
     "name": "",
     "sec": 541
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-10",
   "set": "wtc",
   "title": "Prelude and Fugue No. 10 in E minor",
   "headline": "The only fugue for two voices",
   "story": [
    "The first half is a long, decorated melody over a murmuring left hand. Then Bach writes Presto and both hands take off together. In the version he wrote for Wilhelm Friedemann there was no melody at all, only the left-hand pattern with plain chords above. He added the tune later.",
    "Bach marked this one “a 2 voci.” Among all the fugues in both books of The Well-Tempered Clavier it is the only one for two voices, one for each hand. With so little to hide behind, it runs like a chase."
   ],
   "listenFor": "In the prelude: Find the word Presto on the page. Everything before it is song; everything after it is speed. In the fugue: Twice the two hands suddenly play exactly the same notes together, an octave apart. In a fugue that is almost against the rules.",
   "parts": [
    {
     "id": "wtc1-p10",
     "name": "Prelude",
     "sec": 121
    },
    {
     "id": "wtc1-f10",
     "name": "Fugue",
     "sec": 90
    }
   ],
   "pages": [
    [
     "wtc1-p10-1",
     1693,
     2358
    ],
    [
     "wtc1-p10-2",
     1693,
     2308
    ],
    [
     "wtc1-p10-3",
     1693,
     2284
    ],
    [
     "wtc1-p10-4",
     1693,
     2302
    ],
    [
     "wtc1-f10-1",
     1693,
     2340
    ],
    [
     "wtc1-f10-2",
     1693,
     2293
    ],
    [
     "wtc1-f10-3",
     1693,
     2283
    ]
   ]
  },
  {
   "id": "schubert-d664-2",
   "composer": "Franz Schubert",
   "kicker": "A new composer: Franz Schubert",
   "title": "Piano Sonata in A major, D. 664: Andante",
   "headline": "A summer in the country",
   "story": [
    "In the summer of 1819 Franz Schubert, who was twenty-two, went on holiday to Steyr in Upper Austria. He wrote this sonata that summer and dedicated it to Josephine von Koller of Steyr, who was eighteen. He described her as “very pretty” and “a good pianist.”",
    "Schubert died at thirty-one and left more than six hundred songs. He was a song composer before he was anything else, and you can hear it here. This slow movement is a song with the words left out.",
    "After Bach’s fugues, where every line matters as much as every other, notice how different this is. One voice sings, and everything else is there to hold it up."
   ],
   "listenFor": "How little happens, and how little it needs: one quiet melody and a few chords under it.",
   "sources": [
    "https://en.wikipedia.org/wiki/Piano_Sonata_in_A_major,_D_664_(Schubert)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "schubert-d664-2",
     "name": "",
     "sec": 291
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-11",
   "set": "wtc",
   "title": "Prelude and Fugue No. 11 in F major",
   "headline": "A fugue that dances",
   "story": [
    "A quick, sunny piece in which the hands toss a running figure back and forth. It lasts about a minute. This too was written for Wilhelm Friedemann’s lessons.",
    "Three voices, three beats to the bar, and a subject with the swing of a country dance. Not every fugue is solemn.",
    "When Bach put this book together in 1722 he was working for a prince in the small town of Köthen. The court wanted very little church music, so for six years he wrote mostly for instruments. The Brandenburg Concertos come from the same years."
   ],
   "listenFor": "In the prelude: Look for the long trills, written as a wavy line over a held note. They pass from one hand to the other. In the fugue: The subject is four bars long. It starts alone on the lower staff, and the top voice answers.",
   "parts": [
    {
     "id": "wtc1-p11",
     "name": "Prelude",
     "sec": 64
    },
    {
     "id": "wtc1-f11",
     "name": "Fugue",
     "sec": 88
    }
   ],
   "pages": [
    [
     "wtc1-p11-1",
     1693,
     2323
    ],
    [
     "wtc1-p11-2",
     1693,
     2330
    ],
    [
     "wtc1-f11-1",
     1693,
     2306
    ],
    [
     "wtc1-f11-2",
     1693,
     2332
    ],
    [
     "wtc1-f11-3",
     1693,
     2340
    ]
   ]
  },
  {
   "id": "mozart-magic-flute-overture",
   "composer": "Wolfgang Amadeus Mozart",
   "kicker": "A fugue in the opera house",
   "title": "The Magic Flute: Overture",
   "headline": "Three chords, then a fugue",
   "story": [
    "It opens with three solemn chords and a slow introduction. Then the second violins start a quick, chattering tune on their own. The first violins come in with the same tune, then the lower strings, and before long the whole orchestra is at it. By now you know what that is.",
    "Mozart came to fugues late. In his mid-twenties in Vienna he fell in with a nobleman who collected old music, and spent his Sundays there playing through Bach. He arranged several fugues from The Well-Tempered Clavier for strings so that his friends could play them.",
    "The Magic Flute opened in a theater on the edge of Vienna on September 30, 1791. It was his last opera, and he died about two months later. Halfway through the overture the three chords come back, like someone knocking at a door, and then the fugue picks up where it left off."
   ],
   "listenFor": "After the slow opening, the fugue subject: a string of quick repeated notes, starting in the second violins alone.",
   "sources": [
    "https://en.wikipedia.org/wiki/The_Magic_Flute"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "mozart-magic-flute-overture",
     "name": "",
     "sec": 401
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-12",
   "set": "wtc",
   "title": "Prelude and Fugue No. 12 in F minor",
   "headline": "A serious key",
   "story": [
    "F minor was a key Bach kept for grave music. This prelude moves at a walking pace, with the melody threaded through several lines at once so that there is hardly a bar where only one thing is happening. It is the last of the preludes that also appear in Wilhelm Friedemann’s keyboard book.",
    "A fugue for four voices on a slow subject that moves by the smallest steps the keyboard has, one key to the very next. Music that slides like this is called chromatic, and in Bach’s time it was the sound of sorrow."
   ],
   "listenFor": "In the prelude: Look at how many notes are held down while others move around them. The player’s fingers are tied in knots to make it sound simple. In the fugue: The subject is in long, even notes, so it stands out from the quicker notes around it every time it returns.",
   "parts": [
    {
     "id": "wtc1-p12",
     "name": "Prelude",
     "sec": 173
    },
    {
     "id": "wtc1-f12",
     "name": "Fugue",
     "sec": 237
    }
   ],
   "pages": [
    [
     "wtc1-p12-1",
     1693,
     2341
    ],
    [
     "wtc1-p12-2",
     1693,
     2317
    ],
    [
     "wtc1-f12-1",
     1693,
     2224
    ],
    [
     "wtc1-f12-2",
     1694,
     2284
    ],
    [
     "wtc1-f12-3",
     1693,
     2307
    ],
    [
     "wtc1-f12-4",
     1693,
     2325
    ],
    [
     "wtc1-f12-5",
     1693,
     2335
    ]
   ]
  },
  {
   "id": "brahms-symphony-3-3",
   "composer": "Johannes Brahms",
   "kicker": "A new composer: Johannes Brahms",
   "title": "Symphony No. 3: third movement",
   "headline": "Where the fast movement should be",
   "story": [
    "By Brahms’s time the third movement of a symphony was supposed to be the quick, boisterous one. In its place he wrote this: a wistful tune in the sway of a slow waltz, for a small part of the orchestra. The trumpets, trombones and drums sit silent.",
    "The cellos sing the melody first, then the violins. After a lighter middle section it comes back on a single horn, and then on the oboe.",
    "Brahms wrote the symphony in the summer of 1883, when he was fifty. He was devoted to the music of the past. He collected old manuscripts, the two of Mozart’s G minor symphony among them, and when the first complete edition of Bach was being published he studied each volume as it arrived."
   ],
   "listenFor": "Each time the tune returns a different instrument has it: cellos, then violins, then the horn, then the oboe.",
   "sources": [
    "https://en.wikipedia.org/wiki/Symphony_No._3_(Brahms)",
    "https://en.wikipedia.org/wiki/Symphony_No._40_(Mozart)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "brahms-symphony-3-3",
     "name": "",
     "sec": 370
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-13",
   "set": "wtc",
   "title": "Prelude and Fugue No. 13 in F-sharp major",
   "headline": "Halfway, and no weight at all",
   "story": [
    "Halfway through the book. This prelude is mostly just two lines, one for each hand, light and quick. The key has six sharps, another that players of Bach’s day would rarely have met.",
    "Three voices and an unhurried, singing subject. Beethoven knew these pieces from childhood. By the age of eleven he could play the whole of The Well-Tempered Clavier."
   ],
   "listenFor": "In the prelude: The right hand keeps starting just off the beat, which gives the piece its lift. In the fugue: The top voice begins alone. Listen for a murmuring figure that arrives a little later and keeps the others company from then on.",
   "parts": [
    {
     "id": "wtc1-p13",
     "name": "Prelude",
     "sec": 100
    },
    {
     "id": "wtc1-f13",
     "name": "Fugue",
     "sec": 126
    }
   ],
   "pages": [
    [
     "wtc1-p13-1",
     1693,
     2329
    ],
    [
     "wtc1-p13-2",
     1693,
     2323
    ],
    [
     "wtc1-f13-1",
     1693,
     2378
    ],
    [
     "wtc1-f13-2",
     1693,
     2300
    ],
    [
     "wtc1-f13-3",
     1693,
     2304
    ],
    [
     "wtc1-f13-4",
     1693,
     2311
    ]
   ]
  },
  {
   "id": "mendelssohn-italian-1",
   "composer": "Felix Mendelssohn",
   "kicker": "A traveler’s symphony",
   "title": "Symphony No. 4, “Italian”: first movement",
   "headline": "“This is Italy!”",
   "story": [
    "A year after Scotland and its sea cave, Mendelssohn was in Italy. “This is Italy!” he wrote to his father, and he began sketching a symphony to match.",
    "He finished it in Berlin in March 1833, for the Philharmonic Society of London, and conducted the first performance there himself on May 13. It was a success, and he was never happy with it. He kept revising, and it was not printed until 1851, four years after his death.",
    "It is hard to hear what troubled him. The woodwinds set up a quick, bright pulse, and the violins leap in over the top as if they could not wait."
   ],
   "listenFor": "The first two seconds: the woodwinds chattering on repeated notes, then the violins’ leap.",
   "sources": [
    "https://en.wikipedia.org/wiki/Symphony_No._4_(Mendelssohn)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "mendelssohn-italian-1",
     "name": "",
     "sec": 463
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-14",
   "set": "wtc",
   "title": "Prelude and Fugue No. 14 in F-sharp minor",
   "headline": "A fugue that sighs",
   "story": [
    "A minute of fast, even notes, first in the right hand and then in the left, with the other hand answering in short chords.",
    "Four voices, and a slow subject that climbs with effort, a step at a time. Against it Bach sets a second idea made of little falling pairs of notes, like sighs. The two travel together for the rest of the piece.",
    "Bach used this book to teach. One of his pupils remembered that when the master did not feel like giving a lesson, he would sit down at the keyboard and play the whole collection through instead, and that this happened three times."
   ],
   "listenFor": "In the prelude: Watch the running notes change hands, from the upper staff to the lower and back. In the fugue: The sighing pairs are easy to see: two notes joined by a curved line, the second lower than the first.",
   "parts": [
    {
     "id": "wtc1-p14",
     "name": "Prelude",
     "sec": 65
    },
    {
     "id": "wtc1-f14",
     "name": "Fugue",
     "sec": 196
    }
   ],
   "pages": [
    [
     "wtc1-p14-1",
     1693,
     2331
    ],
    [
     "wtc1-p14-2",
     1693,
     2297
    ],
    [
     "wtc1-f14-1",
     1693,
     2326
    ],
    [
     "wtc1-f14-2",
     1693,
     2307
    ],
    [
     "wtc1-f14-3",
     1693,
     2258
    ],
    [
     "wtc1-f14-4",
     1693,
     2338
    ]
   ]
  },
  {
   "id": "mozart-dissonance-1",
   "composer": "Wolfgang Amadeus Mozart",
   "kicker": "Mozart answers Haydn",
   "title": "String Quartet in C major, “Dissonance”: first movement",
   "headline": "What Haydn said to Mozart’s father",
   "story": [
    "Mozart learned to write string quartets by studying Haydn’s. Between 1782 and 1785 he wrote six of his own and dedicated them to the older man. This is the last of them, finished on January 14, 1785.",
    "Haydn heard them played at Mozart’s home that winter, with Mozart’s father visiting from Salzburg. Afterward he told the father: “Your son is the greatest composer known to me.”",
    "The nickname comes from the slow opening. The cello starts alone on a quiet, repeated note. The viola joins, then the second violin, and then the first violin comes in on a note that clashes with what the others have just played. For years some people assumed the printer had made mistakes. Then the fast music begins, in the sunniest C major, as if nothing had happened."
   ],
   "listenFor": "The first minute and a half. Count the entries as you would in a fugue: cello, viola, second violin, first violin. The fourth is the surprise.",
   "sources": [
    "https://en.wikipedia.org/wiki/String_Quartet_No._19_(Mozart)",
    "https://en.wikipedia.org/wiki/Haydn_Quartets_(Mozart)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "mozart-dissonance-1",
     "name": "",
     "sec": 513
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-15",
   "set": "wtc",
   "title": "Prelude and Fugue No. 15 in G major",
   "headline": "Fifty-five seconds",
   "story": [
    "The shortest piece in this recording of the book, and one of the most brilliant. The notes come in quick threes, flying up and down the keyboard.",
    "A long, high-spirited subject for three voices. Before long Bach turns it upside down, and from then on the two forms of the tune, rising and falling, are played against each other.",
    "Robert Schumann, a century later, wrote a little book of advice for young musicians. One of his rules was to make The Well-Tempered Clavier their daily bread."
   ],
   "listenFor": "In the prelude: It is over almost before you can find your place on the page. It is worth a second listen. In the fugue: The subject starts with a spinning figure and then leaps. In its upside-down form the leaps go the other way.",
   "parts": [
    {
     "id": "wtc1-p15",
     "name": "Prelude",
     "sec": 55
    },
    {
     "id": "wtc1-f15",
     "name": "Fugue",
     "sec": 156
    }
   ],
   "pages": [
    [
     "wtc1-p15-1",
     1693,
     2338
    ],
    [
     "wtc1-p15-2",
     1693,
     2291
    ],
    [
     "wtc1-f15-1",
     1694,
     2313
    ],
    [
     "wtc1-f15-2",
     1693,
     2290
    ],
    [
     "wtc1-f15-3",
     1693,
     2308
    ],
    [
     "wtc1-f15-4",
     1693,
     2335
    ],
    [
     "wtc1-f15-5",
     1696,
     2309
    ],
    [
     "wtc1-f15-6",
     1693,
     2294
    ],
    [
     "wtc1-f15-7",
     1693,
     2308
    ]
   ]
  },
  {
   "id": "borodin-quartet-2-3",
   "composer": "Alexander Borodin",
   "kicker": "The chemist again",
   "title": "String Quartet No. 2: Notturno",
   "headline": "A tune you may already know",
   "story": [
    "Borodin wrote this quartet quickly in the summer of 1881, at a friend’s house in the country, and dedicated it to his wife, Ekaterina. They had met twenty years earlier in Heidelberg, where he was working as a young chemist, and some think the quartet was an anniversary present.",
    "A notturno is a night piece. The cello has the melody first, high up in its range. Borodin played the cello himself. Then the first violin takes the tune higher still, and later the two instruments play it as a round, one a step behind the other.",
    "In 1953 a Broadway musical called Kismet was built entirely on Borodin’s melodies. This one became the song “And This Is My Beloved.” You would have been in your teens."
   ],
   "listenFor": "The cello at the very start, singing above the other instruments.",
   "sources": [
    "https://en.wikipedia.org/wiki/String_Quartet_No._2_(Borodin)",
    "https://en.wikipedia.org/wiki/Alexander_Borodin"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "borodin-quartet-2-3",
     "name": "",
     "sec": 547
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-16",
   "set": "wtc",
   "title": "Prelude and Fugue No. 16 in G minor",
   "headline": "It begins with a trill",
   "story": [
    "The right hand opens on one long, trilled note while the left hand moves underneath. That held trill returns several times, in different voices.",
    "Four voices. The subject has two halves: a few slow notes, a breath, and then a quicker tail. Bach uses the two halves separately as well as together, which is one way a short tune can fill a whole piece.",
    "The great cellist Pablo Casals began every day of his adult life the same way. Before anything else he went to the piano and played two preludes and fugues from this book. He called it a kind of blessing on the house."
   ],
   "listenFor": "In the prelude: Find the wavy line over the first note. Each time it comes back, something else is moving below or above it. In the fugue: The rest in the middle of the subject, a moment of silence, is the thing to listen for.",
   "parts": [
    {
     "id": "wtc1-p16",
     "name": "Prelude",
     "sec": 134
    },
    {
     "id": "wtc1-f16",
     "name": "Fugue",
     "sec": 114
    }
   ],
   "pages": [
    [
     "wtc1-p16-1",
     1693,
     2354
    ],
    [
     "wtc1-p16-2",
     1693,
     2335
    ],
    [
     "wtc1-f16-1",
     1693,
     2358
    ],
    [
     "wtc1-f16-2",
     1693,
     2300
    ],
    [
     "wtc1-f16-3",
     1693,
     2318
    ]
   ]
  },
  {
   "id": "tchaikovsky-pathetique-2",
   "composer": "Pyotr Ilyich Tchaikovsky",
   "kicker": "A new composer: Pyotr Ilyich Tchaikovsky",
   "title": "Symphony No. 6, “Pathétique”: second movement",
   "headline": "A waltz with a limp",
   "story": [
    "A waltz has three beats to the bar. This one has five. It still glides like a waltz, but every bar has a little extra step in it, and people have called it a limping waltz ever since. The cellos begin it.",
    "The middle section turns darker. Under it the drum keeps tapping the same note, over and over, and the melody above seems unable to get away from it. Then the waltz returns.",
    "This is the second movement of Tchaikovsky’s last symphony. He conducted the first performance in St. Petersburg in October 1893 and died nine days later. Much of the symphony is stormy and sad. This movement is its stretch of grace."
   ],
   "listenFor": "Try counting five: one-two, one-two-three. Once you have it, the lilt makes sense.",
   "sources": [
    "https://en.wikipedia.org/wiki/Symphony_No._6_(Tchaikovsky)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "tchaikovsky-pathetique-2",
     "name": "",
     "sec": 496
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-17",
   "set": "wtc",
   "title": "Prelude and Fugue No. 17 in A-flat major",
   "headline": "A little concerto",
   "story": [
    "A bright, confident piece that opens with a figure like a fanfare, tossed from hand to hand. It has the manner of the Italian concertos Bach admired, cut down to fit one keyboard.",
    "A fugue for four voices on a short, open subject made mostly of leaps. In 1835 Chopin began a set of 24 preludes of his own, one in every key, with this book as his model."
   ],
   "listenFor": "In the prelude: The opening figure, a chord broken into four notes, appears in almost every bar. In the fugue: The subject is only one bar long. Listen for it at the very bottom when the lowest voice finally comes in.",
   "parts": [
    {
     "id": "wtc1-p17",
     "name": "Prelude",
     "sec": 93
    },
    {
     "id": "wtc1-f17",
     "name": "Fugue",
     "sec": 120
    }
   ],
   "pages": [
    [
     "wtc1-p17-1",
     1693,
     2336
    ],
    [
     "wtc1-p17-2",
     1693,
     2286
    ],
    [
     "wtc1-p17-3",
     1693,
     2321
    ],
    [
     "wtc1-f17-1",
     1693,
     2174
    ],
    [
     "wtc1-f17-2",
     1693,
     2301
    ],
    [
     "wtc1-f17-3",
     1693,
     2304
    ],
    [
     "wtc1-f17-4",
     1693,
     2338
    ]
   ]
  },
  {
   "id": "grieg-anitras-dance",
   "composer": "Edvard Grieg",
   "kicker": "Back to the desert",
   "title": "Peer Gynt: Anitra’s Dance",
   "headline": "Strings and one triangle",
   "story": [
    "This comes from the same act of Peer Gynt as “Morning Mood,” a little later in the day. Peer, still in the desert, has been taken for a prophet by a wandering tribe. Anitra, the chief’s daughter, dances for him. Before the act is over she has ridden off with his horse and his jewels.",
    "Grieg scores it for strings and a triangle and nothing else. Much of the string writing is plucked, so the dance seems to move on tiptoe.",
    "More than ten years after the play, Grieg chose eight numbers from his music for it and arranged them as two suites for the concert hall. The first has four: “Morning Mood,” “The Death of Åse,” “Anitra’s Dance” and “In the Hall of the Mountain King.” You have now heard three of them."
   ],
   "listenFor": "The triangle. It is the only instrument on the stage that is not a string.",
   "sources": [
    "https://en.wikipedia.org/wiki/Peer_Gynt_(Grieg)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "grieg-anitras-dance",
     "name": "",
     "sec": 240
    }
   ],
   "pages": []
  },
  {
   "id": "wtc-18",
   "set": "wtc",
   "title": "Prelude and Fugue No. 18 in G-sharp minor",
   "headline": "Three lines in conversation",
   "story": [
    "A flowing piece for three voices in a gentle, swaying rhythm. No voice is the accompaniment. Each one takes the opening idea in turn.",
    "A serious fugue in a key with five sharps. The pianist and conductor Hans von Bülow called The Well-Tempered Clavier the Old Testament of music. Beethoven’s piano sonatas, he said, were the New."
   ],
   "listenFor": "In the prelude: The opening figure in the right hand is answered a bar later by the left. In the fugue: The subject ends with the same note repeated. That gives it away every time.",
   "parts": [
    {
     "id": "wtc1-p18",
     "name": "Prelude",
     "sec": 122
    },
    {
     "id": "wtc1-f18",
     "name": "Fugue",
     "sec": 137
    }
   ],
   "pages": [
    [
     "wtc1-p18-1",
     1693,
     2343
    ],
    [
     "wtc1-p18-2",
     1693,
     2328
    ],
    [
     "wtc1-f18-1",
     1693,
     2317
    ],
    [
     "wtc1-f18-2",
     1693,
     2314
    ],
    [
     "wtc1-f18-3",
     1693,
     2286
    ],
    [
     "wtc1-f18-4",
     1693,
     2309
    ]
   ]
  },
  {
   "id": "wtc-19",
   "set": "wtc",
   "title": "Prelude and Fugue No. 19 in A major",
   "headline": "Three tunes at once",
   "story": [
    "At the start the three voices each have a different idea: one runs, one steps slowly down, one moves in a jagged rhythm. Bach then keeps the same three ideas and trades them among the voices, so that each takes a turn on top, in the middle and at the bottom.",
    "Three voices. The subject starts with a single note, stops, and only then goes on, climbing in wide steps. It is one of the oddest openings in the book."
   ],
   "listenFor": "In the prelude: Try following just the slow line that steps downward, wherever it goes. In the fugue: Every entry of the subject begins the same way: one short note and a gap.",
   "parts": [
    {
     "id": "wtc1-p19",
     "name": "Prelude",
     "sec": 91
    },
    {
     "id": "wtc1-f19",
     "name": "Fugue",
     "sec": 117
    }
   ],
   "pages": [
    [
     "wtc1-p19-1",
     1699,
     2377
    ],
    [
     "wtc1-p19-2",
     1693,
     2331
    ],
    [
     "wtc1-f19-1",
     1694,
     2192
    ],
    [
     "wtc1-f19-2",
     1693,
     2290
    ],
    [
     "wtc1-f19-3",
     1693,
     2350
    ],
    [
     "wtc1-f19-4",
     1693,
     2297
    ],
    [
     "wtc1-f19-5",
     1694,
     2322
    ]
   ]
  },
  {
   "id": "wtc-20",
   "set": "wtc",
   "title": "Prelude and Fugue No. 20 in A minor",
   "headline": "The big A minor fugue",
   "story": [
    "A short, restless prelude in a swinging rhythm, with the hands taking turns at the spinning figure.",
    "Four voices, and at four minutes the longest fugue so far. Bach puts the subject through everything he has shown us: it is turned upside down, and the entries are piled on top of one another in stretto, in both forms. At the very end the bass holds one long note under the last five bars. It is hard for two hands to manage, and some players think he had in mind an instrument with pedals for the feet, like an organ."
   ],
   "listenFor": "In the prelude: The first bars each begin with the same low note in the left hand, while the right hand spins above it. In the fugue: Look at the last line of the last page: one note at the bottom, tied from bar to bar, while everything above it keeps moving.",
   "parts": [
    {
     "id": "wtc1-p20",
     "name": "Prelude",
     "sec": 85
    },
    {
     "id": "wtc1-f20",
     "name": "Fugue",
     "sec": 245
    }
   ],
   "pages": [
    [
     "wtc1-p20-1",
     1693,
     2331
    ],
    [
     "wtc1-p20-2",
     1693,
     2273
    ],
    [
     "wtc1-p20-3",
     1693,
     2292
    ],
    [
     "wtc1-f20-1",
     1693,
     2211
    ],
    [
     "wtc1-f20-2",
     1693,
     2295
    ],
    [
     "wtc1-f20-3",
     1693,
     2267
    ],
    [
     "wtc1-f20-4",
     1693,
     2321
    ],
    [
     "wtc1-f20-5",
     1693,
     2287
    ],
    [
     "wtc1-f20-6",
     1693,
     2304
    ],
    [
     "wtc1-f20-7",
     1693,
     2338
    ],
    [
     "wtc1-f20-8",
     1693,
     2327
    ]
   ]
  },
  {
   "id": "wtc-21",
   "set": "wtc",
   "title": "Prelude and Fugue No. 21 in B-flat major",
   "headline": "Like someone trying out the instrument",
   "story": [
    "Fast broken chords, then sudden full chords and flying scales. It sounds improvised, as if a player had sat down to test a new keyboard. Preludes began as exactly that.",
    "A cheerful fugue for three voices with a long subject that begins with a bounce and ends with a run of even notes.",
    "The copy Bach wrote out in 1722, with its title page in his own hand, still exists. It is kept in the State Library in Berlin."
   ],
   "listenFor": "In the prelude: Halfway through, the running stops for big chords with scales rushing between them. In the fugue: The subject is four bars long. Two other ideas join it and the three keep company throughout.",
   "parts": [
    {
     "id": "wtc1-p21",
     "name": "Prelude",
     "sec": 79
    },
    {
     "id": "wtc1-f21",
     "name": "Fugue",
     "sec": 116
    }
   ],
   "pages": [
    [
     "wtc1-p21-1",
     1693,
     2368
    ],
    [
     "wtc1-p21-2",
     1693,
     2312
    ],
    [
     "wtc1-p21-3",
     1693,
     2284
    ],
    [
     "wtc1-p21-4",
     1693,
     2327
    ],
    [
     "wtc1-f21-1",
     1693,
     2336
    ],
    [
     "wtc1-f21-2",
     1693,
     2285
    ],
    [
     "wtc1-f21-3",
     1693,
     2289
    ],
    [
     "wtc1-f21-4",
     1693,
     2308
    ]
   ]
  },
  {
   "id": "wtc-22",
   "set": "wtc",
   "title": "Prelude and Fugue No. 22 in B-flat minor",
   "headline": "Five voices again",
   "story": [
    "One of the most solemn pieces in the book. A steady pulse of repeated notes runs underneath from start to finish, like slow footsteps, while the upper voices rise and fall in full harmony.",
    "The second and last fugue for five voices. The subject is two slow notes, a silence, and then a great leap upward, from which it steps slowly back down. Beethoven thought enough of this fugue to write it out for five string instruments."
   ],
   "listenFor": "In the prelude: Near the end the music stops on a single tense chord, held under a pause mark, before the last quiet bars. In the fugue: Near the end all five voices enter with the subject one after another in quick succession, each a beat or two behind the last.",
   "parts": [
    {
     "id": "wtc1-p22",
     "name": "Prelude",
     "sec": 148
    },
    {
     "id": "wtc1-f22",
     "name": "Fugue",
     "sec": 198
    }
   ],
   "pages": [
    [
     "wtc1-p22-1",
     1693,
     2206
    ],
    [
     "wtc1-p22-2",
     1693,
     2339
    ],
    [
     "wtc1-f22-1",
     1693,
     2188
    ],
    [
     "wtc1-f22-2",
     1693,
     2289
    ],
    [
     "wtc1-f22-3",
     1693,
     2326
    ]
   ]
  },
  {
   "id": "wtc-23",
   "set": "wtc",
   "title": "Prelude and Fugue No. 23 in B major",
   "headline": "Next to last",
   "story": [
    "A short, flowing prelude built from one small turning figure that every voice takes up in turn.",
    "A fugue for four voices, bright and untroubled. Twenty years after finishing this book Bach did the whole thing again: a second set of 24 preludes and fugues, known as Book 2."
   ],
   "listenFor": "In the prelude: The turning figure is in the first bar, in the right hand. See how many bars begin with it. In the fugue: The subject rises by step and ends with a trill. It starts alone on the lower staff.",
   "parts": [
    {
     "id": "wtc1-p23",
     "name": "Prelude",
     "sec": 60
    },
    {
     "id": "wtc1-f23",
     "name": "Fugue",
     "sec": 109
    }
   ],
   "pages": [
    [
     "wtc1-p23-1",
     1693,
     2360
    ],
    [
     "wtc1-p23-2",
     1693,
     2333
    ],
    [
     "wtc1-f23-1",
     1693,
     2359
    ],
    [
     "wtc1-f23-2",
     1693,
     2324
    ],
    [
     "wtc1-f23-3",
     1693,
     2318
    ]
   ]
  },
  {
   "id": "wtc-24",
   "set": "wtc",
   "title": "Prelude and Fugue No. 24 in B minor",
   "headline": "All twelve notes",
   "story": [
    "The last key. Bach wrote Andante over this prelude, a walking pace. He marked very few pieces in this book with a speed. The bass walks in steady, even notes from beginning to end, while two upper voices lean on one another above it. It is in two halves, and each is played twice.",
    "The book ends with its longest fugue, eight minutes in this recording, for four voices. Bach marked it Largo, very slow. Its subject uses every one of the twelve notes on the keyboard, white and black, before it is done. In a book written to show that all the keys could be used, he closes with a tune that touches every note there is."
   ],
   "listenFor": "In the prelude: Follow the bottom staff: an unbroken line of even notes, like someone walking. In the fugue: The subject moves in sighing pairs, two notes joined by a curved line. You can see those pairs on the page each time it enters.",
   "parts": [
    {
     "id": "wtc1-p24",
     "name": "Prelude",
     "sec": 148
    },
    {
     "id": "wtc1-f24",
     "name": "Fugue",
     "sec": 482
    }
   ],
   "pages": [
    [
     "wtc1-p24-1",
     1693,
     2347
    ],
    [
     "wtc1-p24-2",
     1693,
     2307
    ],
    [
     "wtc1-p24-3",
     1693,
     2278
    ],
    [
     "wtc1-f24-1",
     1693,
     2179
    ],
    [
     "wtc1-f24-2",
     1693,
     2293
    ],
    [
     "wtc1-f24-3",
     1693,
     2277
    ],
    [
     "wtc1-f24-4",
     1693,
     2311
    ],
    [
     "wtc1-f24-5",
     1693,
     2303
    ],
    [
     "wtc1-f24-6",
     1694,
     2308
    ],
    [
     "wtc1-f24-7",
     1694,
     2281
    ],
    [
     "wtc1-f24-8",
     1693,
     2320
    ],
    [
     "wtc1-f24-9",
     1693,
     2388
    ]
   ]
  },
  {
   "id": "goldberg-day-01",
   "set": "gold",
   "title": "Goldberg Variations: Aria",
   "headline": "Music for a count who couldn’t sleep",
   "story": [
    "With The Well-Tempered Clavier finished, the next few weeks belong to one piece: Bach’s Goldberg Variations, an Aria and thirty variations on it, taken a few at a time.",
    "The story comes from Bach’s first biographer, Johann Nikolaus Forkel. Count Keyserlingk, a Russian ambassador, was often ill and slept badly. A young keyboard player named Johann Gottlieb Goldberg lived in his house and played for him through the sleepless nights. The Count asked Bach for some pieces to cheer those hours, Bach wrote him a set of thirty variations, and the Count sent back a golden goblet filled with a hundred gold coins.",
    "Historians have their doubts. Forkel was writing sixty years later, the printed music carries no dedication, and Goldberg was only 14 when it came out in 1741. The name stuck all the same."
   ],
   "listenFor": "It is a slow dance in three, a sarabande, and the melody is thick with trills and turns. The thirty variations that follow do not use that melody. They are built on the bass line, the notes in the left hand.",
   "parts": [
    {
     "id": "goldberg-00",
     "name": "Aria",
     "sec": 300
    }
   ],
   "pages": [
    [
     "goldberg-00-1",
     1693,
     2168
    ],
    [
     "goldberg-00-2",
     1693,
     2282
    ]
   ]
  },
  {
   "id": "goldberg-day-02",
   "set": "gold",
   "title": "Goldberg Variations: Variations 1 to 3",
   "headline": "Off at a run, and the first canon",
   "story": [
    "Variation 1. After the slow Aria, the first variation is quick and bright. The melody of the Aria is gone. What Bach keeps is its bass line and its harmony, thirty-two bars in two equal halves, and he will keep them through all thirty variations.",
    "Variation 2. Two upper voices trade a little figure back and forth while the bass keeps walking underneath. It is laid out like the trio sonatas of the time, which were written for two violins and a cello.",
    "Variation 3. A canon is a round, like “Row, Row, Row Your Boat”: one voice begins and a second follows with exactly the same notes a little later. Here the follower starts one bar behind the leader, on the very same note. Every third variation from now on is a canon, and each time the follower starts one step higher than before."
   ],
   "listenFor": "In Variation 3: The two canon voices are both on the upper staff. The lower staff has a free bass line that is not part of the round.",
   "parts": [
    {
     "id": "goldberg-01",
     "name": "Variation 1",
     "sec": 116
    },
    {
     "id": "goldberg-02",
     "name": "Variation 2",
     "sec": 124
    },
    {
     "id": "goldberg-03",
     "name": "Variation 3",
     "sec": 117
    }
   ],
   "pages": [
    [
     "goldberg-01-1",
     1693,
     2172
    ],
    [
     "goldberg-01-2",
     1693,
     2277
    ],
    [
     "goldberg-02-1",
     1693,
     2026
    ],
    [
     "goldberg-02-2",
     1693,
     802
    ],
    [
     "goldberg-03-1",
     1693,
     1349
    ],
    [
     "goldberg-03-2",
     1693,
     2287
    ]
   ]
  },
  {
   "id": "goldberg-day-03",
   "set": "gold",
   "title": "Goldberg Variations: Variations 4 to 6",
   "headline": "A dance, crossed hands and a second canon",
   "story": [
    "Variation 4. A minute of sturdy dance music in a quick three, close to a dance of the time called the passepied. One voice starts a short figure and another copies it a bar later, sometimes upside down.",
    "Variation 5. Bach’s title page says the variations are for a harpsichord with two keyboards, one above the other. Over this variation he wrote “for one or two keyboards.” One hand runs in fast notes while the other leaps back and forth over it, and with two keyboards the hands do not collide. On a piano they share one.",
    "Variation 6. The second canon. This time the follower begins one note higher than the leader, a bar later, so the two lines keep brushing against each other. The tune is a gently falling scale."
   ],
   "listenFor": "In Variation 5: Watch the long leaps in the slower hand. They jump right across the staff.",
   "parts": [
    {
     "id": "goldberg-04",
     "name": "Variation 4",
     "sec": 69
    },
    {
     "id": "goldberg-05",
     "name": "Variation 5",
     "sec": 94
    },
    {
     "id": "goldberg-06",
     "name": "Variation 6",
     "sec": 98
    }
   ],
   "pages": [
    [
     "goldberg-04-1",
     1693,
     2209
    ],
    [
     "goldberg-05-1",
     1693,
     2209
    ],
    [
     "goldberg-05-2",
     1693,
     2301
    ],
    [
     "goldberg-06-1",
     1693,
     2209
    ],
    [
     "goldberg-06-2",
     1693,
     811
    ]
   ]
  },
  {
   "id": "goldberg-day-04",
   "set": "gold",
   "title": "Goldberg Variations: Variations 7 to 9",
   "headline": "A jig in Bach’s own hand",
   "story": [
    "Variation 7. In 1974 Bach’s own printed copy of the Goldberg Variations came to light, with corrections and additions in his hand. Over this variation he had written “al tempo di Giga,” in the time of a jig. You can see the words on the page.",
    "Variation 8. This one Bach marked for two keyboards outright. Both hands work in the same part of the instrument, one over the other, which is simple on a harpsichord with two keyboards and awkward on a piano, where the fingers get in one another’s way.",
    "Variation 9. The third canon. The follower now begins a third away from the leader, two steps up, which is the sweetest-sounding distance of all. The bass underneath is busier than in the earlier canons."
   ],
   "listenFor": "In Variation 7: It skips in a long-short, long-short rhythm with crisp little ornaments.",
   "parts": [
    {
     "id": "goldberg-07",
     "name": "Variation 7",
     "sec": 132
    },
    {
     "id": "goldberg-08",
     "name": "Variation 8",
     "sec": 117
    },
    {
     "id": "goldberg-09",
     "name": "Variation 9",
     "sec": 126
    }
   ],
   "pages": [
    [
     "goldberg-07-1",
     1693,
     1330
    ],
    [
     "goldberg-07-2",
     1693,
     2278
    ],
    [
     "goldberg-08-1",
     1693,
     2306
    ],
    [
     "goldberg-08-2",
     1693,
     2293
    ],
    [
     "goldberg-09-1",
     1693,
     2193
    ]
   ]
  },
  {
   "id": "goldberg-day-05",
   "set": "gold",
   "title": "Goldberg Variations: Variations 10 to 12",
   "headline": "A little fugue and a mirror",
   "story": [
    "Variation 10. Bach calls this a Fughetta, a small fugue. After The Well-Tempered Clavier you know how it goes: one voice states the subject alone, and three more come in with it one at a time.",
    "Variation 11. Another piece for two keyboards: two lines only, running scales and broken chords, with the hands crossing over and under each other throughout.",
    "Variation 12. The fourth canon has a twist. The follower enters a bar later, but upside down: when the leader goes up, the follower goes down by the same amount, like a reflection in water."
   ],
   "listenFor": "In Variation 12: In the first bars the left hand repeats one note in steady beats while the mirror canon gets going above it.",
   "parts": [
    {
     "id": "goldberg-10",
     "name": "Variation 10",
     "sec": 106
    },
    {
     "id": "goldberg-11",
     "name": "Variation 11",
     "sec": 129
    },
    {
     "id": "goldberg-12",
     "name": "Variation 12",
     "sec": 136
    }
   ],
   "pages": [
    [
     "goldberg-10-1",
     1693,
     2201
    ],
    [
     "goldberg-11-1",
     1693,
     2330
    ],
    [
     "goldberg-11-2",
     1693,
     2295
    ],
    [
     "goldberg-12-1",
     1693,
     2165
    ],
    [
     "goldberg-12-2",
     1693,
     2294
    ]
   ]
  },
  {
   "id": "goldberg-day-06",
   "set": "gold",
   "title": "Goldberg Variations: Variations 13 to 15",
   "headline": "A slow song, and the first shadow",
   "story": [
    "Variation 13. The first long, slow variation: a sarabande like the Aria, with a melody so richly decorated that it seems to be improvised. The left hand accompanies quietly.",
    "Variation 14. After the song, fireworks: a fast piece for two keyboards full of trills, with the hands jumping from one end of the instrument to the other.",
    "Variation 15. Halfway. For the first time the key turns from G major to G minor, and the mood darkens. It is a canon at the fifth, and again a mirror canon, with the follower upside down. Only three of the thirty variations are in the minor. Bach places each of them with care."
   ],
   "listenFor": "In Variation 15: Listen to the last bar. The right hand climbs and simply stops, high up, with nothing under it.",
   "parts": [
    {
     "id": "goldberg-13",
     "name": "Variation 13",
     "sec": 254
    },
    {
     "id": "goldberg-14",
     "name": "Variation 14",
     "sec": 137
    },
    {
     "id": "goldberg-15",
     "name": "Variation 15",
     "sec": 273
    }
   ],
   "pages": [
    [
     "goldberg-13-1",
     1693,
     2223
    ],
    [
     "goldberg-13-2",
     1693,
     2321
    ],
    [
     "goldberg-13-3",
     1693,
     825
    ],
    [
     "goldberg-14-1",
     1693,
     1415
    ],
    [
     "goldberg-14-2",
     1693,
     2295
    ],
    [
     "goldberg-14-3",
     1693,
     2281
    ],
    [
     "goldberg-15-1",
     1693,
     2241
    ],
    [
     "goldberg-15-2",
     1693,
     2329
    ]
   ]
  },
  {
   "id": "goldberg-day-07",
   "set": "gold",
   "title": "Goldberg Variations: Variations 16 to 18",
   "headline": "The second half begins",
   "story": [
    "Variation 16. Bach opens the second half the way a French opera began: with an Overture. First comes a grand, slow section in jerky long-short rhythms, started and ended with big chords. Then the time changes and a quick, fugue-like section takes over.",
    "Variation 17. Another showpiece for two keyboards. The two hands run in quick notes, often moving together a few notes apart.",
    "Variation 18. The canon at the sixth. The two upper voices move in long notes, one half a bar behind the other, so that each keeps holding on while the other moves. Underneath, the bass strides along."
   ],
   "listenFor": "In Variation 16: Find the place on the page where the time signature changes. Everything speeds up there.",
   "parts": [
    {
     "id": "goldberg-16",
     "name": "Variation 16",
     "sec": 189
    },
    {
     "id": "goldberg-17",
     "name": "Variation 17",
     "sec": 104
    },
    {
     "id": "goldberg-18",
     "name": "Variation 18",
     "sec": 109
    }
   ],
   "pages": [
    [
     "goldberg-16-1",
     1693,
     2220
    ],
    [
     "goldberg-16-2",
     1693,
     2320
    ],
    [
     "goldberg-17-1",
     1693,
     2196
    ],
    [
     "goldberg-17-2",
     1693,
     2288
    ],
    [
     "goldberg-18-1",
     1693,
     2193
    ]
   ]
  },
  {
   "id": "goldberg-day-08",
   "set": "gold",
   "title": "Goldberg Variations: Variations 19 to 21",
   "headline": "A music box, a showpiece and a lament",
   "story": [
    "Variation 19. A light dance in three for three voices. One steady pattern of quick notes is passed around among them while the others mark the beat.",
    "Variation 20. A dazzling piece for two keyboards. At the start one hand plays a line of plain notes and the other fills in the gaps, hopping over and under it. Then the patterns get faster.",
    "Variation 21. A canon at the seventh, and the second of the three variations in G minor. The bass sinks by half steps, the old sign of grief you heard in the F minor fugue, and the two canon voices wind above it."
   ],
   "listenFor": "In Variation 21: The bass line in the first bars goes down one small step at a time.",
   "parts": [
    {
     "id": "goldberg-19",
     "name": "Variation 19",
     "sec": 85
    },
    {
     "id": "goldberg-20",
     "name": "Variation 20",
     "sec": 125
    },
    {
     "id": "goldberg-21",
     "name": "Variation 21",
     "sec": 235
    }
   ],
   "pages": [
    [
     "goldberg-19-1",
     1693,
     2209
    ],
    [
     "goldberg-20-1",
     1693,
     2207
    ],
    [
     "goldberg-20-2",
     1693,
     2298
    ],
    [
     "goldberg-21-1",
     1693,
     2210
    ]
   ]
  },
  {
   "id": "goldberg-day-09",
   "set": "gold",
   "title": "Goldberg Variations: Variations 22 to 24",
   "headline": "Daylight",
   "story": [
    "Variation 22. After the sadness, daylight. This variation is in four voices that copy one another much as they would in a fugue, in the sturdy old style of church music. Bach marked it “alla breve,” two broad beats to the bar.",
    "Variation 23. For two keyboards again. The hands chase each other down the keyboard a moment apart, then come together in runs of double notes.",
    "Variation 24. The follower now sings the leader’s tune a whole octave away, first below and later above. The rhythm is a gentle rocking, like the pastoral prelude in E major."
   ],
   "listenFor": "In Variation 22: There is one ornament in the whole piece: a single long trill held across two bars.",
   "parts": [
    {
     "id": "goldberg-22",
     "name": "Variation 22",
     "sec": 93
    },
    {
     "id": "goldberg-23",
     "name": "Variation 23",
     "sec": 140
    },
    {
     "id": "goldberg-24",
     "name": "Variation 24",
     "sec": 166
    }
   ],
   "pages": [
    [
     "goldberg-22-1",
     1693,
     2302
    ],
    [
     "goldberg-23-1",
     1693,
     2321
    ],
    [
     "goldberg-23-2",
     1693,
     2337
    ],
    [
     "goldberg-24-1",
     1693,
     2234
    ],
    [
     "goldberg-24-2",
     1693,
     2362
    ]
   ]
  },
  {
   "id": "goldberg-day-10",
   "set": "gold",
   "title": "Goldberg Variations: Variation 25",
   "headline": "The black pearl",
   "story": [
    "The third and last variation in G minor, and the longest piece in the set by far: more than nine minutes in this recording. Bach marked it Adagio in his own copy.",
    "The great harpsichordist Wanda Landowska called it the black pearl of the Goldberg Variations. The melody twists through notes that do not belong to the key, and the harmony underneath goes to places nothing else in the piece has prepared you for."
   ],
   "listenFor": "Give this one time. The melody is in the right hand, over a slow, steady accompaniment in the left.",
   "parts": [
    {
     "id": "goldberg-25",
     "name": "Variation 25",
     "sec": 558
    }
   ],
   "pages": [
    [
     "goldberg-25-1",
     1693,
     2168
    ],
    [
     "goldberg-25-2",
     1693,
     2340
    ],
    [
     "goldberg-25-3",
     1693,
     2323
    ]
   ]
  },
  {
   "id": "goldberg-day-11",
   "set": "gold",
   "title": "Goldberg Variations: Variations 26 to 28",
   "headline": "Out into the light",
   "story": [
    "Variation 26. Nothing could be less like the variation before it. One hand spins an endless ribbon of quick notes while the other plays the slow, stately rhythm of a sarabande, and then they trade places. Bach even gives the two hands different time signatures.",
    "Variation 27 is the ninth and last canon, with the follower nine steps above the leader. It is the only canon in the set with no bass line under it: just the two voices, one for each hand. Variation 28 is built out of trills, written out note by note, that shimmer in the middle while the hands pick out a tune above and below."
   ],
   "listenFor": "In Variation 26: Look at the start of the first line: the two staves have different numbers on them.",
   "parts": [
    {
     "id": "goldberg-26",
     "name": "Variation 26",
     "sec": 123
    },
    {
     "id": "goldberg-27-28",
     "name": "Variations 27 and 28",
     "sec": 257
    }
   ],
   "pages": [
    [
     "goldberg-26-1",
     1693,
     2196
    ],
    [
     "goldberg-26-2",
     1693,
     2295
    ],
    [
     "goldberg-27-28-1",
     1693,
     2196
    ],
    [
     "goldberg-27-28-2",
     1693,
     2302
    ],
    [
     "goldberg-27-28-3",
     1693,
     2130
    ],
    [
     "goldberg-27-28-4",
     1693,
     2331
    ],
    [
     "goldberg-27-28-5",
     1693,
     2315
    ]
   ]
  },
  {
   "id": "goldberg-day-12",
   "set": "gold",
   "title": "Goldberg Variations: Variations 29 and 30, and the Aria again",
   "headline": "A family joke, and home again",
   "story": [
    "Variation 29. The grandest of the showpieces. Heavy chords are hammered out by the two hands in alternation, and between them brilliant runs sweep down the keyboard, shared from hand to hand.",
    "Variation 30. By the pattern, this should be a canon at the tenth. Bach writes a Quodlibet instead, a musical joke in which popular songs are sung on top of one another. According to his first biographer, the Bach family did this at their gatherings. They began with a hymn and then went on to comic songs, all mixed together on the spur of the moment, and laughed until they could hardly sing. Bach did not name the tunes. By tradition, one of them is a folk song whose singer complains that cabbage and turnips have driven him from home, and that he would have stayed if his mother had cooked meat.",
    "Aria da capo. At the end of the last variation Bach wrote “Aria da Capo”: the Aria, from the beginning. It is the same music the set began with, note for note. It does not sound the same. After thirty variations on its bass line, the old melody comes back like someone returning from a long journey."
   ],
   "listenFor": "How different the same notes feel now. Bach’s title page says he composed the variations for music lovers, “for the refreshment of their spirits.”",
   "parts": [
    {
     "id": "goldberg-29",
     "name": "Variation 29",
     "sec": 129
    },
    {
     "id": "goldberg-30",
     "name": "Variation 30",
     "sec": 121
    },
    {
     "id": "goldberg-31",
     "name": "Aria da capo",
     "sec": 170
    }
   ],
   "pages": [
    [
     "goldberg-29-1",
     1693,
     2213
    ],
    [
     "goldberg-29-2",
     1693,
     2281
    ],
    [
     "goldberg-30-1",
     1693,
     2209
    ],
    [
     "goldberg-31-1",
     1693,
     2077
    ],
    [
     "goldberg-31-2",
     1693,
     2319
    ]
   ]
  },
  {
   "id": "brahms-symphony-4-4",
   "composer": "Johannes Brahms",
   "kicker": "Thirty variations",
   "title": "Symphony No. 4: finale",
   "headline": "Brahms borrows a bass line from Bach",
   "story": [
    "You have just heard thirty variations that Bach built over a bass line. Here is another set of thirty, written 144 years later.",
    "The movement opens with eight chords, one to a bar, climbing almost all the way. That is the theme. Brahms adapted it from the last movement of a Bach cantata, where it runs underneath as a repeating bass. He then writes thirty variations on it, each exactly eight bars long, one after another without a break, and a closing section to finish. It is an old form, called a passacaglia or chaconne, and it was almost unheard of in a symphony.",
    "This is the finale of Brahms’s last symphony. He conducted the first performance himself, in the small German town of Meiningen, on October 25, 1885."
   ],
   "listenFor": "Learn the eight rising notes at the start, then try to keep hearing them underneath. About three minutes in, the music slows and quiets and a solo flute takes over: the theme is still there.",
   "sources": [
    "https://en.wikipedia.org/wiki/Symphony_No._4_(Brahms)"
   ],
   "set": "musopen",
   "parts": [
    {
     "id": "brahms-symphony-4-4",
     "name": "",
     "sec": 668
    }
   ],
   "pages": []
  }
 ]
};
