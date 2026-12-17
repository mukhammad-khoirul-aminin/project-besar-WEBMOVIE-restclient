# 🎬 CineREST – Movie REST Client

## 1. Deskripsi Project

CineREST merupakan aplikasi berbasis website yang digunakan untuk mencari dan menampilkan informasi film maupun serial dengan memanfaatkan OMDb API. Website ini dikembangkan menggunakan HTML, CSS, dan JavaScript.

CineREST menyediakan beberapa fitur utama, yaitu pencarian film berdasarkan judul, filter berdasarkan jenis konten, menampilkan detail film, serta menyimpan film favorit ke dalam Watchlist.

Project ini menerapkan automated testing menggunakan Python dan GitHub Actions untuk memastikan setiap perubahan kode dapat diperiksa secara otomatis ketika terjadi push dan pull request ke branch main. Selain itu, GitHub Secrets digunakan untuk mengelola API Key pada proses pengujian.

## 2. Penjelasan Test Case

Pengujian dilakukan menggunakan Python 3.11 melalui file `tests/test_project.py` dengan lima skenario pengujian sebagai berikut.

### 2.1 File Exist
Pengujian ini bertujuan untuk memastikan seluruh file utama yang dibutuhkan website tersedia pada direktori yang sesuai. File yang diperiksa meliputi index.html, config.js, dan lima file CSS. Apabila salah satu file tidak ditemukan, pengujian akan dinyatakan gagal.
