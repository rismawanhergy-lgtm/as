# GudangKu APK

## Cara membuat APK
1. Buat repository **Private** di github.com.
2. Add file > Upload files: unggah semua file KECUALI folder `.github`, lalu Commit.
3. Add file > Create new file, beri nama `.github/workflows/build-apk.yml`,
   tempel isi file `build-apk.yml`, lalu Commit.
4. Buka tab **Actions**, tunggu "Build APK" bercentang hijau.
5. Klik hasil run tersebut, unduh **GudangKu-APK** di bagian Artifacts.
6. Ekstrak ZIP-nya, pindahkan GudangKu.apk ke HP, lalu pasang
   (izinkan "Instal aplikasi tidak dikenal").

## Update aplikasi
Ganti `index.html` di repository. APK baru dibuat otomatis dan bisa dipasang
menimpa yang lama. Cadangkan data dulu untuk berjaga-jaga.

## Catatan
- Jangan hapus atau ganti `debug.keystore`; kalau berubah, APK baru tidak bisa menimpa yang lama.
- Data dari versi browser tidak ikut pindah: pakai "Cadangkan Data" di browser,
  lalu "Pulihkan dari File" di APK.
- APK ini untuk dipasang sendiri, bukan untuk Play Store.
