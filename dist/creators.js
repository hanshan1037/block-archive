'use strict';

const creatorProfiles = {
  "0": {
    "url": "https://space.bilibili.com/311681310",
    "source": "https://zeroroku.com/bilibili/author/311681310",
    "audience": 766669,
    "avatar": "avatars/0.webp"
  },
  "1": {
    "url": "https://space.bilibili.com/3186399",
    "source": "https://zeroroku.com/bilibili/author/3186399",
    "audience": 1304079,
    "avatar": "avatars/1.webp"
  },
  "2": {
    "audience": 293000,
    "url": "https://www.youtube.com/channel/UC5dZWvGv0d-6asTAi0fbQ3Q",
    "source": "https://vidiq.com/youtube-stats/channel/UC5dZWvGv0d-6asTAi0fbQ3Q/",
    "platform": "YouTube",
    "avatar": "avatars/2.webp"
  },
  "3": {
    "url": "https://space.bilibili.com/3493116606679844",
    "source": "https://www.bilibili.com/video/BV1TG4y1A7HY/",
    "audience": 335148,
    "avatar": "https://i2.hdslb.com/bfs/face/12559fdf6345c80ba1820965bd31b5651fab3e11.jpg"
  },
  "4": {
    "url": "https://space.bilibili.com/24323",
    "source": "https://www.bilibili.com/video/BV1mi4y1b76M/",
    "audience": 1163505,
    "avatar": "https://i2.hdslb.com/bfs/face/0bf05a90f9230133ce6d6c153b205c6467c4648e.jpg"
  },
  "6": {
    "url": "https://space.bilibili.com/403097853",
    "source": "https://www.bilibili.com/video/BV1bPVizYEFs/",
    "audience": 249581,
    "avatar": "avatars/6.webp"
  },
  "7": {
    "url": "https://space.bilibili.com/686127",
    "source": "https://zeroroku.com/bilibili/author/686127",
    "audience": 5479182,
    "avatar": "avatars/7.webp"
  },
  "8": {
    "url": "https://space.bilibili.com/860464",
    "source": "https://zeroroku.com/bilibili/author/860464",
    "audience": 2631694,
    "channelTitle": "少年五之歌",
    "avatar": "avatars/8.webp"
  },
  "9": {
    "url": "https://space.bilibili.com/1691347",
    "source": "https://www.bilibili.com/video/BV1qW411K7a6/",
    "audience": 3227720,
    "avatar": "avatars/9.webp"
  },
  "10": {
    "url": "https://space.bilibili.com/2388153",
    "source": "https://www.bilibili.com/video/BV1Zs411c73D/",
    "audience": 466055,
    "avatar": "avatars/10.webp"
  },
  "11": {
    "url": "https://space.bilibili.com/150246204",
    "source": "https://www.bilibili.com/video/BV1EA411K7co/",
    "audience": 5172,
    "channelTitle": "金猪文化工作室",
    "avatar": "avatars/11.webp"
  },
  "12": {
    "audience": 34800000,
    "source": "https://trari.com/en/c/dream/",
    "url": "https://www.youtube.com/@dream",
    "avatar": "avatars/12.webp"
  },
  "13": {
    "audience": 23100000,
    "source": "https://freemodex.online/en/channels/games/minecraft",
    "url": "https://www.youtube.com/channel/UCFAiFyGs6oDiF1Nf-rRJpZA",
    "avatar": "avatars/13.webp"
  },
  "14": {
    "audience": 8930000,
    "source": "https://trari.com/en/c/grian/",
    "url": "https://www.youtube.com/channel/UCR9Gcq0CMm6YgTzsDxAxjOQ",
    "avatar": "avatars/14.webp"
  },
  "15": {
    "audience": 9790000,
    "source": "https://trari.com/en/c/thatmumbojumbo/",
    "url": "https://www.youtube.com/channel/UChFur_NwVSbUozOcF_F2kMg",
    "avatar": "avatars/15.webp"
  },
  "16": {
    "audience": 2220000,
    "source": "https://trari.com/en/c/goodtimeswithscar/",
    "url": "https://www.youtube.com/@goodtimeswithscar",
    "avatar": "avatars/16.webp"
  },
  "17": {
    "audience": 2090000,
    "source": "https://trari.com/en/c/bdoubleo/",
    "url": "https://www.youtube.com/@bdoubleo100",
    "avatar": "avatars/17.webp"
  },
  "18": {
    "audience": 2660000,
    "url": "https://www.youtube.com/channel/UCFKDEp9si4RmHFWJW1vYsMA",
    "source": "https://viewgoblin.com/channels/ethoslab",
    "avatar": "avatars/18.webp"
  },
  "19": {
    "audience": 839000,
    "url": "https://www.youtube.com/channel/UCHSI8erNrN6hs3sUK6oONLA",
    "source": "https://www.youtube.com/channel/UCHSI8erNrN6hs3sUK6oONLA",
    "avatarSource": "https://x.com/ilmango1",
    "avatar": "avatars/19.webp"
  },
  "20": {
    "audience": 11400000,
    "url": "https://www.youtube.com/channel/UCshoKvlZGZ20rVgazZp5vnQ",
    "source": "https://viewgoblin.com/channels/captainsparklez",
    "avatar": "avatars/20.webp"
  },
  "21": {
    "audience": 34200000,
    "source": "https://freemodex.online/en/channels/games/minecraft",
    "url": "https://www.youtube.com/channel/UCbKWv2x9t6u8yZoB3KcPtnw",
    "avatar": "avatars/21.webp"
  },
  "22": {
    "audience": 11900000,
    "url": "https://www.youtube.com/channel/UCawEP-InoKYKutsgq_vqIXA",
    "source": "https://viewgoblin.com/channels/squaredmediayt",
    "avatar": "avatars/22.webp"
  },
  "23": {
    "audience": 10900000,
    "url": "https://www.youtube.com/channel/UCj5i58mCkAREDqFWlhaQbOw",
    "source": "https://viewgoblin.com/channels/stampycat",
    "avatar": "avatars/23.webp"
  },
  "24": {
    "audience": 2250000,
    "source": "https://trari.com/en/c/geminitaymc/",
    "url": "https://www.youtube.com/@geminitaymc",
    "avatar": "avatars/24.webp"
  },
  "25": {
    "audience": 4060000,
    "source": "https://trari.com/en/c/smallishbeans/",
    "url": "https://www.youtube.com/@smallishbeans",
    "avatar": "avatars/25.webp"
  },
  "26": {
    "audience": 843000,
    "source": "https://trari.com/en/c/pearlescentmoon/",
    "url": "https://www.youtube.com/@pearlescentmoon",
    "avatar": "avatars/26.webp"
  },
  "27": {
    "audience": 1200000,
    "source": "https://trari.com/en/c/tangoteklp/",
    "url": "https://www.youtube.com/@tangoteklp",
    "avatar": "avatars/27.webp"
  },
  "28": {
    "audience": 1040000,
    "url": "https://www.youtube.com/channel/UC4O9HKe9Jt5yAhKuNv3LXpQ",
    "source": "https://vidiq.com/youtube-stats/channel/%40docm77/",
    "avatar": "avatars/28.webp"
  },
  "29": {
    "audience": 1310000,
    "source": "https://trari.com/en/c/impulsesv/",
    "url": "https://www.youtube.com/@impulsesv",
    "avatar": "avatars/29.webp"
  },
  "30": {
    "audience": 1880000,
    "source": "https://trari.com/en/c/xisumavoid/",
    "url": "https://www.youtube.com/@xisumavoid",
    "avatar": "avatars/30.webp"
  },
  "31": {
    "audience": 397000,
    "url": "https://www.youtube.com/channel/UCjI5qxhtyv3srhWr60HemRw",
    "source": "https://vidiq.com/youtube-stats/channel/%40zombiecleo/",
    "avatar": "avatars/31.webp"
  },
  "32": {
    "audience": 720000,
    "source": "https://trari.com/en/c/rendog/",
    "url": "https://www.youtube.com/@rendog",
    "avatar": "avatars/32.webp"
  },
  "33": {
    "audience": 2390000,
    "url": "https://www.youtube.com/channel/UCcJgOennb0II4a_qi9OMkRA",
    "source": "https://viewgoblin.com/channels/keralis",
    "avatar": "avatars/33.webp"
  },
  "34": {
    "audience": 1540000,
    "url": "https://www.youtube.com/channel/UCu17Sme-KE87ca9OTzP0p7g",
    "source": "https://vidiq.com/youtube-stats/channel/%40vintagebeef/",
    "avatar": "avatars/34.webp"
  },
  "35": {
    "audience": 825000,
    "source": "https://trari.com/en/c/cubfan/",
    "url": "https://www.youtube.com/@cubfan135",
    "avatar": "avatars/35.webp"
  },
  "36": {
    "audience": 458000,
    "source": "https://trari.com/en/c/falsesymmetry/",
    "url": "https://www.youtube.com/@falsesymmetry",
    "avatar": "avatars/36.webp"
  },
  "37": {
    "audience": 344000,
    "source": "https://trari.com/en/c/zedaph/",
    "url": "https://www.youtube.com/@zedaphplays",
    "avatar": "avatars/37.webp"
  },
  "38": {
    "audience": 978000,
    "source": "https://trari.com/en/c/pixlriffs/",
    "url": "https://www.youtube.com/@pixlriffs",
    "avatar": "avatars/38.webp"
  },
  "39": {
    "audience": 4910000,
    "url": "https://www.youtube.com/@SB737",
    "source": "https://viewgoblin.com/channels/sb737",
    "avatar": "avatars/39.webp"
  }
};
