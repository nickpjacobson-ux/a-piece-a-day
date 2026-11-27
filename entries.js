/*
  One entry per day. To add days, copy an entry and change every field.

  date        YYYY-MM-DD, the day she sees it
  kicker      one short line saying why this piece today
  title       the piece
  composer    who wrote it
  performers  who is playing in the video
  length      plain words about how long it runs
  youtube     the video id (the part after "v=" in a YouTube link)
  headline    title of the story
  story       paragraphs, one string each
  listenFor   one thing to listen for
  score       optional: a second video that shows the score as the music plays
              { youtube, performers, length }
  page        optional: a picture of a few bars or a manuscript page
              { src, alt, caption } where src is a file in /scores
  note        optional: { from, text, audio } where audio is a file in /notes
  sources     where the facts were checked (shown only in preview)
*/
window.PIECES = {
  from: "Nick",
  /* Which view opens first on days that have both: "players" or "score".
     After she taps one, the iPad remembers her choice. */
  startWith: "players",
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
        from: "Nick",
        text: "Merry Christmas, Grandma. Every morning there will be a new piece of music here, with the story behind it. I chose them with you in mind: plenty of Bach, oboes, bassoons and harps, and some that connect to your own life. Love, Nick"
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
        performers: "A different recording, with the score on screen. This video is the whole quartet from the beginning. The third movement is the short, quick one after the slow movement.",
        length: "27 minutes for all four movements."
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
    }
  ]
};
