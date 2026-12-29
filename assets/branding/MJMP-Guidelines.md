# Mikhail Jonathan (MJMP) — Logo Guidelines

Panduan singkat pemakaian logo **Signal Peak M** agar tetap konsisten di portofolio, CV, GitHub, LinkedIn, maupun media cetak.

## 1. Logo & Makna
- **Ide:** Dua pilar `45°` membentuk huruf **M** yang mengapit satu **diamond sinyal** rata garis atas — merangkum *turning data into clearer decisions* dalam siluet geometris yang tajam di semua ukuran.
- **Varian utama:**
  - Simbol berwarna (light bg): `assets/branding/logos/signal-peak-m-color.svg`
  - Simbol berwarna (dark bg, ditipiskan ~4,8% untuk kompensasi optis): `assets/branding/logos/signal-peak-m-dark.svg`
  - Simbol kecil khusus favicon/ikon (`16–32px`, celah diperlebar): `assets/branding/logos/signal-peak-m-small.svg` & `signal-peak-m-favicon-tile.svg`
  - Lockup horizontal & stacked: `signal-peak-m-horizontal.svg`, `signal-peak-m-horizontal-dark.svg`, `signal-peak-m-stacked.svg`
  - Satu warna (hitam, putih, mono `#16425b`, mono `#2f6690`) + PNG 512px: folder `assets/branding/variants/`
  - Web/PWA icon set (root `favicon.ico`, plus `favicon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `maskable-512.png`, `site.webmanifest`): folder `assets/branding/web-icons/`
- *File lama:* `assets/archive/MJMP.png` tetap disimpan sebagai arsip cadangan.

## 2. Clear Space (Ruang Kosong)
Sisakan ruang kosong minimal **1 × lebar diamond sinyal** (sekitar `1/4` lebar simbol) di keempat sisi logo agar tidak bertumpuk dengan teks atau tepi elemen lain. Jarak ini ikut membesar/mengecil secara proporsional bersama ukuran logo.

## 3. Ukuran Minimum
| Versi | Layar (Screen) | Cetak (Print) |
|---|---|---|
| Lockup Horizontal | `120 px` lebar | `28 mm` lebar |
| Simbol standar | `24 px` | `8 mm` |
| Favicon / Ikon kecil | `16 px` (gunakan `favicon-tile.svg` / `favicon.ico`) | — |

## 4. Palet Warna Resmi
| Nama | HEX | RGB | CMYK (approx.) | Kegunaan |
|---|---|---|---|---|
| Deep Ocean | `#16425b` | `22, 66, 91` | `76, 27, 0, 64` | Pilar `M` (light bg), tile favicon/app-icon, teks brand |
| Primary Blue | `#2f6690` | `47, 102, 144` | `67, 29, 0, 44` | Versi mono sekunder & aksen UI portofolio |
| Ocean Light | `#3a7ca5` | `58, 124, 165` | `65, 25, 0, 35` | Diamond sinyal (light bg, kontras `4.56:1` di putih) |
| Sky Soft | `#81c3d7` | `129, 195, 215` | `40, 9, 0, 16` | Diamond sinyal (dark bg & di atas tile `#16425b`) |
| Crisp Light | `#F1F5F9` | `241, 245, 249` | `3, 2, 0, 2` | Pilar `M` (dark bg) |

**Pasangan latar yang disetujui:**
- Light bg (`#FFFFFF` / `#F8FAFC`): `signal-peak-m-color.svg` (atau versi mono `#16425b` / hitam).
- Dark bg (`#0B1720` / `#0F172A` / `#1E293B`): `signal-peak-m-dark.svg` (atau versi putih).
- Foto / latar ramai: gunakan tile solid `#16425b` (`signal-peak-m-favicon-tile.svg` / `app-icon.svg`).

## 5. Tipografi Lockup
- **Font:** `Inter` (Bold `700` untuk `Mikhail Jonathan.`, SemiBold `600` untuk tagline `DATA & BI ANALYTICS`).
- **Fallback:** `system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif`.
- **Lisensi:** `Inter` menggunakan SIL Open Font License (gratis untuk penggunaan personal dan komersial).
- **Catatan produksi cetak:** teks pada file `signal-peak-m-horizontal*.svg` dan `signal-peak-m-stacked.svg` masih berupa live `<text>` (agar mudah diedit untuk web). Sebelum dikirim ke percetakan, konversi teks ke *outlines/paths* di Inkscape atau Illustrator (`Object → Path → Object to Path` / `Create Outlines`). File simbol `signal-peak-m-*.svg` sudah 100% path vektor murni.

## 6. Yang Sebaiknya Dihindari
- Jangan meregangkan atau memipihkan proporsi logo.
- Jangan mengganti warna di luar palet resmi atau menambah gradasi, drop shadow, dan outline.
- Jangan memutar logo atau memisahkan diamond sinyal dari pilar `M`.
- Jangan menaruh simbol `signal-peak-m-color.svg` langsung di atas background gelap tanpa beralih ke `signal-peak-m-dark.svg`.
- Jangan memakai file lama `MJMP.png` bersamaan dengan logo baru di media aktif.

## 7. Sumber File & Pemeliharaan
Master file disimpan di `assets/branding/`. Nilai CMYK di atas adalah perkiraan untuk referensi awal; lakukan *proof print* bila mencetak kartu nama atau dokumen penting. Jika logo digunakan untuk brand komersial di masa depan, disarankan melakukan pengecekan merek dagang resmi (DJKI / WIPO / reverse image search).
