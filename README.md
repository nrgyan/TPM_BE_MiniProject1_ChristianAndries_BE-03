# Kebun Kecilku

Mini Project 1 Back End BNCC TPM 38

Nama: Christian Andries
Kelas: BE-3

## Tema

Saya membuat web sederhana untuk mencatat koleksi tanaman yang saya rawat. Idenya muncul karena saya ingin lingkungan di sekitar saya menjadi lebih hijau, walaupun saya tinggal di apartemen yang tidak memiliki halaman untuk berkebun. Oleh karena itu saya mencoba menanam beberapa tanaman di dalam pot yang dapat diletakkan di dalam unit atau di balkon, karena menurut saya hal ini merupakan cara yang paling mudah untuk mulai menghijaukan tempat tinggal walaupun lahannya terbatas. Supaya tanaman tersebut tidak terlupakan, di web ini saya dapat mencatat nama tanaman, jenis tanaman, serta jumlah pot yang saya miliki.

## Fitur

Di web ini kita dapat menambah, mengedit, dan menghapus data tanaman yang sudah dicatat sebelumnya. Setiap input di form juga sudah diberi pengecekan sederhana, sehingga apabila masih ada input yang kosong maka akan muncul pesan error di bawah form. Data tanaman ditampilkan dalam bentuk teks biasa dan hanya disimpan di dalam array, sehingga data akan kembali seperti semula kalau halaman di-refresh.

Selain itu saya juga mencoba membuat simulasi loading dengan memakai Promise, setTimeout, dan async/await. Pada saat halaman pertama kali dibuka akan ada loading sekitar 1 detik sebelum data awal muncul, dan pada saat menyimpan data juga ada jeda sekitar setengah detik. Kalau jumlah pot yang diisi lebih dari 20, data tersebut akan gagal disimpan dan pesan errornya ditangkap dengan try...catch lalu ditampilkan di halaman.

## Isi Folder

- `index.html` halaman utama
- `css/style.css` tampilan
- `src/data/state.js` menyimpan dan mengolah data tanaman
- `src/utils/helpers.js` pengecekan input form
- `src/utils/asyncSim.js` simulasi loading dan simpan data
- `src/ui/render.js` menampilkan data ke halaman
- `src/app.js` file utama

## Cara Menjalankan

Karena project ini memakai import dan export, file `index.html` tidak dapat dibuka langsung dengan double click dan harus dijalankan lewat local server. Cara yang saya pakai adalah membuka folder project di VS Code, lalu klik kanan file `index.html` dan memilih Open with Live Server, tetapi extension Live Server tersebut perlu di-install terlebih dahulu.
