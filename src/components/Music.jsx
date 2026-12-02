import { useCallback, useEffect, useRef, useState } from "react";
import { musicTracks } from "../data/siteData.js";
import { useLanguage } from "../context/LanguageContext.jsx";

/* ============================================================
   PENGATURAN (boleh diubah sesuai selera)
   ============================================================ */
const SPIN_SPEED = 200; // derajat per detik (33 rpm = sekitar 200)
const SPIN_UP_TAU = 0.9; // makin besar = piringan makin lambat mulai berputar
const SPIN_DOWN_TAU = 1.7; // makin besar = piringan makin lama berhenti
const ARM_PLAY_ANGLE = 23.7; // jarum menempel di piringan
const ARM_REST_ANGLE = -18.3; // jarum terangkat dan keluar dari piringan
const ARM_MS = 1300; // durasi gerak jarum
const BG_FADE_MS = 1500; // durasi pergantian background
const BG_BLUR_PX = 14; // blur cover album (0 = tajam)
const BG_DARKEN = 0.5; // gelap lapisan di atas cover (0 sampai 1)
const PIVOT = { x: 843, y: 225 }; // titik putar tonearm (koordinat SVG 1000x1000)
const LIKE_KEY = "davina-liked";

/* ============================================================
   Helper & ikon
   ============================================================ */
const fmt = (s) => {
  const v = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`;
};

const readLiked = () => {
  try {
    const v = JSON.parse(localStorage.getItem(LIKE_KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

/* ---------- lirik: baca format LRC (berwaktu) atau teks biasa ---------- */
const TIME_RE = /\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g;
const META_RE = /^\s*\[([a-z]+):([^\]]*)\]\s*$/i;

const parseLrc = (raw) => {
  const rows = String(raw || "").replace(/^\uFEFF/, "").split(/\r?\n/);
  const lines = [];
  let offset = 0;
  for (const row of rows) {
    const meta = row.match(META_RE);
    if (meta) {
      if (meta[1].toLowerCase() === "offset") offset = parseInt(meta[2], 10) || 0;
      continue;
    }
    const stamps = [...row.matchAll(TIME_RE)];
    if (!stamps.length) continue;
    const text = row
      .replace(TIME_RE, "")
      .replace(/<\d+:\d+(?:[.:]\d+)?>/g, "")
      .trim();
    for (const st of stamps) {
      const frac = st[3] ? Number(`0.${st[3]}`) : 0;
      lines.push({ t: Number(st[1]) * 60 + Number(st[2]) + frac - offset / 1000, text });
    }
  }
  lines.sort((a, b) => a.t - b.t);
  if (lines.length >= 2) return { synced: true, lines, text: "" };
  const plain = String(raw || "")
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((r) => !META_RE.test(r))
    .join("\n")
    .replace(TIME_RE, "")
    .trim();
  return { synced: false, lines: [], text: plain };
};

const fetchLyricsText = async (base, signal) => {
  for (const ext of [".lrc", ".txt"]) {
    try {
      const r = await fetch(base + ext, { signal });
      const type = r.headers.get("content-type") || "";
      // saat dev, file yang tidak ada dibalas halaman HTML: anggap tidak ada
      if (r.ok && !type.includes("text/html")) return await r.text();
    } catch (err) {
      if (err && err.name === "AbortError") throw err;
    }
  }
  return "";
};

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-5 w-5 sm:h-[22px] sm:w-[22px]",
};

const HeartIcon = ({ filled }) => (
  <svg {...svgProps} fill={filled ? "currentColor" : "none"}>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
);
const PrevIcon = () => (
  <svg {...svgProps}>
    <path d="M6 5v14M19 5l-9 7 9 7" />
  </svg>
);
const NextIcon = () => (
  <svg {...svgProps}>
    <path d="M18 5v14M5 5l9 7-9 7" />
  </svg>
);
const PlayPauseIcon = ({ playing }) => (
  <svg {...svgProps} className="h-8 w-8 sm:h-9 sm:w-9">
    <circle cx="12" cy="12" r="10.2" />
    {playing ? (
      <path d="M10 8.5v7M14 8.5v7" />
    ) : (
      <path d="M10.4 8.4l5.4 3.6-5.4 3.6z" fill="currentColor" />
    )}
  </svg>
);
const MoreIcon = () => (
  <svg {...svgProps} fill="currentColor" stroke="none">
    <circle cx="5" cy="12" r="1.7" />
    <circle cx="12" cy="12" r="1.7" />
    <circle cx="19" cy="12" r="1.7" />
  </svg>
);

const LyricsIcon = () => (
  <svg {...svgProps}>
    <path d="M4 6h16M4 11h10M4 16h16M4 21h8" />
  </svg>
);

function IconBtn({ label, onClick, children, pressed }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-full transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-11 sm:w-11"
    >
      {children}
    </button>
  );
}

/* ============================================================
   Komponen utama
   ============================================================ */
export default function Music() {
  const { t } = useLanguage();
  const m = t.music;
  const tracks = musicTracks;
  const count = tracks.length;

  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [error, setError] = useState(false);
  const [time, setTime] = useState({ cur: 0, dur: 0 });
  const [liked, setLiked] = useState(readLiked);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [titleText, setTitleText] = useState(m.idleTitle);
  const [titleVisible, setTitleVisible] = useState(true);
  const [lyricsOpen, setLyricsOpen] = useState(false);
  const [lyrics, setLyrics] = useState({ status: "idle", text: "", lines: [], synced: false });
  const [activeLine, setActiveLine] = useState(-1);
  const lyricsRef = useRef(null);
  const linesRef = useRef([]);
  const activeRef = useRef(-1);

  const audioRef = useRef(null);
  const recordRef = useRef(null);
  const progressRef = useRef(null);
  const wrapRef = useRef(null);
  const spin = useRef({ angle: 0, vel: 0 });
  const playingRef = useRef(false);
  const indexRef = useRef(0);
  const reduceRef = useRef(false);
  const loopRef = useRef(0);
  const lastRef = useRef(0);
  const fadeRef = useRef(0);
  const shownTitle = useRef(m.idleTitle);
  const ctrl = useRef({});

  const track = tracks[index] || tracks[0];

  /* ---------- progress bar ---------- */
  const syncProgress = useCallback(() => {
    const a = audioRef.current;
    const bar = progressRef.current;
    if (!a || !bar) return;
    const ratio = a.duration ? Math.min(1, a.currentTime / a.duration) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  }, []);

  /* ---------- lirik: cari baris yang sedang dinyanyikan ---------- */
  const syncLyrics = useCallback(() => {
    const a = audioRef.current;
    const lines = linesRef.current;
    if (!a || !lines.length) return;
    const now = a.currentTime;
    let lo = 0;
    let hi = lines.length - 1;
    let idx = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (lines[mid].t <= now) {
        idx = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    if (idx !== activeRef.current) {
      activeRef.current = idx;
      setActiveLine(idx);
    }
  }, []);

  /* ---------- loop animasi: putaran piringan yang mulus ---------- */
  const tick = useCallback(
    (now) => {
      const dt = Math.min(0.05, (now - lastRef.current) / 1000);
      lastRef.current = now;
      const s = spin.current;
      const target = playingRef.current && !reduceRef.current ? SPIN_SPEED : 0;
      const tau = target > s.vel ? SPIN_UP_TAU : SPIN_DOWN_TAU;
      s.vel += (target - s.vel) * (1 - Math.exp(-dt / tau));
      if (target === 0 && s.vel < 0.1) s.vel = 0;
      s.angle = (s.angle + s.vel * dt) % 360;
      if (recordRef.current) {
        recordRef.current.style.transform = `rotate(${s.angle.toFixed(2)}deg)`;
      }
      syncProgress();
      syncLyrics();
      if (!playingRef.current && s.vel === 0) {
        loopRef.current = 0;
        return;
      }
      loopRef.current = requestAnimationFrame(tick);
    },
    [syncProgress, syncLyrics]
  );

  const kick = useCallback(() => {
    if (loopRef.current) return;
    lastRef.current = performance.now();
    loopRef.current = requestAnimationFrame(tick);
  }, [tick]);

  /* ---------- fade volume (jarum turun = suara masuk pelan) ---------- */
  const fadeVolume = (target, ms, done) => {
    const a = audioRef.current;
    if (!a) return;
    cancelAnimationFrame(fadeRef.current);

    const setVol = (v) => {
      try {
        a.volume = Math.min(1, Math.max(0, v));
      } catch {
        // beberapa browser (mis. iOS) mengabaikan pengaturan volume
      }
    };

    if (document.hidden) {
      setVol(target);
      if (done) done();
      return;
    }

    const from = a.volume;
    const start = performance.now();
    const step = () => {
      const k = Math.min(1, Math.max(0, (performance.now() - start) / ms));
      setVol(from + (target - from) * k);
      if (k < 1) {
        fadeRef.current = requestAnimationFrame(step);
      } else {
        setVol(target);
        if (done) done();
      }
    };
    fadeRef.current = requestAnimationFrame(step);
  };

  /* ---------- kontrol pemutar ---------- */
  const startPlayback = () => {
    const a = audioRef.current;
    if (!a) return;
    setError(false);
    setHasStarted(true);
    setIsPlaying(true);
    playingRef.current = true;
    kick();
    cancelAnimationFrame(fadeRef.current);
    if (a.paused) {
      try {
        a.volume = 0;
      } catch {
        // abaikan
      }
    }
    const p = a.play();
    if (p && p.then) {
      p.then(() => {
        if (playingRef.current) fadeVolume(1, 900);
      }).catch((err) => {
        if (err && err.name === "AbortError") return;
        playingRef.current = false;
        setIsPlaying(false);
        try {
          a.volume = 1;
        } catch {
          // abaikan
        }
        if (err && err.name === "NotSupportedError") setError(true);
      });
    }
  };

  const pausePlayback = () => {
    const a = audioRef.current;
    setIsPlaying(false);
    playingRef.current = false;
    if (!a) return;
    fadeVolume(0, 500, () => a.pause());
  };

  const loadTrack = (i, autoplay) => {
    const a = audioRef.current;
    if (!a || !tracks[i]) return;
    indexRef.current = i;
    setIndex(i);
    setError(false);
    setTime({ cur: 0, dur: 0 });
    cancelAnimationFrame(fadeRef.current);
    a.src = tracks[i].src;
    a.load();
    syncProgress();
    if (autoplay) startPlayback();
    else a.volume = 1;
  };

  const goNext = () => loadTrack((indexRef.current + 1) % count, true);
  const goPrev = () => {
    const a = audioRef.current;
    if (a && a.currentTime > 3) {
      a.currentTime = 0;
      syncProgress();
      return;
    }
    loadTrack((indexRef.current - 1 + count) % count, true);
  };
  const togglePlay = () => (isPlaying ? pausePlayback() : startPlayback());

  const toggleLike = () => {
    const id = track.id;
    setLiked((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(LIKE_KEY, JSON.stringify(next));
      } catch {
        // abaikan
      }
      return next;
    });
  };

  const onSeek = (e) => {
    const a = audioRef.current;
    if (!a || !a.duration) return;
    a.currentTime = (Number(e.target.value) / 1000) * a.duration;
    syncProgress();
    syncLyrics();
  };

  const seekToLine = (t) => {
    const a = audioRef.current;
    if (!a) return;
    a.currentTime = Math.max(0, t);
    syncProgress();
    syncLyrics();
  };

  // handler terbaru untuk listener yang dipasang sekali (ended, media session)
  useEffect(() => {
    ctrl.current = { play: startPlayback, pause: pausePlayback, next: goNext, prev: goPrev };
  });

  /* ---------- setup audio sekali saat mount ---------- */
  useEffect(() => {
    const a = audioRef.current;
    if (!a || !tracks[0]) return undefined;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceRef.current = mq.matches;
    setReduceMotion(mq.matches);

    a.src = tracks[0].src;
    a.preload = "metadata";

    const onTime = () => {
      syncProgress();
      syncLyrics();
      const cur = Math.floor(a.currentTime || 0);
      const dur = Math.floor(a.duration || 0) || 0;
      setTime((p) => (p.cur === cur && p.dur === dur ? p : { cur, dur }));
    };
    const onEnded = () => ctrl.current.next();
    const onError = () => {
      if (!a.getAttribute("src")) return;
      playingRef.current = false;
      setIsPlaying(false);
      setError(true);
    };

    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onTime);
    a.addEventListener("durationchange", onTime);
    a.addEventListener("ended", onEnded);
    a.addEventListener("error", onError);

    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onTime);
      a.removeEventListener("durationchange", onTime);
      a.removeEventListener("ended", onEnded);
      a.removeEventListener("error", onError);
      cancelAnimationFrame(loopRef.current);
      cancelAnimationFrame(fadeRef.current);
      loopRef.current = 0;
      a.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    playingRef.current = isPlaying;
    kick();
  }, [isPlaying, kick]);

  /* ---------- judul berganti dengan fade ---------- */
  useEffect(() => {
    const next = hasStarted && track ? track.title : m.idleTitle;
    if (shownTitle.current === next) {
      setTitleVisible(true);
      return undefined;
    }
    setTitleVisible(false);
    const id = setTimeout(() => {
      shownTitle.current = next;
      setTitleText(next);
      setTitleVisible(true);
    }, 350);
    return () => clearTimeout(id);
  }, [hasStarted, index, m.idleTitle, track]);

  /* ---------- muat lirik dari public/lyrics/<id>.lrc (atau .txt) ---------- */
  useEffect(() => {
    linesRef.current = [];
    activeRef.current = -1;
    setActiveLine(-1);
    if (!lyricsOpen || !track) return undefined;

    const abort = new AbortController();
    setLyrics({ status: "loading", text: "", lines: [], synced: false });
    if (lyricsRef.current) lyricsRef.current.scrollTop = 0;

    fetchLyricsText(track.lyrics, abort.signal)
      .then((raw) => {
        const parsed = parseLrc(raw);
        if (!parsed.synced && !parsed.text) {
          setLyrics({ status: "none", text: "", lines: [], synced: false });
          return;
        }
        linesRef.current = parsed.synced ? parsed.lines : [];
        setLyrics({ status: "ok", ...parsed });
        syncLyrics();
      })
      .catch((err) => {
        if (err && err.name === "AbortError") return;
        setLyrics({ status: "none", text: "", lines: [], synced: false });
      });

    return () => abort.abort();
  }, [lyricsOpen, track, syncLyrics]);

  /* ---------- lirik: gulir otomatis ke baris yang aktif ---------- */
  useEffect(() => {
    const box = lyricsRef.current;
    if (!lyricsOpen || !box || !lyrics.synced) return;
    const behavior = reduceMotion ? "auto" : "smooth";
    if (activeLine < 0) {
      box.scrollTo({ top: 0, behavior });
      return;
    }
    const el = box.querySelector(`[data-i="${activeLine}"]`);
    if (!el) return;
    box.scrollTo({
      top: el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2,
      behavior,
    });
  }, [activeLine, lyricsOpen, lyrics.synced, reduceMotion]);

  /* ---------- tutup playlist: klik di luar / Escape ---------- */
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setMenuOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  /* ---------- kontrol dari layar kunci HP / keyboard media ---------- */
  useEffect(() => {
    if (!("mediaSession" in navigator) || !track) return;
    try {
      navigator.mediaSession.metadata = new window.MediaMetadata({
        title: track.title,
        artist: track.artist,
        artwork: [
          {
            src: new URL(track.cover, window.location.href).href,
            sizes: "600x600",
            type: "image/jpeg",
          },
        ],
      });
      navigator.mediaSession.setActionHandler("play", () => ctrl.current.play());
      navigator.mediaSession.setActionHandler("pause", () => ctrl.current.pause());
      navigator.mediaSession.setActionHandler("previoustrack", () => ctrl.current.prev());
      navigator.mediaSession.setActionHandler("nexttrack", () => ctrl.current.next());
    } catch {
      // browser tidak mendukung
    }
  }, [track]);

  if (!count) return null;

  const isLiked = liked.includes(track.id);
  const armAngle = isPlaying ? ARM_PLAY_ANGLE : ARM_REST_ANGLE;
  const armTransition = reduceMotion
    ? "none"
    : `transform ${ARM_MS}ms cubic-bezier(0.45, 0, 0.2, 1), filter ${ARM_MS}ms ease`;
  const bgTransition = `opacity ${BG_FADE_MS}ms ease-in-out`;

  return (
    <section
      id="music"
      aria-label={m.tag}
      className="relative min-h-screen overflow-hidden bg-[#EFEDE6]"
    >
      <audio ref={audioRef} preload="metadata" />

      {/* Tekstur kertas */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(20,20,19,0.05) 1px, transparent 0)",
          backgroundSize: "16px 16px",
        }}
      />

      {/* Background cover album (crossfade antar lagu) */}
      <div aria-hidden="true" className="absolute inset-0">
        {tracks.map((tr, i) => (
          <div
            key={tr.id}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${tr.cover}')`,
              transform: "scale(1.15)",
              filter: BG_BLUR_PX ? `blur(${BG_BLUR_PX}px)` : "none",
              opacity: isPlaying && i === index ? 1 : 0,
              transition: bgTransition,
            }}
          />
        ))}
        <div
          className="absolute inset-0 bg-black"
          style={{
            opacity: isPlaying ? BG_DARKEN : 0,
            transition: bgTransition,
          }}
        />
      </div>

      <div
        className={`relative z-10 grid min-h-screen grid-cols-1 items-center gap-4 py-24 transition-colors md:grid-cols-[40fr_60fr] md:gap-0 md:py-0 ${
          isPlaying ? "text-stone-50" : "text-ink"
        }`}
        style={{ transitionDuration: "1200ms" }}
      >
        {/* ===================== TURNTABLE ===================== */}
        <div className="relative mx-auto aspect-square w-[min(92vw,520px)] md:-ml-[22vw] md:mr-0 md:w-[min(60vw,900px)]">
          {/* Piringan hitam */}
          <div
            className="absolute rounded-full"
            style={{
              left: "2%",
              top: "7%",
              width: "86%",
              height: "86%",
              boxShadow: "0 35px 70px -25px rgba(0,0,0,0.6)",
            }}
          >
            <div
              ref={recordRef}
              className="absolute inset-0 rounded-full will-change-transform"
              style={{
                background:
                  "radial-gradient(circle, transparent 0 62%, rgba(255,255,255,.07) 62.4%, transparent 63%, transparent 78%, rgba(255,255,255,.06) 78.4%, transparent 79%, transparent 90%, rgba(255,255,255,.06) 90.4%, transparent 91%), repeating-radial-gradient(circle, #0b0b0b 0 3px, #131313 3px 4px), #0b0b0b",
                boxShadow:
                  "inset 0 0 0 5px #050505, inset 0 0 40px rgba(0,0,0,0.85)",
              }}
            >
              {/* Kilau yang ikut berputar supaya putaran terlihat */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0 40deg, rgba(255,255,255,.07) 55deg, transparent 75deg 220deg, rgba(255,255,255,.05) 235deg, transparent 255deg)",
                }}
              />

              {/* Label tengah (cover album) */}
              <div
                className="absolute left-1/2 top-1/2 h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full"
                style={{
                  background:
                    "radial-gradient(rgba(0,0,0,0.06) 1px, transparent 1px) 0 0 / 6px 6px, #f4f2ec",
                  boxShadow: "0 0 0 3px rgba(0,0,0,0.35)",
                }}
              >
                {tracks.map((tr, i) => (
                  <img
                    key={tr.id}
                    src={tr.cover}
                    alt=""
                    draggable="false"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{
                      opacity: hasStarted && i === index ? 1 : 0,
                      transition: "opacity 800ms ease-in-out",
                    }}
                  />
                ))}
                <div className="absolute left-1/2 top-1/2 h-[7%] w-[7%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0b0b0b] ring-2 ring-white/30" />
              </div>
            </div>

            {/* Kilau cahaya diam (tidak ikut berputar) */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background:
                  "linear-gradient(120deg, rgba(255,255,255,.12) 0%, transparent 35%, transparent 65%, rgba(255,255,255,.05) 100%)",
              }}
            />
          </div>

          {/* Tonearm */}
          <svg
            viewBox="0 0 1000 1000"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mt-metal" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#868d95" />
                <stop offset="0.35" stopColor="#f5f7f9" />
                <stop offset="0.65" stopColor="#b7bec6" />
                <stop offset="1" stopColor="#6a7179" />
              </linearGradient>
              <radialGradient id="mt-gold" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#ddd0b4" />
                <stop offset="1" stopColor="#a5957a" />
              </radialGradient>
            </defs>

            {/* Dudukan bulat (diam) */}
            <g transform={`translate(${PIVOT.x} ${PIVOT.y})`}>
              <circle r="66" fill="#101826" />
              <circle r="62" fill="none" stroke="#2c3549" strokeWidth="7" strokeDasharray="5 6" />
              <circle r="46" fill="url(#mt-gold)" />
              <circle r="31" fill="#0f1726" />
              <circle r="20" fill="#1e2a44" />
            </g>

            {/* Lengan (berputar) */}
            <g
              style={{
                transform: `translate(${PIVOT.x}px, ${PIVOT.y}px) rotate(${armAngle}deg)`,
                transition: armTransition,
                filter: isPlaying
                  ? "drop-shadow(0 6px 5px rgba(0,0,0,0.35))"
                  : "drop-shadow(0 22px 12px rgba(0,0,0,0.28))",
              }}
            >
              {/* Pemberat */}
              <rect x="-7" y="-44" width="14" height="46" fill="#9aa2aa" />
              <rect x="-20" y="-138" width="40" height="98" rx="11" fill="url(#mt-metal)" />
              <rect x="-20" y="-110" width="40" height="5" fill="#59606a" opacity="0.55" />
              <rect x="-20" y="-96" width="40" height="5" fill="#59606a" opacity="0.55" />

              {/* Tabung lengan */}
              <path
                d="M0 0 L0 170 C0 250 -34 270 -34 340 L-34 372"
                fill="none"
                stroke="#98a0a8"
                strokeWidth="13"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M0 0 L0 170 C0 250 -34 270 -34 340 L-34 372"
                fill="none"
                stroke="#f0f3f6"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="translate(-2 0)"
                opacity="0.85"
              />

              {/* Headshell + cartridge */}
              <g transform="translate(-34 372)">
                <rect x="-12" y="-6" width="24" height="42" rx="4" fill="url(#mt-metal)" />
                <rect x="-15" y="30" width="30" height="36" rx="5" fill="#aeb5bc" stroke="#6a7179" strokeWidth="1.5" />
                <rect x="-9" y="60" width="18" height="24" rx="3" fill="#1f232a" />
                <line x1="0" y1="84" x2="0" y2="94" stroke="#0c0c0c" strokeWidth="3" strokeLinecap="round" />
              </g>

              {/* Tutup poros */}
              <circle r="16" fill="url(#mt-metal)" stroke="#6a7179" strokeWidth="1.5" />
            </g>
          </svg>
        </div>

        {/* ===================== TEKS & PLAYER ===================== */}
        <div className="px-6 text-center md:px-10 lg:px-16">
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.35em] opacity-70 md:mb-8">
            {m.tag}
          </p>

          {lyricsOpen ? (
            <div className="mx-auto w-[min(86vw,420px)]">
              <p className="mb-3 truncate font-mono text-[11px] uppercase tracking-[0.3em] opacity-70">
                {track.title}
              </p>
              <div
                ref={lyricsRef}
                className="relative max-h-[40vh] overflow-y-auto overscroll-contain px-2 text-base leading-relaxed [scrollbar-width:none] sm:text-lg [&::-webkit-scrollbar]:hidden"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(transparent, #000 12%, #000 88%, transparent)",
                  maskImage:
                    "linear-gradient(transparent, #000 12%, #000 88%, transparent)",
                }}
              >
                {lyrics.status === "ok" && lyrics.synced ? (
                  <div className="py-[16vh]">
                    {lyrics.lines.map((ln, i) => (
                      <p
                        key={i}
                        data-i={i}
                        onClick={() => seekToLine(ln.t)}
                        className={`cursor-pointer py-1 transition-all duration-500 ${
                          i === activeLine
                            ? "scale-105 font-semibold opacity-100"
                            : "opacity-35 hover:opacity-70"
                        }`}
                      >
                        {ln.text || "♪"}
                      </p>
                    ))}
                  </div>
                ) : lyrics.status === "ok" ? (
                  <div className="whitespace-pre-line py-3">{lyrics.text}</div>
                ) : (
                  <span className="font-mono text-xs uppercase tracking-[0.2em] opacity-70">
                    {lyrics.status === "none" ? m.lyricsEmpty : m.lyricsLoading}
                  </span>
                )}
              </div>
            </div>
          ) : (
            <h2
              className="mx-auto max-w-[14ch] break-words uppercase leading-[1.05] tracking-[0.04em] [text-wrap:balance]"
              style={{
                fontFamily: '"Marcellus", "Cormorant Garamond", Georgia, serif',
                fontSize: "clamp(2.4rem, 6.2vw, 6.2rem)",
                opacity: titleVisible ? 1 : 0,
                transform: titleVisible ? "translateY(0)" : "translateY(10px)",
                transition: "opacity 450ms ease, transform 450ms ease",
              }}
            >
              {titleText}
            </h2>
          )}

          {/* Pill player */}
          <div ref={wrapRef} className="relative mt-8 inline-block md:mt-10">
            <div className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-current px-3 py-1.5 sm:gap-4 sm:px-5 sm:py-2">
              <IconBtn
                label={isLiked ? m.unlike : m.like}
                pressed={isLiked}
                onClick={toggleLike}
              >
                <HeartIcon filled={isLiked} />
              </IconBtn>
              <IconBtn label={m.prev} onClick={goPrev}>
                <PrevIcon />
              </IconBtn>
              <IconBtn label={isPlaying ? m.pause : m.play} onClick={togglePlay}>
                <PlayPauseIcon playing={isPlaying} />
              </IconBtn>
              <IconBtn label={m.next} onClick={goNext}>
                <NextIcon />
              </IconBtn>
              <IconBtn
                label={lyricsOpen ? m.hideLyrics : m.lyrics}
                pressed={lyricsOpen}
                onClick={() => setLyricsOpen((v) => !v)}
              >
                <LyricsIcon />
              </IconBtn>
              <IconBtn label={m.playlist} pressed={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
                <MoreIcon />
              </IconBtn>
            </div>

            {/* Playlist */}
            <div
              role="dialog"
              aria-label={m.playlist}
              aria-hidden={!menuOpen}
              className="fixed left-1/2 top-1/2 z-50 max-h-[65vh] w-[min(88vw,360px)] overflow-y-auto overscroll-contain rounded-2xl border border-stone-300/60 bg-white/95 p-2 text-left text-stone-900 shadow-2xl backdrop-blur-md"
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: `translate(-50%, ${menuOpen ? "-50%" : "-46%"})`,
                visibility: menuOpen ? "visible" : "hidden",
                pointerEvents: menuOpen ? "auto" : "none",
                transition: `opacity 300ms ease, transform 300ms ease, visibility 0s linear ${
                  menuOpen ? "0s" : "300ms"
                }`,
              }}
            >
              <p className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-stone-500">
                {m.playlistTitle}
              </p>
              {tracks.map((tr, i) => {
                const active = i === index && hasStarted;
                return (
                  <button
                    key={tr.id}
                    type="button"
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => {
                      loadTrack(i, true);
                      setMenuOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-stone-900/5 ${
                      active ? "bg-stone-900/5" : ""
                    }`}
                  >
                    <img
                      src={tr.cover}
                      alt=""
                      className="h-10 w-10 flex-shrink-0 rounded-md object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{tr.title}</span>
                      <span className="block truncate font-mono text-[11px] text-stone-500">
                        {tr.artist}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] text-stone-400">
                      {active && isPlaying ? "●" : String(i + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Progress + info */}
          <div className="mx-auto mt-7 w-[min(80vw,340px)]">
            <div className="relative flex h-5 items-center">
              <div className="h-[2px] w-full rounded-full bg-current opacity-25" />
              <div className="pointer-events-none absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full">
                <div
                  ref={progressRef}
                  className="h-full w-full origin-left bg-current"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                defaultValue="0"
                onChange={onSeek}
                aria-label={m.seek}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </div>
            <div className="mt-1 flex items-center justify-between font-mono text-[11px] tabular-nums opacity-70">
              <span>{fmt(time.cur)}</span>
              <span>{fmt(time.dur)}</span>
            </div>
          </div>

          <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] opacity-70">
            {error
              ? m.error
              : hasStarted
              ? `${track.artist} / ${String(index + 1).padStart(2, "0")}-${String(count).padStart(2, "0")}`
              : m.hint}
          </p>
        </div>
      </div>
    </section>
  );
}
