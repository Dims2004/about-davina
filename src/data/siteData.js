// ============================================================
//  SEMUA KONTEN & GAMBAR DIATUR DI SINI
//  - Gambar: ganti file di /public/images (nama file sama)
//  - Teks: edit di bagian `content.en` dan `content.id`
//  - Musik: edit daftar lagu di `musicTracks` (lihat bagian MUSIK)
//  Urutan item (karya, foto street, venue) HARUS sama di kedua bahasa
//  dan sama dengan urutan gambarnya di bagian atas file ini.
// ============================================================

export const profile = {
  firstName: "Davina",
  lastName: "Anastasya",
  fullName: "Davina Anastasya",
  year: "2026",
};

// Menambahkan base path otomatis (penting untuk GitHub Pages).
// Tulis path TANPA tanda "/" di depan, contoh: img("images/foto.jpg")
const img = (path) => `${import.meta.env.BASE_URL}${path}`;

export const images = {
  hero: img("images/hero-bg.jpg"),
  portrait: img("images/davina1.jpeg"),
  about: img("images/about-bg.jpg"),
  aboutPhoto: img("images/davina2.jpeg"),
  gallery: img("images/gallery-bg.jpg"),
  street: img("images/street-bg.jpg"),
  exhibitions: img("images/exhibitions-bg.jpg"),
};

// Foto karya di eskalator (tambah path baru untuk menambah foto,
// lalu tambah teksnya di gallery.items pada kedua bahasa)
export const galleryImages = [
  img("images/davina3.jpeg"),
  img("images/davina4.jpeg"),
  img("images/davina5.jpeg"),
  img("images/davina6.jpeg"),
  img("images/davina7.jpeg"),
  img("images/davina8.jpeg"),
];

export const streetShotsMeta = [
  { image: img("images/street-1.jpg"), heightClass: "h-64 sm:h-80" },
  { image: img("images/street-2.jpg"), heightClass: "h-56 sm:h-72" },
];

export const venueMeta = [
  { image: img("images/venue-1.jpg"), statusClass: "text-emerald-700" },
  { image: img("images/venue-2.jpg"), statusClass: "text-amber-700" },
  { image: img("images/venue-3.jpg"), statusClass: "text-stone-700" },
];

// ============================================================
//  MUSIK
//  Setiap lagu butuh 2 file, nama file ditulis APA ADANYA
//  (huruf besar/kecil harus sama persis, penting untuk GitHub Pages):
//    public/music/<file mp3>
//    public/music/covers/<file cover>
//  Lirik (opsional): public/lyrics/<id>.txt
//  Urutan di bawah = urutan di playlist.
// ============================================================
const song = (id, title, artist, audioFile, coverFile) => ({
  id,
  title,
  artist,
  src: img(`music/${encodeURIComponent(audioFile)}`),
  cover: img(`music/covers/${encodeURIComponent(coverFile)}`),
  lyrics: img(`lyrics/${id}`),
});

export const musicTracks = [
  song(
    "around-the-world-in-a-day",
    "Around the World in a Day",
    "RM ft. Moses Sumney",
    "RM 'Around the world in a day (feat. Moses Sumney)' Official MV.mp3",
    "Around the world in a dayrm.jpg"
  ),
  song(
    "heaven",
    "Heaven",
    "Bryan Adams",
    "Bryan Adams - Heaven.mp3",
    "Heaven - bryan adams.jpg"
  ),
  song(
    "good-goodbye",
    "Good Goodbye",
    "HWASA",
    "화사 (HWASA) - 'Good Goodbye' MV.mp3",
    "Good goodbye - hwasa.jpg"
  ),
  song(
    "stress-relief",
    "Stress Relief",
    "late night drive home",
    "late night drive home - Stress Relief (Official Lyric Video).mp3",
    "Stress relief - late night drive.jpg"
  ),
  song(
    "nicole-kidman",
    "Nicole Kidman",
    "ADÉLA",
    "ADÉLA - Nicole Kidman (Official Music Video).mp3",
    "Nicole kidman - adela.jpg"
  ),
  song(
    "mr-loverman",
    "Mr. Loverman",
    "Ricky Montgomery",
    "Ricky Montgomery - Mr Loverman (Official Lyric Video).mp3",
    "Mr loverman - ricky.jpg"
  ),
  song(
    "500-miles",
    "500 Miles",
    "Peter, Paul and Mary",
    "500 Miles (2004 Remaster).mp3",
    "500 miles - peter paul mary.jpg"
  ),
  song(
    "r-u-mine",
    "R U Mine?",
    "Arctic Monkeys",
    "Arctic Monkeys - R U Mine (Official Video).mp3",
    "R U mine - artic monkey.jpg"
  ),
  song(
    "whyd-you-only-call-me",
    "Why'd You Only Call Me When You're High?",
    "Arctic Monkeys",
    "Why'd You Only Call Me When You're High - Arctic Monkeys (Lyrics).mp3",
    "Why's you only call me when you're high - artic monkey.jpg"
  ),
  song(
    "reflections",
    "Reflections",
    "The Neighbourhood",
    "The Neighbourhood - Reflections (Official Audio).mp3",
    "Reflections - the neighbourhood.jpg"
  ),
  song(
    "505",
    "505",
    "Arctic Monkeys",
    "Arctic Monkeys - 505.mp3",
    "505 - artic monkey.jpg"
  ),
  song(
    "send-my-love",
    "Send My Love (To Your New Lover)",
    "Adele",
    "Adele - Send My Love (To Your New Lover).mp3",
    "Send my love -adele.jpg"
  ),
  song(
    "clocks",
    "Clocks",
    "Coldplay",
    "Coldplay - Clocks (Official Video).mp3",
    "Clocks - coldplay.jpg"
  ),
  song(
    "sienna",
    "Sienna",
    "The Marías",
    "The Marías - Sienna (Visualizer).mp3",
    "Sienna - the marias.jpg"
  ),
    song(
    "cherish",
    "Cherish (My Love)",
    "ILLIT",
    "Cherish My Love.mp3",
    "Cherish My Love.jpg"
  ),
  song(
    "joyride",
    "JoyRide",
    "CORTIS",
    "CORTIS JoyRide Easy Lyrics.mp3",
    "JoyRide.jpg"
  ),
  song(
    "tnt",
    "TNT",
    "CORTIS",
    "CORTIS TNT Easy Lyrics.mp3",
    "TNT.jpg"
  ),
  song(
    "sawadika",
    "SaWaDiKa",
    "LISA",
    "LISA SaWaDiKa Lyrics.mp3",
    "SaWaDiKa.jpg"
  ),
  song(
    "lucky girl syndrome",
    "Lucky Girl Syndrome",
    "ILLIT",
    "Lucky Girl Syndrome.mp3",
    "Lucky Girl Syndrome.jpg"
  ),
  song(
    "not cute anymore",
    "NOT CUTE ANYMORE",
    "ILLIT",
    "NOT CUTE ANYMORE.mp3",
    "NOT CUTE ANYMORE.jpg"
  ),
  song(
    "lampu merah",
    "Lampu Merah",
    "The Lantis",
    "The Lantis - Lampu Merah.mp3",
    "Lampu Merah.jpg"
  ),
];

export const content = {
  // ---------------------------------------------------------- ENGLISH
  en: {
    meta: {
      title: `${profile.fullName} | Visual Artist & Mixed Media Illustrator`,
      description: `Creative portfolio of ${profile.fullName}, illustrator and mixed media artist.`,
    },
    nav: {
      dossier: "Dossier",
      journal: "Journal",
      clothesline: "Clothesline",
      street: "Street",
      archive: "Archive",
      music: "Music",
      enquire: "Enquire",
      language: "Language",
    },
    hero: {
      intro:
        "I'm an Illustrator and mixed media artist, but I refer to myself mostly as the former because every single one of my pieces starts as an illustration.",
      archiveLabel: "ARCHIVE",
      volume: "PORTFOLIO // VOL. 01",
      readJournal: "Read Journal",
      viewWorks: "View Clothespin Works",
      location: "LOCATION: INDONESIA & GLOBAL STUDIOS",
      verified: "VERIFIED ARTIST DOSSIER",
      portraitAlt: `Portrait of ${profile.fullName}`,
      portraitCaption: `${profile.firstName}, studio '17`,
    },
    about: {
      title: "ABOUT ME",
      photoAlt: "Journal photo of Davina in a field of flowers",
      photoCaption: "Plate 02: Wildflower Meadow, 2026",
      paragraphs: [
        "I've always loved the creative space and have tried to immerse myself in various forms of art, but in 2018, I found my true love. There's something about a simple pencil that jumpstarts my brain right away.",
        "My artworks have been featured in numerous exhibits, but my dream is to one day fill an entire show with just my own creations.",
      ],
      entry: "Journal Entry #04",
      viewGallery: "View Gallery",
    },
    gallery: {
      selection: "EXHIBITION SELECTION // SERIES",
      suspended: "SUSPENDED PRINTS ARCHIVE",
      sampleWord: "SAMPLE",
      worksWord: "WORKS",
      items: [
        {
          title: "01. PLEAT & FOLD",
          tag: "B&W 2024",
          desc: "Sculptural paper costume studies for modern ballet.",
          alt: "Pleated avant-garde paper fashion piece",
        },
        {
          title: "02. GRID COUTURE",
          tag: "MIXED",
          desc: "Wearable wire armature and natural hand-dyed wool.",
          alt: "Geometric cage headpiece photography",
        },
        {
          title: "03. BOTANIC FORM",
          tag: "LEATHER & PIGMENT",
          desc: "Organic architecture mirrored in functional sculptural leather.",
          alt: "Emerald leather luxury sculpture",
        },
        {
          title: "04. WORK TITLE",
          tag: "MEDIA 2026",
          desc: "Short description of the fourth work.",
          alt: "Fourth artwork",
        },
        {
          title: "05. WORK TITLE",
          tag: "MEDIA 2026",
          desc: "Short description of the fifth work.",
          alt: "Fifth artwork",
        },
        {
          title: "06. WORK TITLE",
          tag: "MEDIA 2026",
          desc: "Short description of the sixth work.",
          alt: "Sixth artwork",
        },
      ],
    },
    street: {
      sampleWorks: "SAMPLE WORKS",
      titleLines: ["ON THE", "STREET"],
      description:
        "Old magazines, posters, and their transformation into street art. Capturing ephemeral metropolitan rhythms through paste-ups and screenprinted wheatpastes.",
      badge: "Curated Street Edition / 35mm Analog",
      shots: [
        {
          alt: "Street style crew next to white car",
          left: "LOCATION: DOWNTOWN CORRIDOR",
          right: "SHOT 04-A",
        },
        {
          alt: "Man in sunglasses street perspective",
          left: "SERIES: METRO CHRONICLES",
          right: "SHOT 04-B",
        },
      ],
    },
    exhibitions: {
      heading: "find my work",
      subheading: "Permanent Collections & Gallery Residencies",
      hardware: "HARDWARE TYPE: AX-15",
      dispatch: "DISPATCH DISK",
      quote:
        "Art is not an object, it is an environment. To step inside a room is to enter an author's mind.",
      typedBy: `Typed by ${profile.firstName} on Brother AX-15`,
      registry: "● ONLINE REGISTRY",
      registryText: ": EXHIBITS ACTIVE WORLDWIDE",
      venueText:
        "Look inside. You might find that the world there is so much more vivid.",
      venueAltPrefix: "Gallery",
      venues: [
        { name: "Salford & Co.", city: "LONDON, UK", status: "CURRENT" },
        { name: "Liceria & Co.", city: "BERLIN, DE", status: "UPCOMING" },
        { name: "Borcelle", city: "NEW YORK, NY", status: "PERMANENT" },
      ],
    },
    music: {
      tag: "SIDE A // MUSIC",
      idleTitle: "ARE YOU READY?",
      hint: "Press play and drop the needle",
      error: "Audio file not found",
      play: "Play",
      pause: "Pause",
      next: "Next track",
      prev: "Previous track",
      like: "Like",
      unlike: "Unlike",
      playlist: "Playlist",
      playlistTitle: "PLAYLIST",
      seek: "Seek",
      lyrics: "Lyrics",
      hideLyrics: "Hide lyrics",
      lyricsLoading: "Loading lyrics...",
      lyricsEmpty: "Lyrics not available yet",
    },
    contact: {
      header: "Studio Dispatch",
      close: "✕ ESC",
      name: "Your Name / Agency",
      namePlaceholder: "Curator Jane Doe",
      email: "Email Address",
      emailPlaceholder: "curator@gallery.org",
      type: "Inquiry Type",
      types: [
        "Gallery Commission",
        "Print Acquisition",
        "Editorial Illustration",
        "Other Collaboration",
      ],
      message: "Message",
      messagePlaceholder: "Tell me about your show or editorial concept...",
      cancel: "Cancel",
      send: "Send Transmission",
    },
    footer: {
      role: "VISUAL ARTIST",
      dossier: "Dossier",
      journal: "Journal",
      works: "Clothespin Works",
      exhibitions: "Exhibitions",
      rights: `© ${profile.year} ALL MIXED MEDIA RIGHTS RESERVED.`,
    },
  },

  // ------------------------------------------------------- INDONESIA
  id: {
    meta: {
      title: `${profile.fullName} | Seniman Visual & Ilustrator Mixed Media`,
      description: `Portofolio kreatif ${profile.fullName}, ilustrator dan seniman mixed media.`,
    },
    nav: {
      dossier: "Dosir",
      journal: "Jurnal",
      clothesline: "Jemuran",
      street: "Jalanan",
      archive: "Arsip",
      music: "Musik",
      enquire: "Hubungi",
      language: "Bahasa",
    },
    hero: {
      intro:
        "Saya seorang ilustrator dan seniman mixed media, tetapi saya lebih sering menyebut diri sebagai ilustrator karena setiap karya saya selalu berawal dari sebuah ilustrasi.",
      archiveLabel: "ARSIP",
      volume: "PORTOFOLIO // VOL. 01",
      readJournal: "Baca Jurnal",
      viewWorks: "Lihat Karya Jemuran",
      location: "LOKASI: INDONESIA & STUDIO GLOBAL",
      verified: "DOSIR SENIMAN TERVERIFIKASI",
      portraitAlt: `Potret ${profile.fullName}`,
      portraitCaption: `${profile.firstName}, studio '24`,
    },
    about: {
      title: "TENTANG SAYA",
      photoAlt: "Foto jurnal Davina di ladang bunga",
      photoCaption: "Plat 02: Padang Bunga Liar, 2018",
      paragraphs: [
        "Saya selalu menyukai dunia kreatif dan sudah mencoba berbagai bentuk seni, tetapi pada 2018 saya menemukan cinta sejati saya. Ada sesuatu pada sebatang pensil sederhana yang langsung menyalakan otak saya.",
        "Karya-karya saya sudah tampil di banyak pameran, tetapi impian saya adalah suatu hari memenuhi satu pameran penuh dengan karya saya sendiri.",
      ],
      entry: "Catatan Jurnal #04",
      viewGallery: "Lihat Galeri",
    },
    gallery: {
      selection: "PILIHAN PAMERAN // SERI",
      suspended: "ARSIP CETAKAN GANTUNG",
      sampleWord: "CONTOH",
      worksWord: "KARYA",
      items: [
        {
          title: "01. PLEAT & FOLD",
          tag: "B&W 2024",
          desc: "Studi kostum kertas berbentuk patung untuk balet modern.",
          alt: "Busana kertas avant-garde dengan lipatan plisé",
        },
        {
          title: "02. GRID COUTURE",
          tag: "CAMPURAN",
          desc: "Rangka kawat yang bisa dikenakan dan wol alami hasil pewarnaan tangan.",
          alt: "Foto hiasan kepala sangkar geometris",
        },
        {
          title: "03. BOTANIC FORM",
          tag: "KULIT & PIGMEN",
          desc: "Arsitektur organik yang tercermin pada kulit berbentuk patung yang fungsional.",
          alt: "Patung kulit mewah warna zamrud",
        },
        {
          title: "04. JUDUL KARYA",
          tag: "MEDIA 2024",
          desc: "Deskripsi singkat karya keempat.",
          alt: "Karya keempat",
        },
        {
          title: "05. JUDUL KARYA",
          tag: "MEDIA 2024",
          desc: "Deskripsi singkat karya kelima.",
          alt: "Karya kelima",
        },
        {
          title: "06. JUDUL KARYA",
          tag: "MEDIA 2024",
          desc: "Deskripsi singkat karya keenam.",
          alt: "Karya keenam",
        },
      ],
    },
    street: {
      sampleWorks: "CONTOH KARYA",
      titleLines: ["DI", "JALANAN"],
      description:
        "Majalah dan poster bekas diubah menjadi seni jalanan. Menangkap ritme kota yang cepat berlalu lewat paste-up dan wheatpaste hasil cetak sablon.",
      badge: "Edisi Street Pilihan / Analog 35mm",
      shots: [
        {
          alt: "Kelompok bergaya jalanan di samping mobil putih",
          left: "LOKASI: KORIDOR DOWNTOWN",
          right: "FOTO 04-A",
        },
        {
          alt: "Pria berkacamata hitam dalam perspektif jalanan",
          left: "SERI: METRO CHRONICLES",
          right: "FOTO 04-B",
        },
      ],
    },
    exhibitions: {
      heading: "temukan karyaku",
      subheading: "Koleksi Tetap & Residensi Galeri",
      hardware: "TIPE PERANGKAT: AX-15",
      dispatch: "DISK KIRIMAN",
      quote:
        "Seni bukan sebuah objek, melainkan sebuah lingkungan. Melangkah masuk ke sebuah ruangan berarti memasuki pikiran sang seniman.",
      typedBy: `Diketik oleh ${profile.firstName} di Brother AX-15`,
      registry: "● REGISTRI ONLINE",
      registryText: ": PAMERAN AKTIF DI SELURUH DUNIA",
      venueText:
        "Lihat ke dalam. Kamu mungkin akan menemukan dunia di sana jauh lebih hidup.",
      venueAltPrefix: "Galeri",
      venues: [
        { name: "Salford & Co.", city: "LONDON, UK", status: "SEDANG BERJALAN" },
        { name: "Liceria & Co.", city: "BERLIN, DE", status: "AKAN DATANG" },
        { name: "Borcelle", city: "NEW YORK, NY", status: "PERMANEN" },
      ],
    },
    music: {
      tag: "SISI A // MUSIK",
      idleTitle: "SUDAH SIAP?",
      hint: "Tekan play dan jatuhkan jarumnya",
      error: "File audio tidak ditemukan",
      play: "Putar",
      pause: "Jeda",
      next: "Lagu berikutnya",
      prev: "Lagu sebelumnya",
      like: "Suka",
      unlike: "Batal suka",
      playlist: "Daftar lagu",
      playlistTitle: "DAFTAR LAGU",
      seek: "Geser posisi lagu",
      lyrics: "Lirik",
      hideLyrics: "Sembunyikan lirik",
      lyricsLoading: "Memuat lirik...",
      lyricsEmpty: "Lirik belum tersedia",
    },
    contact: {
      header: "Kiriman Studio",
      close: "✕ ESC",
      name: "Nama / Agensi Kamu",
      namePlaceholder: "Kurator Jane Doe",
      email: "Alamat Email",
      emailPlaceholder: "kurator@galeri.org",
      type: "Jenis Permintaan",
      types: [
        "Komisi Galeri",
        "Pembelian Cetakan",
        "Ilustrasi Editorial",
        "Kolaborasi Lainnya",
      ],
      message: "Pesan",
      messagePlaceholder: "Ceritakan tentang pameran atau konsep editorial kamu...",
      cancel: "Batal",
      send: "Kirim Pesan",
    },
    footer: {
      role: "SENIMAN VISUAL",
      dossier: "Dosir",
      journal: "Jurnal",
      works: "Karya Jemuran",
      exhibitions: "Pameran",
      rights: `© ${profile.year} SEMUA HAK CIPTA MIXED MEDIA DILINDUNGI.`,
    },
  },
};
