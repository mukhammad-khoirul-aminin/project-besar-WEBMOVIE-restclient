# 🎬 CineREST – Movie REST Client

## 1. Deskripsi Project

CineREST merupakan aplikasi berbasis website yang digunakan untuk mencari dan menampilkan informasi film maupun serial dengan memanfaatkan OMDb API. Website ini dikembangkan menggunakan HTML, CSS, dan JavaScript.

CineREST menyediakan beberapa fitur utama, yaitu pencarian film berdasarkan judul, filter berdasarkan jenis konten, menampilkan detail film, serta menyimpan film favorit ke dalam Watchlist.

Project ini menerapkan automated testing menggunakan Python dan GitHub Actions untuk memastikan setiap perubahan kode dapat diperiksa secara otomatis ketika terjadi push dan pull request ke branch main. Selain itu, GitHub Secrets digunakan untuk mengelola API Key pada proses pengujian.

## 2. Penjelasan Test Case

Pengujian dilakukan menggunakan Python 3.11 melalui file `tests/test_project.py` dengan lima skenario pengujian sebagai berikut.

### 2.1 File Exist
Pengujian ini bertujuan untuk memastikan seluruh file utama yang dibutuhkan website tersedia pada direktori yang sesuai. File yang diperiksa meliputi index.html, config.js, dan lima file CSS. Apabila salah satu file tidak ditemukan, pengujian akan dinyatakan gagal.

### 2.2 Valid Syntax
Pengujian ini bertujuan untuk memastikan struktur dasar HTML dan JavaScript telah sesuai. Pemeriksaan dilakukan dengan memastikan file tidak kosong, terdapat tag pembuka dan penutup HTML, serta jumlah kurung kurawal pada config.js seimbang.

### 2.3 API Key Tidak Boleh Kosong
Pengujian ini bertujuan untuk memastikan API Key tersedia dan tidak bernilai kosong. Sistem mengambil API Key melalui environment variable atau konfigurasi lokal. Pengujian ini memastikan ketersediaan nilai API Key, tetapi belum memeriksa keabsahannya.

### 2.4 Valid JSON Response
Pengujian ini bertujuan untuk memastikan respons yang diterima dari API memiliki format JSON yang valid dan dapat diproses menggunakan fungsi json.loads(). Pengujian dinyatakan gagal apabila respons tidak dapat dibaca sebagai JSON atau bernilai null.

### 2.5 Validasi Data Film (OMDb API Response Content)
Pengujian ini bertujuan untuk memastikan data film yang dikembalikan oleh OMDb API memiliki atribut informasi yang sesuai dengan kebutuhan aplikasi. Pemeriksaan dilakukan dengan memastikan status respons bernilai berhasil serta properti penting film (seperti judul, tahun rilis, atau daftar pencarian) tersedia. Pengujian dinyatakan gagal apabila data yang diperlukan tidak ditemukan dalam respons API.

## 3. Struktur Direktori Project

Berikut gambaran struktur direktori utama pada project CineREST:

```text
CineREST/
├── .github/
│   └── workflows/        # Konfigurasi automated testing (GitHub Actions)
├── css/                  # Lima file stylesheet CSS
├── tests/
│   └── test_project.py   # Script pengujian otomatis (Python 3.11)
├── config.js             # Konfigurasi lokal & pengelolaan API Key
├── index.html            # Halaman utama aplikasi
└── README.md             # Dokumentasi project
