/*
  One entry per day. To add days, copy an entry and change every field.

  date        YYYY-MM-DD, the day she sees it
  kicker      one short line saying why this piece today
  title       the piece
  composer    who wrote it
  performers  who is playing in the video
  length      plain words about how long it runs
  youtube     the video id (the part after "v=" in a YouTube link)
  start, end  optional: seconds into the video to start and stop at
  backup      optional: a second video id, used by itself if the first one
              has been taken down
  headline    title of the story
  story       paragraphs, one string each
  listenFor   one thing to listen for
  score       optional: a second video that shows the score as the music plays
              { youtube, start, end, performers, length }
  page        optional: a picture of a few bars or a manuscript page
              { src, alt, caption } where src is a file in /scores
  note        optional: { from, text, audio } where audio is a file in /notes.
              Add lead: true to show it as a letter at the top of the day,
              with heading and sign for its first and last lines.

  A day with no video uses these in place of youtube and score:
  audio       { src, performers, length } where src is a file in /audio
  pages       the score, one picture per page: [{ src, alt }], files in /scores
  pagesCaption  one line under the score
  sources     where the facts were checked (shown only in preview)
*/
window.PIECES = {
  from: "Nick",
  /* Which view opens first on days that have both: "players" or "score".
     After she taps one, the iPad remembers her choice. */
  startWith: "players",
  /* YouTube usually plays an advertisement before the music. This adds a
     line under the video that says so. Set to false to remove the line. */
  adNote: true,
  entries: [
    {
      date: "2026-12-25",
      kicker: "On this day in 1734",
      title: "Christmas Oratorio, Part I",
      composer: "Johann Sebastian Bach",
      performers: "Netherlands Bach Society, led by Shunske Sato",
      length: "The opening chorus is about the first eight minutes. The whole cantata runs 26.",
      youtube: "PhhRDst_l10",
      score: {
        youtube: "4tdYAENeFTo",
        performers: "A different recording. The score scrolls past as it plays, with the words in English underneath.",
        length: "26 minutes."
      },
      headline: "It begins with the drums",
      story: [
        "On Christmas morning in 1734, the congregation at St. Nicholas Church in Leipzig heard this for the first time, with Bach himself leading. That afternoon he performed it again across town at St. Thomas. It was the first of six parts, each written for a different service between Christmas Day and Epiphany.",
        "The joyful opening was not new. A year earlier Bach had written the same music for the birthday of Maria Josepha, Queen of Poland and Electress of Saxony, to the words “Resound, you drums! Ring out, you trumpets!” For Christmas he kept the notes and changed the words."
      ],
      listenFor: "The very first sound is the kettledrums, alone. They are left over from the birthday version, which opened by calling for them.",
      note: {
        lead: true,
        heading: "Merry Christmas, Grandma",
        from: "Nick",
        text: "Every morning there will be a new piece of music here, with the story behind it. I chose them with you in mind: plenty of Bach, oboes, bassoons and harps, and some that connect to your own life.",
        sign: "Love, Nick"
      },
      sources: [
        "https://en.wikipedia.org/wiki/Jauchzet,_frohlocket!_Auf,_preiset_die_Tage,_BWV_248_I",
        "https://en.wikipedia.org/wiki/T%C3%B6net,_ihr_Pauken!_Erschallet,_Trompeten!_BWV_214"
      ]
    },
    {
      date: "2026-12-26",
      kicker: "On this day in 1734",
      title: "Christmas Oratorio, Part II: Sinfonia",
      composer: "Johann Sebastian Bach",
      performers: "Netherlands Bach Society, led by Shunske Sato",
      length: "The Sinfonia is the first few minutes, before anyone sings. The whole cantata runs 27.",
      youtube: "0SJxUZj0PDU",
      score: {
        youtube: "n6vmNbve08c",
        performers: "A different recording. The score scrolls past as it plays.",
        length: "28 minutes. The Sinfonia comes first."
      },
      page: {
        src: "scores/2026-12-26-bach-autograph.jpg",
        alt: "A handwritten page of music in brown ink on aged paper.",
        caption: "The first page of the Sinfonia in Bach’s own hand, 1734. Across the top he lists the instruments, the oboes d’amore and oboes da caccia among them. At the bottom he has written “Pars 2 Oratorii.”"
      },
      headline: "Shepherds and angels",
      story: [
        "The day after Christmas in 1734, Bach gave Leipzig the second part of his oratorio: the shepherds in the fields at night. It opens with this Sinfonia, the only music in all six parts with no singing in it.",
        "Albert Schweitzer heard it as a conversation. The strings and flutes are the angels, and the oboes are the shepherds. Bach asked for four of them here: two oboes d’amore and two oboes da caccia, both pitched lower than the ordinary oboe."
      ],
      listenFor: "The strings and flutes begin. Then the four oboes answer on their own, and after that the two groups play together.",
      sources: [
        "https://en.wikipedia.org/wiki/Und_es_waren_Hirten_in_derselben_Gegend,_BWV_248_II"
      ]
    },
    {
      date: "2026-12-27",
      kicker: "For the harp",
      title: "Harp Concerto in B-flat major",
      composer: "George Frideric Handel",
      performers: "Julia Rovinsky, harp, with the Israel Camerata Jerusalem under Avner Biron",
      length: "16 minutes.",
      youtube: "bO2PICfCQgY",
      score: {
        youtube: "7D7K4TJOxfQ",
        performers: "A different recording, with Nicanor Zabaleta on the harp and the score on screen.",
        length: "14 minutes."
      },
      headline: "A harp at Alexander’s feast",
      story: [
        "This was first heard at Covent Garden in London on February 19, 1736, two hundred years before you were born. Handel wrote it to be played in the middle of Alexander’s Feast, his setting of John Dryden’s ode on the power of music.",
        "In the poem, the musician Timotheus plays his lyre at a banquet for Alexander the Great, and each change of tune changes the king’s mood. Just after the singer introduces Timotheus, Handel had a harp play this concerto. Two years later he published it as an organ concerto, and organists play it too."
      ],
      listenFor: "It comes in three short movements: a bright opening, a slow and thoughtful middle, and a light, quick finish.",
      sources: [
        "https://en.wikipedia.org/wiki/Organ_concertos,_Op._4_(Handel)",
        "https://en.wikipedia.org/wiki/Alexander%27s_Feast_(Handel)"
      ]
    },
    {
      date: "2026-12-28",
      kicker: "From the year you were born",
      title: "Peter and the Wolf",
      composer: "Sergei Prokofiev",
      performers: "Vancouver Symphony Orchestra, recorded by CBC Music",
      length: "30 minutes, with a narrator.",
      youtube: "MfM7Y9Pcdzw",
      headline: "The duck is an oboe",
      story: [
        "On May 2, 1936, about five weeks before you were born, a children’s concert at the Moscow Conservatory included a new piece by Sergei Prokofiev. Natalya Sats, who ran the Central Children’s Theatre in Moscow, had asked him for something that would teach children the instruments of the orchestra. He wrote the piano version in under a week.",
        "The premiere made little impression. Sats was ill, the stand-in narrator was inexperienced, and the piece drew little attention. It did not stay that way. Two of its characters belong to your instruments: the duck is the oboe, and the grumbling grandfather is the bassoon."
      ],
      listenFor: "Each character has its own instrument. The bird is a flute, the cat a clarinet, the wolf three horns, and Peter the strings. The hunters’ gunshots are the kettledrums and bass drum.",
      sources: [
        "https://en.wikipedia.org/wiki/Peter_and_the_Wolf"
      ]
    },
    {
      date: "2026-12-29",
      kicker: "For the oboe",
      title: "Oboe Concerto in D minor",
      composer: "Alessandro Marcello",
      performers: "Ramón Ortega, oboe, with the Zagreb Soloists",
      length: "12 minutes.",
      youtube: "drwRcDyfyhQ",
      score: {
        youtube: "dP1u1ElFQGc",
        performers: "A different recording, with Paolo Grazzi on the oboe and the Venice Baroque Orchestra. The score is on screen.",
        length: "10 minutes."
      },
      headline: "The concerto Bach copied out",
      story: [
        "Alessandro Marcello was a Venetian nobleman, a senator’s son with the means to follow his interest in music. This concerto was printed in Amsterdam in 1717. Bach knew it before that. Working in Weimar, he arranged it for solo keyboard from a handwritten copy, as he did with concertos by Vivaldi.",
        "For a long time the piece travelled under the wrong names. In the 1800s Bach’s version was published as Vivaldi’s. In 1923 the oboe concerto was printed under the name of Alessandro’s better-known brother, Benedetto. Alessandro only got the credit back in the second half of the twentieth century."
      ],
      listenFor: "In the slow middle movement the strings keep a steady pulse while the oboe sings one long line above them. Oboists often play it with the ornaments Bach added in his keyboard version.",
      sources: [
        "https://en.wikipedia.org/wiki/Oboe_Concerto_(Marcello)",
        "https://en.wikipedia.org/wiki/Alessandro_Marcello"
      ]
    },
    {
      date: "2026-12-30",
      kicker: "For a winter day",
      title: "Winter, from The Four Seasons",
      composer: "Antonio Vivaldi",
      performers: "Cynthia Freivogel, violin, with Voices of Music",
      length: "9 minutes.",
      youtube: "ZPdk5GaIDjo",
      score: {
        youtube: "ecKLLeF39Ro",
        performers: "A different recording. This one shows the solo violin’s part, with the lines of the sonnet printed over the music they describe.",
        length: "9 minutes."
      },
      headline: "By the fire, with rain outside",
      story: [
        "Vivaldi published The Four Seasons in Amsterdam in 1725 with a sonnet for each concerto, possibly his own, saying what the music describes. Winter’s poem opens with shivering in the snow, stamping feet and chattering teeth.",
        "The slow middle movement goes indoors. Its two lines of the sonnet describe passing quiet, contented days by the fire while the rain pours down outside. The last movement heads back out onto the ice: walking carefully, slipping, falling, and running on until the ice cracks."
      ],
      listenFor: "In the middle movement the plucked strings are the rain, and the solo violin is the comfort of the fire.",
      sources: [
        "https://en.wikipedia.org/wiki/The_Four_Seasons_(Vivaldi)"
      ]
    },
    {
      date: "2026-12-31",
      kicker: "For New Year’s Eve",
      title: "Music for the Royal Fireworks",
      composer: "George Frideric Handel",
      performers: "The English Concert, on instruments of Handel’s time",
      length: "19 minutes.",
      youtube: "EkttBYzD-jY",
      score: {
        youtube: "yqN_qhLSi3A",
        performers: "A different recording, by The King’s Consort under Robert King, with the score on screen.",
        length: "20 minutes."
      },
      headline: "Twenty-four oboes and twelve bassoons",
      story: [
        "In 1749 King George II ordered a fireworks display in London’s Green Park to celebrate the end of a war, and Handel was to write the music. The king wanted military instruments only and hoped there would be “no fiddles.” Handel left out the strings against his will and wrote for an enormous outdoor band: 24 oboes, 12 bassoons, nine trumpets, nine horns and kettledrums.",
        "A public rehearsal at Vauxhall Gardens drew a crowd said to be over twelve thousand, and carriages blocked London Bridge for three hours. The night itself went worse. It rained, fireworks misfired, and one of the pavilions caught fire. The music was the success of the evening. A month later Handel put the strings back in."
      ],
      listenFor: "After the grand opening and a short dance comes a quiet movement called “La Paix” (Peace), and right after it the burst of “La Réjouissance” (Rejoicing).",
      sources: [
        "https://en.wikipedia.org/wiki/Music_for_the_Royal_Fireworks"
      ]
    },
    {
      date: "2027-01-01",
      kicker: "On this day in 1894",
      title: "String Quartet No. 12, “American”: third movement",
      composer: "Antonín Dvořák",
      performers: "Kontras Quartet",
      length: "4 minutes.",
      youtube: "XCONEC1INdA",
      score: {
        youtube: "AAkWb_6McWw",
        start: 1061,
        end: 1309,
        performers: "A different recording, with the score on screen. It starts at the third movement.",
        length: "4 minutes."
      },
      page: {
        src: "scores/2027-01-01-dvorak-bird.png",
        alt: "Two short lines of printed music for violin.",
        caption: "Top: the bird’s song as Dvořák wrote it down. Bottom: how it appears in the first violin in the third movement."
      },
      headline: "A bird in the third movement",
      story: [
        "On this day in 1894, the Kneisel Quartet played this in Boston, the first time it was heard in public. Dvořák had written it the summer before in Spillville, a small Czech village in northeast Iowa where he spent his vacation. He sketched it in three days and finished it in thirteen more.",
        "He also wrote down the song of a bird he heard there and put it in the third movement. Since the 1950s it has been called a scarlet tanager. In 2016 the American ornithologist Ted Floyd made the case that it was more likely a red-eyed vireo."
      ],
      listenFor: "Early on, the first violin breaks in high above the other three. That is the bird.",
      sources: [
        "https://en.wikipedia.org/wiki/String_Quartet_No._12_(Dvo%C5%99%C3%A1k)",
        "https://www.yourclassical.org/episode/2020/01/02/dvo%C5%99%C3%A1k-reviewed"
      ]
    },
    {
      date: "2027-01-02",
      kicker: "No video today, just the music and the page",
      title: "Prelude in C major, from The Well-Tempered Clavier",
      composer: "Johann Sebastian Bach",
      headline: "Thirty-five bars of broken chords",
      audio: {
        src: "audio/bach-wtc1-prelude-1-ishizaka.mp3",
        performers: "Kimiko Ishizaka, piano. She gave this recording to the public domain in 2015.",
        length: "Under three minutes."
      },
      pages: [
        { src: "scores/bach-wtc1-prelude-1-p1.png", alt: "Bars 1 to 12 of the prelude." },
        { src: "scores/bach-wtc1-prelude-1-p2.png", alt: "Bars 13 to 23 of the prelude." },
        { src: "scores/bach-wtc1-prelude-1-p3.png", alt: "Bars 24 to 35 of the prelude." }
      ],
      pagesCaption: "The whole prelude, from the Open Well-Tempered Clavier edition.",
      story: [
        "Bach dated this collection 1722 and called it The Well-Tempered Clavier. On the title page he wrote that it was “for the profit and use of musical youth desirous of learning, and especially for the pastime of those already skilled in this study.” It holds a prelude and a fugue in each of the 24 keys, and it starts here, in C major.",
        "The prelude is 35 bars long and almost all of it is one idea: a chord, spread out one note at a time. An earlier version is in the little keyboard book Bach kept for his son Wilhelm Friedemann. Much later, Charles Gounod wrote a melody to go over the top of it, which became his “Ave Maria.”"
      ],
      listenFor: "Nearly every bar has the same shape: one pattern of eight notes, played twice. Follow the lowest note of each bar down the page and you can watch the harmony move.",
      sources: [
        "https://en.wikipedia.org/wiki/The_Well-Tempered_Clavier",
        "https://en.wikipedia.org/wiki/Prelude_and_Fugue_in_C_major,_BWV_846",
        "https://archive.org/details/bach-well-tempered-clavier-book-1"
      ]
    },
    {
      date: "2027-01-03",
      kicker: "Natural history",
      title: "Piano Concerto No. 17 in G major: finale",
      composer: "Wolfgang Amadeus Mozart",
      performers: "Olga Pashchenko, piano, with Il Gardellino",
      length: "8 minutes.",
      youtube: "tywYc58bkzc",
      score: {
        youtube: "fciaxuZY6zA",
        start: 1322,
        performers: "A different recording, with the score on screen. It starts at the finale.",
        length: "8 minutes."
      },
      headline: "Mozart’s starling",
      story: [
        "On May 27, 1784, Mozart bought a starling and entered it in his expense book: 34 kreuzer. Beside the price he wrote out a tune the bird could sing, and under the tune, “That was beautiful!”",
        "The tune is very nearly the opening of this finale, which he had finished on April 12. How the bird came to know it is anyone’s guess. It got one note wrong, singing a G sharp where Mozart wrote a G, and held another note too long. The starling lived with the family for three years. When it died in June 1787, Mozart buried it in the garden and wrote a poem for it."
      ],
      listenFor: "The first tune you hear is the one the starling sang. Mozart varies it several times and then finishes at a sprint.",
      sources: [
        "https://en.wikipedia.org/wiki/Mozart%27s_starling",
        "https://en.wikipedia.org/wiki/Piano_Concerto_No._17_(Mozart)"
      ]
    },
    {
      date: "2027-01-04",
      kicker: "For the bassoon",
      title: "In the Hall of the Mountain King",
      composer: "Edvard Grieg",
      performers: "Berlin Philharmonic",
      length: "Two and a half minutes.",
      youtube: "pPLXNmKvLBQ",
      score: {
        youtube: "_Kv5q2mrfDE",
        performers: "A different recording, with the score on screen.",
        length: "Two and a half minutes."
      },
      headline: "The piece Grieg couldn’t bear",
      story: [
        "Grieg wrote this in 1875 for Henrik Ibsen’s play Peer Gynt. In the scene, Peer stands before the troll king in his hall, which is crowded with troll courtiers, gnomes and goblins.",
        "Grieg did not think much of it. “I have written something that so reeks of cowpats, ultra-Norwegianism, and ‘to-thyself-be-enough-ness’ that I cannot bear to hear it,” he wrote, “though I hope that the irony will make itself felt.” It became one of the most recognizable tunes he ever wrote."
      ],
      listenFor: "It starts as low and as quietly as the orchestra can manage, with the tune in the bassoons, cellos and basses. Then it climbs, speeds up and grows louder, and does not let go until the end.",
      sources: [
        "https://en.wikipedia.org/wiki/In_the_Hall_of_the_Mountain_King"
      ]
    },
    {
      date: "2027-01-05",
      kicker: "For the harp",
      title: "Sacred Dance and Secular Dance",
      composer: "Claude Debussy",
      performers: "Birgitte Volan Håvik, harp, with the Oslo Philharmonic under Klaus Mäkelä",
      length: "10 minutes.",
      youtube: "7pIFmoyt9EM",
      score: {
        youtube: "rMRzGjqXChs",
        performers: "A different recording, with the score on screen.",
        length: "10 minutes."
      },
      headline: "A harp with no pedals",
      story: [
        "In 1904 Gustave Lyon, director of the Paris instrument maker Pleyel, had an invention to sell: a “chromatic” harp with no pedals. It had a second set of strings slanting across the first, so that a harpist could play any note with either hand. He asked Debussy for a piece to show it off.",
        "Debussy wrote these two dances, and they were first played in Paris on November 6, 1904. Today they are nearly always played on the ordinary pedal harp. The rival harp maker, Érard, was not going to let Pleyel have the last word. Its answer is coming on Thursday."
      ],
      listenFor: "The first dance is slow and grave, the harp laying down plain chords like an old hymn. The second turns into a gentle waltz.",
      sources: [
        "https://en.wikipedia.org/wiki/Dances_for_Harp_and_String_Orchestra",
        "https://en.wikipedia.org/wiki/Introduction_and_Allegro_(Ravel)"
      ]
    },
    {
      date: "2027-01-06",
      kicker: "On this day in 1735",
      title: "Christmas Oratorio, Part VI",
      composer: "Johann Sebastian Bach",
      performers: "Netherlands Bach Society",
      length: "23 minutes.",
      youtube: "pMIZXChlK2g",
      score: {
        youtube: "JiwoNYFWszo",
        performers: "A different recording. The score scrolls past as it plays, with the words in English underneath.",
        length: "25 minutes."
      },
      headline: "The sixth and last part",
      story: [
        "On Christmas Day you heard the first part of Bach’s Christmas Oratorio. This is the last. Bach led it for the first time in Leipzig on January 6, 1735, the feast of Epiphany. It tells of the wise men from the East, King Herod, and the journey to the child.",
        "The trumpets and drums from Christmas morning are back. So is one hymn tune. It was the first chorale in Part I, and Bach brings it back for the very last number of the whole oratorio, this time with the first trumpet blazing around the choir. It is the same tune he used in the St. Matthew Passion, where it is “O Sacred Head, Now Wounded.”"
      ],
      listenFor: "The final chorale, in the last few minutes. The choir sings the hymn one line at a time while the trumpet races above it.",
      sources: [
        "https://en.wikipedia.org/wiki/Herr,_wenn_die_stolzen_Feinde_schnauben,_BWV_248_VI",
        "https://en.wikipedia.org/wiki/Christmas_Oratorio"
      ]
    },
    {
      date: "2027-01-07",
      kicker: "For the harp",
      title: "Introduction and Allegro",
      composer: "Maurice Ravel",
      performers: "Birgitte Volan Håvik, harp, with players from the Oslo Philharmonic. She is the harpist you heard on Tuesday.",
      length: "10 minutes.",
      youtube: "rv5vXFaKkIg",
      score: {
        youtube: "bBm1w8J63mg",
        performers: "A different recording, with the score on screen.",
        length: "11 minutes."
      },
      headline: "Érard answers back",
      story: [
        "On Tuesday you heard the dances Debussy wrote to show off Pleyel’s new harp. The rival firm, Érard, made pedal harps, and in 1905 it answered by asking Maurice Ravel for a piece to show what its own instrument could do.",
        "Ravel usually worked slowly. This time he was about to leave on a boating holiday with friends, so he hurried. “A week of frantic work and 3 sleepless nights enabled me to finish it, for better or worse,” he wrote. It is for seven players: harp, flute, clarinet and string quartet, with the harp plainly in charge."
      ],
      listenFor: "Late in the piece the other six fall silent and the harp plays a long solo on its own.",
      sources: [
        "https://en.wikipedia.org/wiki/Introduction_and_Allegro_(Ravel)"
      ]
    },
    {
      date: "2027-01-08",
      kicker: "Natural history",
      title: "“Pastoral” Symphony: Scene by the brook",
      composer: "Ludwig van Beethoven",
      performers: "Deutsche Kammerphilharmonie Bremen under Paavo Järvi",
      length: "12 minutes.",
      youtube: "IiONuZmUp8E",
      score: {
        youtube: "woZEKier3X8",
        start: 742,
        end: 1580,
        performers: "A different recording, by the Vienna Philharmonic under Karl Böhm, with the score on screen. It starts at this movement.",
        length: "14 minutes."
      },
      headline: "Three birds, named in the score",
      story: [
        "Beethoven loved the countryside and spent a great deal of time walking in it. His Sixth Symphony, the “Pastoral,” was first played in Vienna on December 22, 1808, in the same long, under-rehearsed concert that introduced his Fifth. He said it was “more the expression of feeling than painting.”",
        "This is the second movement, “Scene by the brook.” The strings begin with a figure that imitates flowing water. Then, near the end, Beethoven does paint. The music pauses for three birds, and he wrote their names into the score: a nightingale, played by the flute; a quail, played by the oboe; and a cuckoo, played by two clarinets."
      ],
      listenFor: "Wait for the last minute or so. The nightingale trills, the quail taps out its short call, and the cuckoo sings its two notes.",
      sources: [
        "https://en.wikipedia.org/wiki/Symphony_No._6_(Beethoven)"
      ]
    },
    {
      date: "2027-01-09",
      kicker: "From the history books",
      title: "Brandenburg Concerto No. 1",
      composer: "Johann Sebastian Bach",
      performers: "Netherlands Bach Society, led by Bojan Čičić",
      length: "20 minutes.",
      youtube: "zK4CiieG27k",
      score: {
        youtube: "4kI1Ab6_Xfk",
        performers: "A different recording, with the score on screen.",
        length: "18 minutes."
      },
      headline: "Six concertos for a prince",
      story: [
        "In 1721 Bach wrote out six of his concertos, almost entirely in his own hand, and sent them to Christian Ludwig, Margrave of Brandenburg, with a dedication dated March 24. The Margrave had once heard him play and asked him to send some music.",
        "After Bach’s death the concertos were largely forgotten. They were found again in a library in 1849 and printed for the first time the next year. During the Second World War the manuscript was sent away by train for safekeeping. The train was bombed, and the librarian in charge escaped into a nearby forest with the scores hidden under his coat. They are in the Berlin State Library today."
      ],
      listenFor: "This one is for two hunting horns, three oboes and a bassoon, along with the strings. In the slow second movement, the first oboe and a small, high violin take turns with a sorrowful melody.",
      sources: [
        "https://en.wikipedia.org/wiki/Brandenburg_Concertos"
      ]
    },
    {
      date: "2027-01-10",
      kicker: "For the bassoon",
      title: "Bassoon Concerto in B-flat major",
      composer: "Wolfgang Amadeus Mozart",
      performers: "Theo Plath, bassoon, with the Frankfurt Radio Symphony under Elias Grandy",
      length: "20 minutes.",
      youtube: "QfhxZMUy9DU",
      score: {
        youtube: "9uIbJ3Oybxg",
        performers: "A different recording, with the score on screen.",
        length: "17 minutes."
      },
      headline: "Eighteen years old",
      story: [
        "Mozart finished this on June 4, 1774. He was 18, and it was the first concerto he wrote for a wind instrument. His own manuscript is lost, but the date has survived.",
        "It is the most often performed and studied piece the bassoon has. Nearly every professional player learns it, and it is a regular test at orchestra auditions."
      ],
      listenFor: "Mozart uses the whole instrument: wide leaps from the bottom to the top in the first movement, and a long singing line in the slow one. The last movement is a courtly minuet.",
      sources: [
        "https://en.wikipedia.org/wiki/Bassoon_Concerto_(Mozart)"
      ]
    },
    {
      date: "2027-01-11",
      kicker: "Natural history",
      title: "The Lark Ascending",
      composer: "Ralph Vaughan Williams",
      performers: "Arabella Steinbacher, violin, with the NDR Radiophilharmonie",
      length: "17 minutes.",
      youtube: "SSIUKcFk0_I",
      score: {
        youtube: "xUxYtr1Z1VY",
        performers: "A different recording, with the score on screen.",
        length: "16 minutes."
      },
      headline: "A skylark, written for the violin",
      story: [
        "Vaughan Williams took the title from an 1881 poem by George Meredith, and copied twelve of its lines at the head of the score. His second wife, Ursula, later wrote that he had “made the violin become both the bird’s song and its flight.”",
        "He finished it in 1914, for violin and piano. Then the First World War came, and it waited six years to be heard. The violinist Marie Hall gave the first performance in December 1920. She also played the orchestral version you will hear today when it was new, in London on June 14, 1921, with Adrian Boult conducting."
      ],
      listenFor: "It opens with the violin alone, climbing and circling with no beat to hold it down. That is the lark. It ends the same way, the violin rising by itself until it is gone.",
      sources: [
        "https://en.wikipedia.org/wiki/The_Lark_Ascending_(Vaughan_Williams)"
      ]
    },
    {
      date: "2027-01-12",
      kicker: "No video today, just the music and the page",
      title: "Aria, from the Goldberg Variations",
      composer: "Johann Sebastian Bach",
      headline: "Music for a count who couldn’t sleep",
      audio: {
        src: "audio/bach-goldberg-aria-ishizaka.mp3",
        performers: "Kimiko Ishizaka, piano. She gave this recording to the public domain in 2012.",
        length: "5 minutes."
      },
      pages: [
        { src: "scores/bach-goldberg-aria-p1.png", alt: "Bars 1 to 16 of the Aria." },
        { src: "scores/bach-goldberg-aria-p2.png", alt: "Bars 17 to 32 of the Aria." }
      ],
      pagesCaption: "The whole Aria, from the Open Goldberg Variations edition. Each half is played twice.",
      story: [
        "The story comes from Bach’s first biographer, Johann Nikolaus Forkel. Count Keyserlingk, a Russian ambassador, was often ill and slept badly. A young keyboard player named Johann Gottlieb Goldberg lived in his house and played for him through the sleepless nights. The Count asked Bach for some pieces to cheer those hours, Bach wrote him a set of thirty variations, and the Count sent back a golden goblet filled with a hundred gold coins.",
        "Historians have their doubts. Forkel was writing sixty years later, the printed music carries no dedication, and Goldberg was only 14 when it came out in 1741. The name stuck all the same. This is the Aria the whole set begins with."
      ],
      listenFor: "It is a slow dance in three, a sarabande, and the melody is thick with trills and turns. The thirty variations that follow do not use that melody. They are built on the bass line, the notes in the left hand.",
      sources: [
        "https://en.wikipedia.org/wiki/Goldberg_Variations",
        "https://en.wikipedia.org/wiki/Open_Goldberg_Variations",
        "https://archive.org/details/OpenGoldbergVariations"
      ]
    },
    {
      date: "2027-01-13",
      kicker: "For the harp",
      title: "Concerto for Flute and Harp",
      composer: "Wolfgang Amadeus Mozart",
      performers: "Julia Rovinsky, harp, and Guy Eshed, flute, with Zubin Mehta conducting. She is the harpist you heard on December 27.",
      length: "30 minutes.",
      youtube: "4oj_2Lmb23A",
      score: {
        youtube: "XbmNvHqSI8w",
        performers: "A different recording, with the score on screen.",
        length: "27 minutes."
      },
      headline: "The duke who never paid",
      story: [
        "Mozart spent seven months of 1778 in Paris. In April the Duke of Guînes, who played the flute, asked him for a concerto he could play with his daughter, a harpist. Mozart was giving her composition lessons. He told his father that the duke played “extremely well” and that her harp playing was “magnifique.”",
        "It ended badly. The duke never paid for the concerto. For the lessons he offered half of what he owed, sent by way of his housekeeper, and Mozart refused it. In those days the harp was not yet a regular member of the orchestra, which makes this pairing an unusual one for its time."
      ],
      listenFor: "The slow middle movement begins about ten minutes in. The flute and the harp share one long, unhurried melody.",
      sources: [
        "https://en.wikipedia.org/wiki/Concerto_for_Flute,_Harp,_and_Orchestra_(Mozart)"
      ]
    },
    {
      date: "2027-01-14",
      kicker: "For the oboe",
      title: "Concerto for Oboe and Violin",
      composer: "Johann Sebastian Bach",
      performers: "Emma Black, oboe, and Shunske Sato, violin, with the Netherlands Bach Society",
      length: "14 minutes.",
      youtube: "ZIaiB9X2LGs",
      score: {
        youtube: "9T5szj41Sd4",
        performers: "A different recording, with the score on screen.",
        length: "13 minutes."
      },
      headline: "A concerto rebuilt from a copy",
      story: [
        "What survives of this piece in Bach’s hand is a concerto for two harpsichords. Scholars believe he arranged it from an earlier concerto for two melody instruments, and that the earlier one is lost.",
        "So what you hear today is a piece of detective work: the two harpsichord parts handed to an oboe and a violin, the instruments they seem to have been written for. That is why its catalogue number, BWV 1060R, ends in an R. The R is for “reconstruction.”"
      ],
      listenFor: "The slow middle movement is one long song, passed back and forth between the oboe and the violin while the orchestra stays quietly behind them.",
      sources: [
        "https://en.wikipedia.org/wiki/Keyboard_concertos_by_Johann_Sebastian_Bach"
      ]
    },
    {
      date: "2027-01-15",
      kicker: "From when you were four",
      title: "The Sorcerer’s Apprentice",
      composer: "Paul Dukas",
      performers: "London Philharmonic Orchestra under Edward Gardner",
      length: "11 minutes.",
      youtube: "J4vs0TFrGDU",
      score: {
        youtube: "7FaSpus9-d0",
        performers: "A different recording, with the score on screen.",
        length: "10 minutes."
      },
      headline: "The bassoons carry the broom",
      story: [
        "Paul Dukas wrote this in 1897 and conducted its first performance in Paris that May. It follows a poem Goethe had written a hundred years earlier. A sorcerer’s apprentice, left alone, uses a spell he has overheard to make a broom fetch water for him. It works. Then he finds he does not know how to make it stop.",
        "On November 13, 1940, when you were four, Walt Disney’s Fantasia opened in New York with Mickey Mouse as the apprentice."
      ],
      listenFor: "After a quiet, mysterious opening, the bassoons strike up the broom’s tune, bouncing along as it sets off for water. Later, when the apprentice splits the broom in two, the tune creeps back in and starts all over again.",
      sources: [
        "https://en.wikipedia.org/wiki/The_Sorcerer%27s_Apprentice_(Dukas)",
        "https://en.wikipedia.org/wiki/Fantasia_(1940_film)",
        "https://bruzanemediabase.com/en/node/600"
      ]
    },
    {
      date: "2027-01-16",
      kicker: "Natural history",
      title: "Vltava (The Moldau)",
      composer: "Bedřich Smetana",
      performers: "Czech Philharmonic under Semyon Bychkov, at Carnegie Hall",
      length: "13 minutes.",
      youtube: "N-WNR6NXnAE",
      score: {
        youtube: "BhAwqPBPIEM",
        performers: "A different recording, with the score on screen.",
        length: "11 minutes."
      },
      headline: "A river, from its two springs",
      story: [
        "The Vltava is the river that runs through Prague. In German it is the Moldau. Smetana wrote this portrait of it in under three weeks at the end of 1874, the year he lost his hearing.",
        "He left his own guide to it. The music begins at two small springs, one cold and one warm, which join into a single stream. The river runs through woods and meadows, past a farmer’s wedding, and on into the night, where mermaids dance in the moonlight. It swirls through the St. John’s Rapids, widens, flows past the old castle at Prague, and vanishes into the distance."
      ],
      listenFor: "The very beginning: two flutes rippling like a trickle of water. That is the first spring. The clarinets join as the second. Soon after comes the broad, sweeping tune in the strings, which is the river itself.",
      sources: [
        "https://en.wikipedia.org/wiki/M%C3%A1_vlast",
        "https://audienceaccess.co/bio/HNCR-109175"
      ]
    }
  ]
};
