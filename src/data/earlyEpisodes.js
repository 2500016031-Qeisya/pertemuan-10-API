const YOUTUBE_THUMB = (id) =>
  id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;

const makeEpisode = (year, number, videoId, customTitle = "") => {
  const ep = String(number).padStart(2, "0");

  const title =
    customTitle ||
    (year === 2017
      ? number === 0
        ? "GOING SEVENTEEN 2017 EP.0 Prologue"
        : `GOING SEVENTEEN 2017 EP.${ep}`
      : `GOING SEVENTEEN SPIN-OFF EP.${ep}`);

  return {
    id: `${year}-${number}`,
    year,
    episode_number: number,
    name: title,
    videoId: videoId || null,
    still_path: null,
    thumbnail: YOUTUBE_THUMB(videoId),
    youtubeUrl: videoId ? `https://www.youtube.com/watch?v=${videoId}` : null,
  };
};

const ids2017 = [
  "u9TJNbLm0ms",
  "JXxsJc_Hbus",
  "IFNqMAhXIJ0",
  "L8yHtSTOkCY",
  "U_MJ7gTaWos",
  "7s6uA6_c6d8",
  "cNF8FhQ_otQ",
  "3ZNrkYQ8QZA",
  "rhBo9siLEyk",
  "zjX_mh0Dg0k",
  "IuV4FPZ-HdI",
  "SspFXH0etCs",
  "7Zno8wyl3J0",
  "2-kNEIJax1Q",
  "syBlo0z4aDI",
  "gHlwOEjinAw",
  "vQkbDpgNZSw",
  "pVLWO_-JiHg",
  "SqOzTEIJVRk",
  "Z0shRFlHZu0",
  "yqN341KM5tg",
  "HEWYjNp6Htk",
  "rRxJ6KrSpuY",
  "tkuSZuuQL9g",
  "ar2ppjX6mA4",
  "hyfyL6dWJto",
  "xjHKyiRm6pQ",
  "SrQsn_XhoVc",
  "Oce9hLTDcL8",
  "4ULdWrZMUqI",
];

const ids2018 = [
  "U9ZUuWmoQlA",
  "jBSApurHpMI",
  "0IfY0N2iIDM",
  "tzO1lD8ok5Q",
  "Mai_jzU02oQ",
  "CPXknFYAsZA",
  "pf7BOt3xPA8",
  "qsDnOL7bNxc",
  "dndfata_l-s",
  "UiA-BnIWd1Y",
  "dlfFmPelYSM",
  "Wv-QQh6lIFU",
  "a6emtk2NG0s",
  "AqwKJ9UdE-o",
  "6N-6qwYI2w8",
  "8c7yX015elI",
  "V_WMrv5fVDo",
  "yX8oV3E5VSU",
  "y3MGi5FRgCY",
  "_7fR4fXp_dM",
  "X-LovuWtEUc",
  "gOoWy6ZUsR4",
  "EicvAHRXvDI",
  null,
];

const titles2018 = {
  11: "GOING SEVENTEEN SPIN-OFF EP.11 세븐틴의 일본 데뷔 비하인드로 캐럿들을 Call Call Call!",
  12: "GOING SEVENTEEN SPIN-OFF EP.12 IDEAL CUT 콘서트를 준비하는 세븐틴의 자세",
  13: "GOING SEVENTEEN SPIN-OFF EP.13 세븐틴과 캐럿의 IDEAL CUT",
  14: "GOING SEVENTEEN SPIN-OFF EP.14 YOU MAKE MY DAY 활동기 #1",
  15: "GOING SEVENTEEN SPIN-OFF EP.15 YOU MAKE MY DAY 활동기 #2",
  16: "GOING SEVENTEEN SPIN-OFF EP.16 세븐틴의 자유시간 #1",
  17: "GOING SEVENTEEN SPIN-OFF EP.17 세븐틴의 자유시간 #2",
  18: "GOING SEVENTEEN SPIN-OFF EP.18 2018 IDEAL CUT TOUR #1",
  19: "GOING SEVENTEEN SPIN-OFF EP.19 2018 IDEAL CUT TOUR #2",
  20: "GOING SEVENTEEN SPIN-OFF EP.20 2018 IDEAL CUT TOUR #3",
  21: "GOING SEVENTEEN SPIN-OFF EP.21 TTT (MT SVT REALITY) #1",
  22: "GOING SEVENTEEN SPIN-OFF EP.22 TTT (MT SVT REALITY) #2",
  23: "GOING SEVENTEEN SPIN-OFF EP.23 TTT (MT SVT REALITY) #3",
  24: "GOING SEVENTEEN SPIN-OFF EP.24 2018 연말 특집",
};

export const EARLY_EPISODES = [
  ...ids2017.map((id, index) =>
    makeEpisode(
      2017,
      index,
      id,
      index === 0
        ? "GOING SEVENTEEN 2017 EP.0 Prologue"
        : `GOING SEVENTEEN 2017 EP.${String(index).padStart(2, "0")}`,
    ),
  ),

  ...Array.from({ length: 24 }, (_, index) => {
    const number = index + 1;

    return makeEpisode(
      2018,
      number,
      ids2018[number - 1],
      titles2018[number] ||
        `GOING SEVENTEEN SPIN-OFF EP.${String(number).padStart(2, "0")}`,
    );
  }),
];

export const SPECIAL_EPISODES = [
  {
    id: "dxs-villains-1",
    year: 2026,
    episode_number: 1,
    name: "DxS SPECIAL | Villains BBOODO #1",
    videoId: "WZHE3-RmN1U",
    air_date: "2026-01-07",
    youtubeUrl: "https://www.youtube.com/watch?v=WZHE3-RmN1U",
  },
  {
    id: "dxs-villains-2",
    year: 2026,
    episode_number: 2,
    name: "DxS SPECIAL | Villains BBOODO #2",
    videoId: "cpalu6tunsE",
    air_date: "2026-01-14",
    youtubeUrl: "https://www.youtube.com/watch?v=cpalu6tunsE",
  },
];
