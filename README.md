# Davina Anastasya | Creative Portfolio

Website portofolio dengan React, Vite, dan Tailwind CSS.

## Menjalankan
```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil build ada di folder dist
npm run preview
```
Butuh Node.js 18 atau lebih baru.

## Mengganti foto
Timpa file di `public/images/` dengan foto kamu (nama file sama). Daftar ukuran ada di `public/images/README.txt`.

## Mengubah teks
Semua teks, nama, dan path gambar ada di `src/data/siteData.js`.

## Struktur
```
davina-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/images/        <- foto kamu
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/siteData.js
    ├── hooks/usePaperClick.js
    └── components/
        Navbar, Hero, About, Gallery, Street,
        Exhibitions, ContactDialog, Footer
```
