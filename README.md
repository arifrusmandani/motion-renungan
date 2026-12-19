# remotion-renungan

> **Status Produksi Terakhir:** Sudah sampai **Episode 35 (`G6` — Bekal Doa Ibu di Terminal)** menggunakan **Engine 3D V6 + Karakter V6.5**. Lihat daftar lengkap episode `1–35` dan sisa ide cerita di [`ide-cerita.md`](./ide-cerita.md), serta contoh video hasil render di [`samples/ep035-bekal-doa-ibu-terminal.mp4`](./samples/ep035-bekal-doa-ibu-terminal.mp4).

Template proyek **Remotion (`1080×1920 @ 30fps`)** hasil bedah gaya di `../desain.md` (*3D Cel-Shaded / Toon Stickman Storytelling — Renungan Psikologi*), lengkap dengan **engine 3D Cel-Shaded V2–V6.5 (`@remotion/three`)** dan 35 episode final utuh (`Ep 1 – Ep 35`) siap pakai/render.

## Komposisi yang Tersedia

1. **`SepatuBaruAyah` (Episode 9 Final — 76.7 detik, 16 Shot Renungan V3 100% Tanpa HP):**
   - **Kisah:** *"SEPATU BARU AYAH — TAK PERNAH DIPAKAI"*.
   - **2 Set Rumah 3D Baru (`Ep9Sets3D.tsx`):** Teras Rumah Pagi (rak sepatu kayu 3 tingkat, sepatu kerja lama retak & dilem kuning, serah terima kotak sepatu baru di bangku teras) + Kamar Lemari Kayu Ayah (hujan sore di jendela, payung di sudut, serta rak atas lemari beralas kain putih berisi kemeja batik terbaik, peci hitam, sepatu kulit baru mengilap, dan kartu tulisan tangan Ayah).
2. **`KetindihanRekamHP` (Episode 8 Final — 84.2 detik, 19 Shot 3D Sleep Paralysis & Phone Recording Horror):**
   - **Kisah:** *"KETINDIHAN JAM TIGA — REKAMAN DI MEJA"*.
   - **Set 3D Baru (`Ep8Sets3D.tsx`):** Kamar kos malam berlampu bulan kisi jendela, karakter tidur telentang kaku di bawah selimut dengan lirikan bola mata panik, ujung kasur yang melesak pelan sendiri, jam meja digital LED `03:15`, meja belajar penyangga HP perekam, dan lemari kayu 2 pintu berengsel 3D yang terbuka pelan sendiri di *playback* rekaman HP (`CameraHudOverlay.tsx`) disertai bisikan dekat mikrofon!
2. **`CerminKontrakan` (Episode 7 Final — 75.2 detik, 18 Shot 3D Portal Mirror Horror):**
   - **Kisah:** *"CERMIN KONTRAKAN — TELAT BERKEDIP"*.
   - **Mekanik Cermin Portal 3D (`Ep7Sets3D.tsx`):** Ruang kontrakan tua berdinding hijau-olive kusam + kardus pindahan + cermin kayu besar dipaku mati ke tembok yang memantulkan ruangan kembar & kembaran 3D karakter secara *real-time*, terlambat menoleh/berkedip 1 detik, hingga tetap berdiri tersenyum lebar sendiri saat karakter asli menunduk mengambil kunci jatuh!
2. **`SuaraIbuDapur` (Episode 6 Final — 75.6 detik, 22 Shot Wide-Depth Village Horror):**
   - **Kisah:** *"SUARA IBU DI DAPUR — PADAHAL RUMAH KOSONG"*.
   - **Set 3D Baru (`Ep6Sets3D.tsx`):** Ruang Tamu Rumah Kampung Gelap (jam bandul tua `23:35`, kursi kayu, lantai teraso) tersambung lorong kayu menuju Dapur Temaram berlampu kuning berkedip, piring keramik beradu, panci sup beruap, dan siluet berhijab (`KitchenMimic3D`).
   - **3 Perspektif Audio & Layar HP:** Gema panggilan dapur jauh → panggilan masuk asli Ibu dari RS (`incomingCallHospital`) → *Dead Silence Drop* (piring berhenti total) → bisikan dekat *"Loh, Nak... kok nggak jadi ke dapur?"*.
2. **`FotoDuaWajah` (Episode 5 Final — 75.7 detik, 21 Shot Wide-Depth Tech-Horror):**
   - **Kisah:** *"SELALU ADA SATU ORANG LAGI — PADAHAL TINGGAL SENDIRI"*.
   - **Framing Multi-Angle Anti-Monoton:** Menggabungkan *Wide Establishing Room*, *High-Corner CCTV Angle*, *Diagonal Locked Door*, *Selfie POV + Camera HUD Flash*, *Swipe Galeri 3D* (`Minggu 1 → 2 → 3 → Kosong`), dan klimaks **`! MENDETEKSI 2 WAJAH`** dengan latar kamar kos lengkap + entitas bayangan 3D (`ShadowEntity3D`) yang nyata di belakang bahu.
   - **Set & UI Baru:** Kamar Kos Horor-Teknologi 3D lengkap (`Ep5Sets3D.tsx`: kasur, lemari, pintu terkunci, meja, jam LED `01:04`, lampu neon berkedip), `CameraHudOverlay.tsx`, serta 4 layar galeri foto (`PhoneAndRooms3D.tsx`).
2. **`VoiceNoteIbu` (Episode 4 Final — 73.1 detik, 23 Shot 3D Cel-Shaded + B4 Horor-Thriller Hybrid):**
   - **Kisah:** *"VOICE NOTE ALMARHUM — JANGAN PULANG DULU"*.
   - **Hybrid Penyutradaraan B4 (`directing-stickman-videos`):** *First-Frame Audio Gate*, eskalasi visual rapat 2–3,5 detik, *Horror Visibility Proof* (`23:40` vs `00:10`), Voice Note berperspektif *speaker HP*, dan **Intentional AUDIO CUT** + detak jantung pelan pada *twist*.
   - **3 Set 3D & 4 Layar HP Baru (`Ep4Sets3D.tsx`):** Jalan Hutan Malam Berkabut + Lampu Jalan Berkedip + Jembatan Lama (`NightRoadFogSet3D`), Warung Kopi 24 Jam Terang + Teh Hangat Beruap (`WarungNightSet3D`), Flashback Jembatan Berkabut Halo Ibu (`MistyBridgeFlashbackSet3D`), plus layar `voiceNotePlay`, `signalLost`, `kakakChatTwist`, dan `timestampProof`.
2. **`TransferanKakak` (Episode 3 Final — 67.9 detik, 18 Shot 3D Cel-Shaded V2):**
   - **Kisah:** *"TRANSFERAN KAKAK — SELALU BILANG BONUS"*.
   - **Karakter & Kostum Baru:** Adik (kemeja krem → jaket teal pasca 2 tahun), Kakak Office (ilusi kerja kantor lancar di kota), dan Kakak Ojol (jaket hijau-hitam `#2D6B3C` berstrip reflektif perak & mata berkaca-kaca).
   - **3 Set 3D Baru (`Ep3Sets3D.tsx`):** Pintu Kos & Jaket Ojol Basah Menetes ke Genangan Beriak (`WetJacketDoorSet3D`), Buku Catatan Shift Malam `21:00 - 02:00` + Helm Ojol 3D (`ShiftNotebookSet3D`), Kamar Kos Hujan Deras 30 Tetes (`RainyKosSet3D`), serta layar HP Notifikasi Transfer `+Rp 1.500.000`.
   - **Audio ElevenLabs Penuh:** VO 2 karakter (Narator + Kakak), BGM D-minor gitar/cello + **Dramatic Silence Drop** pada puncak pengakuan Kakak, dan 8 cue Foley diegetik (*notif bank*, spidol kalender, hujan deras *L-cut*, pintu berderit, tetes air jaket, lembar buku catatan).
2. **`TeleponIbu` (Episode 2 Final — 70.4 detik, 17 Shot 3D Cel-Shaded V2):**
   - **Upgrade Karakter & Motion V2:** *Eye catchlight*, tatapan mata dinamis (*eye gaze*), kilau mata berkaca-kaca (*teary*), leher & kerah 3D, rambut *side-part*, hijab berlapis dengan ciput & juntai bahu, *keyframed head acting* (`yaw`/`pitch`/`roll`), serta koreografi lengan memegang HP 3D nyata.
   - **Set 3D Baru:** Kamar Kos Malam (bokeh lampu kota + lampu belajar hangat), Ruang Tamu Kampung Malam (jam dinding `20:00` berdetak nyata + bulan sabit), dan Smartphone 3D dengan 5 layar hidup (*Call Active*, *Call Ended*, *Call Log 01:58*, *Pengingat Timer 02:00*, *Countdown Flashback*).
   - **Audio ElevenLabs Penuh:** VO 2 karakter (Narator + Ibu), BGM D-minor gitar/cello/felt-piano + **Dramatic Silence Drop**, dan 9 cue Foley diegetik (*ringback*, *call end*, spidol kalender, detak jam, getar HP, jangkrik malam *L-cut*).
3. **`KopiAyah` (Episode 1 Final — 64.0 detik, 18 Shot 3D Cel-Shaded):**
   - Kisah *"KOPI AYAH — SELALU KEMANISAN"* lengkap dengan uap kopi 3D, hujan di jendela, kalender spidol, dan catatan medis `DIABETES TIPE 2`.
4. **`EpisodeDemo` (Template Ringan):** Contoh singkat untuk uji coba cepat tanpa aset audio.

## Cara Menjalankan

```bash
cd remotion-renungan
npm install
npm start            # Buka Remotion Studio di browser (pilih SepatuBaruAyah / KetindihanRekamHP / dll.)
npm run render:ep9   # Render Episode 9 (langsung dengan nama judul YouTube Shorts)
npm run render:ep8   # Render Episode 8 (langsung dengan nama judul YouTube Shorts)
npm run render:ep7   # Render Episode 7 (langsung dengan nama judul YouTube Shorts)
npm run render:ep6   # Render Episode 6 (langsung dengan nama judul YouTube Shorts)
npm run render:ep5   # Render Episode 5 (langsung dengan nama judul YouTube Shorts)
npm run render:ep4   # Render Episode 4 (langsung dengan nama judul YouTube Shorts)
npm run render:ep3   # Render Episode 3 (langsung dengan nama judul YouTube Shorts)
npm run render:ep2   # Render Episode 2 (langsung dengan nama judul YouTube Shorts)
npm run render:kopi  # Render Episode 1 (langsung dengan nama judul YouTube Shorts)
```

## Cara Membuat Episode Baru

1. Siapkan aset audio di `public/assets/<nama-episode>/` (`vo.mp3`, `bgm.mp3`, `sfx/*.mp3`).
2. Duplikat `src/data/episode-telepon-ibu.ts` → `src/data/episode-03.ts`, lalu ubah judul, daftar `shots` (`scene3d` atau `assetSrc`), `words`, `bgmSilenceRange`, dan `sfxCues`.
3. Daftarkan `<Composition>` baru di `src/Root.tsx`, lalu render dengan `npx remotion render NamaEpisode out/nama-episode.mp4`.
