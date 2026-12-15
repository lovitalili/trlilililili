# Dapur Manis: Website Sederhana untuk Pesan Kue Online

*Catatan perjalanan membuat halaman pemesanan untuk pelanggan dan halaman kelola untuk pemilik usaha*

---

## Latar Belakang

Dapur Manis adalah usaha kue yang dikerjakan dari rumah. Sampai sekarang, kebanyakan pesanan datang lewat chat dan harus dicatat sendiri satu demi satu. Cara ini gampang bikin pesanan terlewat atau salah catat, terutama saat pembeli sedang ramai.

Untuk mengatasinya, saya membuat website kecil. Pembeli bisa memesan sendiri lewat formulir, sementara pemilik cukup membuka satu halaman untuk melihat seluruh pesanan dalam bentuk tabel yang rapi.

## Isi Website

Website ini terdiri dari dua halaman.

**1. Halaman untuk pembeli.** Pembeli mengisi nama, nomor WhatsApp, kue yang diinginkan, jumlahnya, kapan dan jam berapa kue akan diambil, plus catatan tambahan seperti permintaan ucapan di atas kue. Formulir ini langsung memeriksa isiannya. Jika ada kolom yang belum diisi atau nomor HP yang tidak sesuai, pembeli akan segera mendapat peringatan.

**2. Halaman untuk pemilik.** Halaman ini hanya bisa dibuka lewat email dan password, sehingga orang lain tidak bisa masuk sembarangan. Di dalamnya, pemilik bisa melihat semua pesanan dan menandai perkembangannya: *Baru*, *Diproses*, *Selesai*, atau *Batal*.

<img width="638" height="431" alt="Screenshot 2026-12-13 195714" src="https://github.com/user-attachments/assets/40a3ea80-ccaf-436e-a866-cbd404edfc46" />


## Peralatan yang Digunakan

Semua alat di bawah ini gratis dan cukup ramah untuk pemula:

- **HTML**: membentuk kerangka halaman, seperti judul, kolom isian, dan tombol.
- **CSS**: mengatur penampilan, mulai dari warna, ukuran huruf, sampai posisi tulisan. Saya memilih krem dan coklat supaya suasananya hangat, mirip toko kue.
- **JavaScript**: membuat halaman bisa bereaksi, misalnya memeriksa isian formulir dan mengirimkan data.
- **Supabase**: tempat menyimpan data pesanan sekaligus mengurus login. Gampangnya, ini seperti buku catatan besar yang disimpan secara online.
- **XAMPP**: menjalankan website di komputer sendiri (localhost) saat sedang dibuat dan dicoba.

## Alur Penggunaan

1. Pembeli membuka halaman pemesanan dan mengisi formulir.
2. Saat tombol "Kirim Pesanan" ditekan, data pesanan dikirim ke Supabase dan tersimpan di sana.
3. Pemilik masuk ke halaman pemilik memakai email dan password.
4. Pesanan terbaru langsung tampil di tabel, dan statusnya bisa diganti lewat menu pilihan di setiap barisnya.

## Soal Tampilan

Saya menginginkan tampilan yang manis namun tetap enak dibaca. Karena itu seluruh tulisan diletakkan di tengah, formulir dibuat dalam kotak putih di atas latar krem, dan tombol utama diberi warna coklat. Halaman ini juga sudah menyesuaikan diri dengan layar ponsel, sebab sebagian besar pembeli kemungkinan membukanya lewat HP.

## Masalah yang Sempat Muncul

Selama pengerjaan, ada beberapa hambatan. Ini rangkuman dan jalan keluarnya:

| Masalah | Penyelesaian |
|---|---|
| Halaman tampil polos, tanpa warna | File CSS yang terpisah tidak berhasil terbaca, jadi seluruh gaya tampilan dipindahkan ke dalam file HTML. |
| Ada tulisan janggal "Â©" di bagian bawah | Browser belum tahu cara membaca simbol tertentu. Masalah selesai setelah ditambahkan pengaturan karakter UTF-8. |
| Pemilik tidak bisa login | Pesan error dibuat lebih jelas supaya sumber masalahnya terlihat. Setelah itu, password akun diganti langsung lewat dashboard Supabase. |
| Formulir gagal membaca data produk | Tabel produk ternyata belum punya kolom untuk nama kue. Kolom itu ditambahkan dan diisi dengan empat jenis kue. |
| Data ditolak saat dibaca atau ditulis | Supabase memiliki aturan keamanan di setiap tabel. Saya menetapkan bahwa siapa pun boleh mengirim pesanan, tetapi hanya pemilik yang sudah login yang boleh melihat dan mengubahnya. |

## Pelajaran yang Didapat

- **Baca pesan error dengan teliti.** Isinya sering langsung menunjuk sumber masalah. Misalnya, "column does not exist" berarti ada kolom yang belum dibuat.
- **Pastikan file yang diedit adalah file yang dibuka.** Beberapa kali tampilan tidak berubah, padahal yang saya ubah ternyata file lain.
- **Jaga keamanan data.** Nama dan nomor HP pembeli tidak boleh bisa dilihat siapa saja, jadi akses dibatasi hanya untuk pemilik yang sudah login.
- **Kerjakan bertahap.** Urutannya: tampilan, formulir, penyimpanan data, lalu halaman pemilik. Dengan begitu, kalau ada yang salah, sumbernya lebih mudah ditemukan.

## Penutup

Website Dapur Manis memang masih sederhana, tetapi fungsi utamanya sudah berjalan: pembeli bisa memesan, pesanan tersimpan dengan baik, dan pemilik bisa memantau perkembangannya. Ke depan, website ini bisa ditambah foto kue, daftar harga, atau notifikasi WhatsApp otomatis ketika pesanan sudah siap diambil.

Semoga catatan ini berguna bagi siapa pun yang ingin membuat website pemesanan sederhana untuk usahanya.
