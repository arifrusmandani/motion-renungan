import React, { useMemo } from 'react';
import * as THREE from 'three';
import { DESIGN_TOKENS } from '../design/tokens';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = DESIGN_TOKENS.colors.atmosphere.toonOutline;

export type PhoneScreenMode =
  | 'callActive'
  | 'callEnded'
  | 'callLog'
  | 'timerReveal'
  | 'timerTicking'
  | 'transferNotif'
  | 'voiceNotePlay'
  | 'signalLost'
  | 'kakakChatTwist'
  | 'timestampProof'
  | 'galleryWeek1'
  | 'galleryWeek2'
  | 'galleryWeek3'
  | 'galleryTonightEmpty'
  | 'incomingCallHospital'
  | 'landlordWarningChat'
  | 'friendSleepAdviceChat'
  | 'phoneRecordingStandby'
  | 'off';

/**
 * Menghasilkan CanvasTexture layar smartphone HD yang hidup & berubah per detik/frame.
 */
const createPhoneScreenTexture = (
  mode: PhoneScreenMode,
  frame: number,
  endAtFrame: number = 35,
): THREE.CanvasTexture => {
  const w = 360;
  const h = 680;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  if (mode === 'off') {
    ctx.fillStyle = '#11141B';
    ctx.fillRect(0, 0, w, h);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  if (mode === 'callActive' || mode === 'callEnded') {
    const isEnded = mode === 'callEnded' && frame >= endAtFrame;
    ctx.fillStyle = isEnded ? '#182428' : '#023D3C';
    ctx.fillRect(0, 0, w, h);

    // Subtle status bar
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.font = '700 18px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('20:02', 26, 36);
    ctx.textAlign = 'right';
    ctx.fillText('4G', w - 26, 36);

    // Pulsing wave ring behind avatar saat aktif
    if (!isEnded) {
      const pulse = (frame % 30) / 30;
      ctx.strokeStyle = `rgba(217, 199, 167, ${0.42 * (1 - pulse)})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(w / 2, 200, 74 + pulse * 36, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Avatar circle (#D9C7A7) + silhouette (#884F24) matching desain.md
    ctx.fillStyle = '#D9C7A7';
    ctx.beginPath();
    ctx.arc(w / 2, 200, 68, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#884F24';
    ctx.beginPath();
    ctx.arc(w / 2, 184, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(w / 2, 250, 44, Math.PI * 1.15, Math.PI * 1.85);
    ctx.fill();

    // Caller Name
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 42px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Ibu', w / 2, 326);

    // Live Call Timer
    const secTick = Math.min(59, 56 + Math.floor(frame / 30));
    const timerStr = isEnded ? 'Panggilan Berakhir' : `01:${String(secTick).padStart(2, '0')}`;
    ctx.fillStyle = isEnded ? '#E87368' : '#CFE6E3';
    ctx.font = isEnded ? '700 24px Montserrat, Arial, sans-serif' : '800 32px Montserrat, Arial, sans-serif';
    ctx.fillText(timerStr, w / 2, 372);

    if (isEnded) {
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.font = '700 22px Montserrat, Arial, sans-serif';
      ctx.fillText('Durasi 01:58', w / 2, 412);
    }

    // Bottom action row
    if (!isEnded) {
      [w / 2 - 96, w / 2, w / 2 + 96].forEach((bx, idx) => {
        ctx.fillStyle = idx === 1 ? '#FFFFFF' : 'rgba(255,255,255,0.16)';
        ctx.beginPath();
        ctx.arc(bx, 485, 28, 0, Math.PI * 2);
        ctx.fill();
      });
      // Red Hang-up button (#BF281A)
      ctx.fillStyle = '#BF281A';
      ctx.beginPath();
      ctx.arc(w / 2, 588, 42, 0, Math.PI * 2);
      ctx.fill();
      // White phone bar icon
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(w / 2 - 20, 583, 40, 10);
    }
  } else if (mode === 'callLog') {
    ctx.fillStyle = '#0D1E22';
    ctx.fillRect(0, 0, w, h);

    // Header
    ctx.fillStyle = '#023D3C';
    ctx.fillRect(0, 0, w, 104);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 28px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('RIWAYAT PANGGILAN', 24, 68);

    const rows = [
      { date: 'Minggu ini · 20:00', dur: '01:58' },
      { date: 'Minggu lalu · 20:00', dur: '01:57' },
      { date: '2 minggu lalu · 20:00', dur: '01:59' },
      { date: '3 minggu lalu · 20:00', dur: '01:58' },
      { date: 'Bulan lalu · 20:00', dur: '01:56' },
    ];
    const scrollY = Math.min(48, frame * 0.45);
    rows.forEach((row, idx) => {
      const y = 148 + idx * 104 - scrollY;
      if (y < 106 || y > h - 20) return;

      // Card row
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(18, y - 30, w - 36, 86);

      // Avatar dot
      ctx.fillStyle = '#D9C7A7';
      ctx.beginPath();
      ctx.arc(54, y + 13, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#884F24';
      ctx.beginPath();
      ctx.arc(54, y + 8, 9, 0, Math.PI * 2);
      ctx.fill();

      // Name & date
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 24px Montserrat, Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Ibu', 90, y + 8);
      ctx.fillStyle = '#9EB5B8';
      ctx.font = '600 16px Montserrat, Arial, sans-serif';
      ctx.fillText(row.date, 90, y + 34);

      // Duration pill (golden highlight!)
      ctx.fillStyle = '#EFC051';
      ctx.font = '800 24px Montserrat, Arial, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(row.dur, w - 32, y + 18);
    });
  } else if (mode === 'timerReveal' || mode === 'timerTicking') {
    ctx.fillStyle = '#121822';
    ctx.fillRect(0, 0, w, h);

    // Top reminder badge
    ctx.fillStyle = '#1E2D38';
    ctx.fillRect(22, 42, w - 44, 128);
    ctx.strokeStyle = '#EFC051';
    ctx.lineWidth = 4;
    ctx.strokeRect(22, 42, w - 44, 128);

    ctx.fillStyle = '#EFC051';
    ctx.font = '800 18px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PENGINGAT • MINGGU 20:00', w / 2, 82);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 25px Montserrat, Arial, sans-serif';
    ctx.fillText('Telpon Nak', w / 2, 118);
    ctx.fillStyle = '#F2C65E';
    ctx.font = '700 20px Montserrat, Arial, sans-serif';
    ctx.fillText('(Maks. 2 Menit)', w / 2, 148);

    // Giant circular countdown timer
    const cx = w / 2;
    const cy = 385;
    const rad = 122;

    ctx.strokeStyle = '#2B3748';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.stroke();

    const sweepProgress =
      mode === 'timerTicking'
        ? Math.max(0.04, 0.25 - (frame / 120) * 0.2)
        : Math.min(1, 0.15 + (frame / 55) * 0.85);

    ctx.strokeStyle = mode === 'timerTicking' ? '#E85346' : '#EFC051';
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sweepProgress);
    ctx.stroke();

    const remSec = Math.max(1, 4 - Math.floor(frame / 30));
    const displayClock =
      mode === 'timerTicking' ? `00:0${remSec}` : '02:00';

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 66px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(displayClock, cx, cy + 20);

    ctx.fillStyle = '#A0B3C4';
    ctx.font = '700 19px Montserrat, Arial, sans-serif';
    ctx.fillText(
      mode === 'timerTicking' ? 'Hampir selesai...' : 'TIMER OTOMATIS',
      cx,
      cy + 62,
    );

    // Bottom pill button (cukup lebar agar teks punya padding lega)
    ctx.fillStyle = '#023D3C';
    ctx.fillRect(28, 565, w - 56, 56);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 19px Montserrat, Arial, sans-serif';
    ctx.fillText('ULANGI TIAP MINGGU', cx, 600);
  } else if (mode === 'transferNotif') {
    ctx.fillStyle = '#0E1C20';
    ctx.fillRect(0, 0, w, h);

    // Header status
    ctx.fillStyle = '#023D3C';
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 24px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NOTIFIKASI BANK', w / 2, 58);

    // Transfer card with subtle pop-in scale feeling
    const cardAlpha = Math.min(1, 0.35 + frame / 15);
    ctx.globalAlpha = cardAlpha;
    ctx.fillStyle = '#183034';
    ctx.fillRect(22, 128, w - 44, 240);
    ctx.strokeStyle = '#EFC051';
    ctx.lineWidth = 4;
    ctx.strokeRect(22, 128, w - 44, 240);

    // Check badge circle
    ctx.fillStyle = '#2E8B57';
    ctx.beginPath();
    ctx.arc(w / 2, 184, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 12, 184);
    ctx.lineTo(w / 2 - 3, 194);
    ctx.lineTo(w / 2 + 14, 174);
    ctx.stroke();

    ctx.fillStyle = '#A8C4C2';
    ctx.font = '700 18px Montserrat, Arial, sans-serif';
    ctx.fillText('TRANSFER MASUK', w / 2, 244);

    ctx.fillStyle = '#EFC051';
    ctx.font = '900 38px Montserrat, Arial, sans-serif';
    ctx.fillText('+Rp 1.500.000', w / 2, 298);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 19px Montserrat, Arial, sans-serif';
    ctx.fillText('Dari: Kakak · 28 Bulan Ini', w / 2, 342);

    // Chat bubble below card
    ctx.fillStyle = '#1D2C35';
    ctx.fillRect(22, 408, w - 44, 152);
    ctx.fillStyle = '#EFC051';
    ctx.font = '800 18px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Kakak', 42, 444);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 20px Montserrat, Arial, sans-serif';
    ctx.fillText('Buat kuliah & jajan ya Dek,', 42, 482);
    ctx.fillText('Kakak lagi dapat bonus', 42, 512);
    ctx.fillText('kantor bulan ini :)', 42, 542);
    ctx.globalAlpha = 1;
  } else if (mode === 'voiceNotePlay') {
    // Ep 4: Voice Note masuk dari kontak "Ibu" tepat 00:10 dengan waveform animasi
    ctx.fillStyle = '#0A1319';
    ctx.fillRect(0, 0, w, h);

    // Status bar (00:10 + 1-bar weak signal)
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.font = '700 18px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('00:10', 24, 34);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#E87368';
    ctx.fillText('E · 18%', w - 24, 34);

    // Chat header
    ctx.fillStyle = '#12222B';
    ctx.fillRect(0, 48, w, 86);
    ctx.fillStyle = '#D9C7A7';
    ctx.beginPath();
    ctx.arc(52, 91, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#884F24';
    ctx.beginPath();
    ctx.arc(52, 85, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 26px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Ibu', 90, 90);
    ctx.fillStyle = '#7FB6A9';
    ctx.font = '600 15px Montserrat, Arial, sans-serif';
    ctx.fillText('Pesan Suara Baru', 90, 114);

    // Date pill
    ctx.fillStyle = 'rgba(255,255,255,0.09)';
    ctx.fillRect(w / 2 - 74, 156, 148, 32);
    ctx.fillStyle = '#A8BAC4';
    ctx.font = '700 15px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('HARI INI', w / 2, 177);

    // Hero Voice Note bubble with pulsing pale-gold border
    const pulse = 0.55 + 0.45 * Math.sin(frame * 0.22);
    ctx.fillStyle = '#113B37';
    ctx.fillRect(20, 218, w - 40, 176);
    ctx.strokeStyle = `rgba(239, 192, 81, ${0.55 + pulse * 0.45})`;
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 218, w - 40, 176);

    ctx.fillStyle = '#EFC051';
    ctx.font = '800 17px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('VOICE NOTE · IBU', 40, 252);

    // Pause/Playing circle icon
    ctx.fillStyle = '#EFC051';
    ctx.beginPath();
    ctx.arc(62, 310, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0D1E1D';
    ctx.fillRect(53, 298, 6, 24);
    ctx.fillRect(65, 298, 6, 24);

    // 18 animated audio waveform bars + moving playhead
    const playProg = Math.min(1, (frame % 240) / 210);
    const barCount = 18;
    for (let i = 0; i < barCount; i++) {
      const bx = 104 + i * 12;
      const wave = Math.abs(Math.sin(i * 0.72 + frame * 0.24));
      const bh = 12 + wave * 34;
      const isPlayed = i / barCount <= playProg;
      ctx.fillStyle = isPlayed ? '#EFC051' : '#58827E';
      ctx.fillRect(bx, 310 - bh / 2, 7, bh);
    }

    // Playhead dot
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(104 + playProg * (barCount * 12), 310, 7, 0, Math.PI * 2);
    ctx.fill();

    // Elapsed time & bold 00:10 timestamp
    const secElapsed = Math.min(8, Math.floor((frame % 240) / 28));
    ctx.fillStyle = '#CFE6E3';
    ctx.font = '700 18px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`0:0${secElapsed} / 0:08`, 104, 368);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 22px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('00:10', w - 36, 370);

    // Subtle speaker active indicator
    ctx.fillStyle = 'rgba(239,192,81,0.14)';
    ctx.fillRect(46, 434, w - 92, 48);
    ctx.fillStyle = '#EFC051';
    ctx.font = '700 17px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MEMUTAR PESAN SUARA...', w / 2, 464);
  } else if (mode === 'signalLost') {
    // Ep 4: Sinyal hilang total di jalan kabut dekat jembatan lama
    ctx.fillStyle = '#0C1018';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 72px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('00:14', w / 2, 152);

    ctx.fillStyle = '#8A9BB0';
    ctx.font = '700 18px Montserrat, Arial, sans-serif';
    ctx.fillText('JUMAT MALAM · JALAN LAMA', w / 2, 188);

    // Red Signal Lost alert box
    const blink = Math.floor(frame / 14) % 2 === 0 ? 1 : 0.65;
    ctx.globalAlpha = blink;
    ctx.fillStyle = '#2B1318';
    ctx.fillRect(24, 244, w - 48, 178);
    ctx.strokeStyle = '#E04343';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 244, w - 48, 178);

    // Crossed-out signal bars
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = '#53353A';
      ctx.fillRect(w / 2 - 42 + i * 24, 316 - i * 10, 14, 18 + i * 10);
    }
    ctx.strokeStyle = '#E04343';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 52, 274);
    ctx.lineTo(w / 2 + 52, 342);
    ctx.stroke();

    ctx.fillStyle = '#FF7373';
    ctx.font = '900 23px Montserrat, Arial, sans-serif';
    ctx.fillText('TIDAK ADA LAYANAN', w / 2, 382);
    ctx.fillStyle = '#D1A0A0';
    ctx.font = '600 16px Montserrat, Arial, sans-serif';
    ctx.fillText('Mencari jaringan...', w / 2, 408);
    ctx.globalAlpha = 1;

    // Pending notification hint
    ctx.fillStyle = '#16202C';
    ctx.fillRect(24, 464, w - 48, 92);
    ctx.fillStyle = '#EFC051';
    ctx.font = '800 17px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Ibu · 00:10', 44, 498);
    ctx.fillStyle = '#C9D6E2';
    ctx.font = '600 18px Montserrat, Arial, sans-serif';
    ctx.fillText('Pesan Suara (0:08)', 44, 530);
  } else if (mode === 'kakakChatTwist') {
    // Ep 4: Notifikasi pesan Kakak menumpuk saat sinyal kembali (TWIST!)
    ctx.fillStyle = '#0A1218';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '700 18px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('00:22', 24, 34);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#7CE09B';
    ctx.fillText('4G', w - 24, 34);

    // Header Kakak
    ctx.fillStyle = '#15232E';
    ctx.fillRect(0, 48, w, 82);
    ctx.fillStyle = '#9BB8C9';
    ctx.beginPath();
    ctx.arc(48, 89, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 26px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Kakak', 84, 88);
    ctx.fillStyle = '#E87368';
    ctx.font = '700 15px Montserrat, Arial, sans-serif';
    ctx.fillText('3 pesan belum dibaca', 84, 112);

    // Bubble 1 (always visible)
    ctx.fillStyle = '#1B2B38';
    ctx.fillRect(20, 152, w - 68, 76);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 22px Montserrat, Arial, sans-serif';
    ctx.fillText('Dek, kamu di mana?', 36, 194);
    ctx.fillStyle = '#8FA4B5';
    ctx.font = '600 15px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('23:41', w - 60, 218);

    // Bubble 2 (pops in at frame 8, or immediately if endAtFrame === 0)
    if (endAtFrame === 0 || frame >= 8) {
      ctx.fillStyle = '#1B2B38';
      ctx.fillRect(20, 246, w - 52, 92);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 21px Montserrat, Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Cepat pulang ke', 36, 282);
      ctx.fillText('rumah sakit sekarang!', 36, 310);
      ctx.fillStyle = '#8FA4B5';
      ctx.font = '600 15px Montserrat, Arial, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('23:41', w - 44, 328);
    }

    // Bubble 3 (CRITICAL TWIST — crimson border + bold 23:40!)
    if (endAtFrame === 0 || frame >= 22) {
      ctx.fillStyle = '#2E161B';
      ctx.fillRect(20, 358, w - 40, 174);
      ctx.strokeStyle = '#E84A4A';
      ctx.lineWidth = 4;
      ctx.strokeRect(20, 358, w - 40, 174);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 23px Montserrat, Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Ibu baru saja', 36, 398);
      ctx.fillText('meninggal dunia...', 36, 430);
      ctx.fillStyle = '#EFC051';
      ctx.font = '900 27px Montserrat, Arial, sans-serif';
      ctx.fillText('JAM 23:40 TADI.', 36, 476);

      ctx.fillStyle = '#FF8A8A';
      ctx.font = '800 18px Montserrat, Arial, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('23:42', w - 34, 516);
    }
  } else if (mode === 'timestampProof') {
    // Ep 4: Bukti Horror Visibility — Perbandingan langsung 23:40 vs 00:10 (+30 menit setelah tiada!)
    ctx.fillStyle = '#090D14';
    ctx.fillRect(0, 0, w, h);

    // Top Card: Waktu Berpulang (23:40)
    ctx.fillStyle = '#261419';
    ctx.fillRect(22, 34, w - 44, 162);
    ctx.strokeStyle = '#D93838';
    ctx.lineWidth = 4;
    ctx.strokeRect(22, 34, w - 44, 162);

    ctx.fillStyle = '#FF8A8A';
    ctx.font = '800 17px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PESAN KAKAK · RUMAH SAKIT', w / 2, 68);
    ctx.fillStyle = '#D4C5C8';
    ctx.font = '700 18px Montserrat, Arial, sans-serif';
    ctx.fillText('Ibu berpulang pukul:', w / 2, 102);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 62px Montserrat, Arial, sans-serif';
    ctx.fillText('23:40', w / 2, 174);

    // Center pulsing delta badge (+30 MENIT SETELAH TIADA)
    const pulse = 0.72 + 0.28 * Math.sin(frame * 0.25);
    ctx.globalAlpha = pulse;
    ctx.fillStyle = '#C30819';
    ctx.fillRect(26, 214, w - 52, 48);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 18px Montserrat, Arial, sans-serif';
    ctx.fillText('+30 MENIT SETELAH TIADA', w / 2, 245);
    ctx.globalAlpha = 1;

    // Bottom Card: Voice Note Ibu (00:10) — posisi cukup tinggi agar bebas dari subtitle bawah
    ctx.fillStyle = '#112E2B';
    ctx.fillRect(22, 280, w - 44, 214);
    ctx.strokeStyle = '#EFC051';
    ctx.lineWidth = 5;
    ctx.strokeRect(22, 280, w - 44, 214);

    ctx.fillStyle = '#EFC051';
    ctx.font = '800 18px Montserrat, Arial, sans-serif';
    ctx.fillText('VOICE NOTE · IBU', w / 2, 314);

    // Animated eerie mini waveform
    for (let i = 0; i < 16; i++) {
      const bx = 66 + i * 14;
      const bh = 10 + Math.abs(Math.sin(i * 0.8 + frame * 0.2)) * 24;
      ctx.fillStyle = '#EFC051';
      ctx.fillRect(bx, 354 - bh / 2, 8, bh);
    }

    ctx.fillStyle = '#EFC051';
    ctx.font = '900 66px Montserrat, Arial, sans-serif';
    ctx.fillText('00:10', w / 2, 444);

    ctx.fillStyle = '#CFE6E3';
    ctx.font = '700 16px Montserrat, Arial, sans-serif';
    ctx.fillText('TERKIRIM · 0:08', w / 2, 476);
  } else if (
    mode === 'galleryWeek1' ||
    mode === 'galleryWeek2' ||
    mode === 'galleryWeek3' ||
    mode === 'galleryTonightEmpty'
  ) {
    // Ep 5: Galeri Foto Selfie Kamar Kos (Minggu 1 -> Minggu 2 -> Minggu 3 -> Barusan Kosong!)
    ctx.fillStyle = '#070A10';
    ctx.fillRect(0, 0, w, h);

    const headerMap = {
      galleryWeek1: { title: 'MINGGU KE-1', sub: '14 HARI LALU · 23:48', badge: 'DI SUDUT PINTU' },
      galleryWeek2: { title: 'MINGGU KE-2', sub: '7 HARI LALU · 00:12', badge: 'SAMPING LEMARI' },
      galleryWeek3: { title: 'MINGGU KE-3', sub: 'KEMARIN · 00:34', badge: 'UJUNG KASUR' },
      galleryTonightEmpty: { title: 'BARUSAN', sub: '10 DETIK LALU · 01:04', badge: 'KOSONG...' },
    }[mode];

    // Gallery top bar + location badge cleanly above photo (100% clear of bottom subtitles!)
    ctx.fillStyle = '#111824';
    ctx.fillRect(0, 0, w, 134);
    ctx.fillStyle = mode === 'galleryTonightEmpty' ? '#FF6B74' : '#FFFFFF';
    ctx.font = '900 24px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(headerMap.title, w / 2, 38);
    ctx.fillStyle = '#92A9BF';
    ctx.font = '700 15px Montserrat, Arial, sans-serif';
    ctx.fillText(headerMap.sub, w / 2, 64);

    ctx.fillStyle = mode === 'galleryTonightEmpty' ? '#7D121D' : '#182A3D';
    ctx.fillRect(46, 80, w - 92, 38);
    ctx.fillStyle = mode === 'galleryTonightEmpty' ? '#FF9AA2' : '#EFC051';
    ctx.font = '800 17px Montserrat, Arial, sans-serif';
    ctx.fillText(headerMap.badge, w / 2, 105);

    // Mini selfie photo frame inside phone screen
    const swipeX = Math.max(0, (1 - Math.min(1, frame / 10)) * 90);
    ctx.save();
    ctx.beginPath();
    ctx.rect(18, 142, w - 36, 372);
    ctx.clip();
    ctx.translate(swipeX, 26);

    // Room background inside selfie photo
    ctx.fillStyle = '#1C2230';
    ctx.fillRect(18, 108, w - 36, 408);

    // Left wardrobe inside photo
    ctx.fillStyle = '#33251D';
    ctx.fillRect(28, 168, 72, 230);
    ctx.strokeStyle = '#120C0A';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 168, 72, 230);

    // Bed edge on left-bottom
    ctx.fillStyle = '#253852';
    ctx.fillRect(22, 378, 118, 92);

    // Right dark bedroom door inside photo
    ctx.fillStyle = '#2E221C';
    ctx.fillRect(246, 152, 84, 245);
    ctx.strokeStyle = '#0D0909';
    ctx.lineWidth = 3;
    ctx.strokeRect(246, 152, 84, 245);

    // Shadow silhouette creeping closer week by week!
    if (mode !== 'galleryTonightEmpty') {
      const ent =
        mode === 'galleryWeek1'
          ? { x: 294, y: 235, r: 16, h: 86, cx: 294, cy: 258, cr: 36 }
          : mode === 'galleryWeek2'
            ? { x: 118, y: 222, r: 22, h: 112, cx: 118, cy: 248, cr: 46 }
            : { x: 116, y: 274, r: 30, h: 145, cx: 116, cy: 300, cr: 58 };

      // Pitch black shadow figure
      ctx.fillStyle = '#040509';
      ctx.beginPath();
      ctx.arc(ent.x, ent.y, ent.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(ent.x - ent.r * 0.78, ent.y + ent.r * 0.75, ent.r * 1.56, ent.h);

      // Tiny pale glowing pinprick eyes
      ctx.fillStyle = 'rgba(232, 244, 255, 0.85)';
      ctx.beginPath();
      ctx.arc(ent.x - ent.r * 0.3, ent.y, 2.6, 0, Math.PI * 2);
      ctx.arc(ent.x + ent.r * 0.3, ent.y, 2.6, 0, Math.PI * 2);
      ctx.fill();

      // Animated red zoom-circle highlight around the shadow!
      const zoomPulse = 0.55 + 0.45 * Math.sin(frame * 0.28);
      ctx.strokeStyle = `rgba(255, 46, 59, ${zoomPulse})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(ent.cx, ent.cy, ent.cr, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // Empty dashed red circle on empty corner -> CHILLING!
      ctx.setLineDash([7, 5]);
      ctx.strokeStyle = '#FF4D58';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(288, 258, 34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(116, 290, 42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Foreground smiling selfie protagonist (right-center bottom of photo)
    ctx.fillStyle = '#2B3A4D';
    ctx.beginPath();
    ctx.arc(212, 495, 76, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#DCA977';
    ctx.beginPath();
    ctx.arc(212, 392, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#140017';
    ctx.lineWidth = 4;
    ctx.stroke();
    // Hair
    ctx.fillStyle = '#140017';
    ctx.beginPath();
    ctx.arc(212, 384, 48, Math.PI * 1.04, Math.PI * 1.96);
    ctx.fill();
    // Eyes & smile
    ctx.fillStyle = '#140017';
    ctx.beginPath();
    ctx.arc(198, 392, 5, 0, Math.PI * 2);
    ctx.arc(226, 392, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#140017';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(212, 405, 11, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    ctx.restore();

    // Frame border cleanly matching photo area
    ctx.strokeStyle = mode === 'galleryTonightEmpty' ? '#FF2E3B' : '#3C546E';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 142, w - 36, 372);
  } else if (mode === 'incomingCallHospital') {
    // Ep 6: Panggilan Masuk "Ibu" dari Rumah Sakit (Ringing -> Connected!)
    const isAnswered = endAtFrame === 0 || frame >= endAtFrame;
    ctx.fillStyle = isAnswered ? '#091E20' : '#0B131E';
    ctx.fillRect(0, 0, w, h);

    // Status bar
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '700 18px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('23:37', 24, 34);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#7CE09B';
    ctx.fillText('4G', w - 24, 34);

    // Top call label
    ctx.fillStyle = isAnswered ? '#7CE09B' : '#EFC051';
    ctx.font = '800 18px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isAnswered ? 'PANGGILAN TERHUBUNG' : 'PANGGILAN MASUK...', w / 2, 92);

    // Pulsing rings behind Ibu avatar
    const p1 = (frame % 26) / 26;
    ctx.strokeStyle = isAnswered
      ? `rgba(124, 224, 155, ${0.48 * (1 - p1)})`
      : `rgba(239, 192, 81, ${0.58 * (1 - p1)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(w / 2, 220, 72 + p1 * 48, 0, Math.PI * 2);
    ctx.stroke();

    // Avatar Ibu
    ctx.fillStyle = '#D9C7A7';
    ctx.beginPath();
    ctx.arc(w / 2, 220, 68, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#884F24';
    ctx.beginPath();
    ctx.arc(w / 2, 204, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(w / 2, 270, 44, Math.PI * 1.15, Math.PI * 1.85);
    ctx.fill();

    // Caller Name
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 48px Montserrat, Arial, sans-serif';
    ctx.fillText('Ibu', w / 2, 346);

    if (!isAnswered) {
      ctx.fillStyle = '#B8C8D8';
      ctx.font = '700 20px Montserrat, Arial, sans-serif';
      ctx.fillText('Ponsel · Berdering...', w / 2, 388);

      // Green Answer & Red Decline buttons
      const bounce = Math.sin(frame * 0.45) * 6;
      ctx.fillStyle = '#C92828';
      ctx.beginPath();
      ctx.arc(96, 540, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 16px Montserrat, Arial, sans-serif';
      ctx.fillText('TOLAK', 96, 606);

      ctx.fillStyle = '#249E57';
      ctx.beginPath();
      ctx.arc(w - 96, 540 + bounce, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('ANGKAT', w - 96, 606);
    } else {
      const sec = Math.min(25, 1 + Math.floor(Math.max(0, frame - (endAtFrame === 0 ? 0 : endAtFrame)) / 30));
      ctx.fillStyle = '#7CE09B';
      ctx.font = '800 32px Montserrat, Arial, sans-serif';
      ctx.fillText(`00:${String(sec).padStart(2, '0')}`, w / 2, 388);

      // Red alert reminder pill placed cleanly ABOVE subtitle zone!
      ctx.fillStyle = '#2B151A';
      ctx.fillRect(30, 412, w - 60, 48);
      ctx.strokeStyle = '#E85353';
      ctx.lineWidth = 3;
      ctx.strokeRect(30, 412, w - 60, 48);
      ctx.fillStyle = '#FF9A9A';
      ctx.font = '800 17px Montserrat, Arial, sans-serif';
      ctx.fillText('IBU DI RUMAH SAKIT', w / 2, 442);

      // Live hospital call voice waveform bars below
      for (let i = 0; i < 14; i++) {
        const bx = 64 + i * 17;
        const bh = 10 + Math.abs(Math.sin(i * 0.75 + frame * 0.28)) * 28;
        ctx.fillStyle = '#7CE09B';
        ctx.fillRect(bx, 510 - bh / 2, 9, bh);
      }
    }
  } else if (mode === 'landlordWarningChat') {
    // Ep 7: Pesan peringatan aneh dari Pemilik Kontrakan soal Cermin Besar!
    ctx.fillStyle = '#0A1217';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.font = '700 18px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('21:15', 24, 34);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#7CE09B';
    ctx.fillText('4G', w - 24, 34);

    // Header Pak Hendra
    ctx.fillStyle = '#15242B';
    ctx.fillRect(0, 48, w, 82);
    ctx.fillStyle = '#A8B89E';
    ctx.beginPath();
    ctx.arc(44, 89, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 18.5px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Pak Hendra (Kontrakan)', 76, 85, 266);
    ctx.fillStyle = '#8EB5A8';
    ctx.font = '600 15px Montserrat, Arial, sans-serif';
    ctx.fillText('Pemilik Rumah', 76, 109);

    // Bubble 1
    ctx.fillStyle = '#1A2B34';
    ctx.fillRect(20, 148, w - 44, 72);
    ctx.fillStyle = '#DCE8F0';
    ctx.font = '600 18px Montserrat, Arial, sans-serif';
    ctx.fillText('Kunci udah di keset ya Mas.', 34, 191, 288);

    // Bubble 2: Warning about the mirror!
    ctx.fillStyle = '#2A181D';
    ctx.fillRect(20, 236, w - 40, 138);
    ctx.strokeStyle = '#EFC051';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 236, w - 40, 138);

    ctx.fillStyle = '#EFC051';
    ctx.font = '900 18.5px Montserrat, Arial, sans-serif';
    ctx.fillText('CERMIN BESAR DI TENGAH', 34, 274, 292);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 18.5px Montserrat, Arial, sans-serif';
    ctx.fillText('jangan pernah dicopot', 34, 308, 292);
    ctx.fillText('atau ditutup kain ya.', 34, 336, 292);

    // Bubble 3: Midnight warning (cleanly above subtitle zone!)
    if (endAtFrame === 0 || frame >= 16) {
      ctx.fillStyle = '#331419';
      ctx.fillRect(20, 390, w - 40, 102);
      ctx.strokeStyle = '#E84A4A';
      ctx.lineWidth = 3;
      ctx.strokeRect(20, 390, w - 40, 102);

      ctx.fillStyle = '#FF9494';
      ctx.font = '800 17.5px Montserrat, Arial, sans-serif';
      ctx.fillText('Kalau lewat tengah malam...', 34, 428, 292);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 18px Montserrat, Arial, sans-serif';
      ctx.fillText('JANGAN LAMA-LAMA NGACA.', 34, 464, 292);
    }
  } else if (mode === 'friendSleepAdviceChat') {
    // Ep 8: Chat saran teman soal ketindihan -> rekam tidur pakai HP di meja!
    ctx.fillStyle = '#0A131A';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.font = '700 18px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('21:40', 24, 34);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#7CE09B';
    ctx.fillText('4G', w - 24, 34);

    // Header Dimas (Teman Kos)
    ctx.fillStyle = '#132430';
    ctx.fillRect(0, 48, w, 82);
    ctx.fillStyle = '#6FA8DC';
    ctx.beginPath();
    ctx.arc(44, 89, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 19px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Dimas (Teman Kos)', 76, 85, 264);
    ctx.fillStyle = '#8EB8CC';
    ctx.font = '600 15px Montserrat, Arial, sans-serif';
    ctx.fillText('Online', 76, 109);

    // Sent bubble from protagonist (right aligned)
    ctx.fillStyle = '#183C38';
    ctx.fillRect(54, 146, w - 74, 72);
    ctx.fillStyle = '#E4F5F0';
    ctx.font = '600 17px Montserrat, Arial, sans-serif';
    ctx.fillText('Tiap jam 03:15 gue selalu', 70, 178, 252);
    ctx.fillText('ketindihan parah bro...', 70, 202, 252);

    // Reply 1: Medis / kecapekan
    ctx.fillStyle = '#1B2A38';
    ctx.fillRect(20, 234, w - 44, 108);
    ctx.fillStyle = '#7CE0F4';
    ctx.font = '800 17.5px Montserrat, Arial, sans-serif';
    ctx.fillText('SLEEP PARALYSIS MEDIS', 34, 268, 286);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 17.5px Montserrat, Arial, sans-serif';
    ctx.fillText('Itu mah biasa bro,', 34, 298, 286);
    ctx.fillText('gara-gara lu kecapekan.', 34, 324, 286);

    // Reply 2: Advice to record with phone on desk (cleanly above subtitle zone!)
    if (endAtFrame === 0 || frame >= 14) {
      ctx.fillStyle = '#241D14';
      ctx.fillRect(20, 358, w - 40, 128);
      ctx.strokeStyle = '#EFC051';
      ctx.lineWidth = 3;
      ctx.strokeRect(20, 358, w - 40, 128);

      ctx.fillStyle = '#EFC051';
      ctx.font = '900 17.5px Montserrat, Arial, sans-serif';
      ctx.fillText('COBA REKAM PAS TIDUR', 34, 392, 292);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 17.5px Montserrat, Arial, sans-serif';
      ctx.fillText('Taruh HP nyala di meja', 34, 424, 292);
      ctx.fillText('menghadap kasur biar tenang.', 34, 452, 292);
    }
  } else if (mode === 'phoneRecordingStandby') {
    // Ep 8: Layar HP merekam malam / memutar video rekaman tidur 03:15!
    ctx.fillStyle = '#090F18';
    ctx.fillRect(0, 0, w, h);

    // Top red REC pill
    const blink = Math.floor(frame / 12) % 2 === 0;
    ctx.fillStyle = '#261015';
    ctx.fillRect(0, 0, w, 92);
    if (blink) {
      ctx.fillStyle = '#FF2E3B';
      ctx.beginPath();
      ctx.arc(42, 48, 11, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 22px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('REC · 03:15', 66, 56, 260);

    // Mini night-vision room preview on phone screen
    ctx.fillStyle = '#141E2E';
    ctx.fillRect(22, 112, w - 44, 286);
    ctx.strokeStyle = '#385273';
    ctx.lineWidth = 3;
    ctx.strokeRect(22, 112, w - 44, 286);

    // Mini bed + wardrobe silhouette inside screen
    ctx.fillStyle = '#223A4E';
    ctx.fillRect(42, 278, 142, 92);
    ctx.fillStyle = '#3A281E';
    ctx.fillRect(224, 152, 88, 198);
    ctx.fillStyle = '#04060A';
    ctx.fillRect(246, 162, 34, 182);

    // Audio waveform bar above subtitle area
    ctx.fillStyle = '#FF6B74';
    ctx.font = '800 16px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AUDIO MIC TERDETEKSI', w / 2, 434);
    for (let i = 0; i < 16; i++) {
      const bx = 56 + i * 16;
      const bh = 10 + Math.abs(Math.sin(i * 0.8 + frame * 0.32)) * 28;
      ctx.fillStyle = i % 3 === 0 ? '#FF3848' : '#EFC051';
      ctx.fillRect(bx, 468 - bh / 2, 9, bh);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * Smartphone 3D dengan layar hidup animasi + outline plum gelap #140017.
 */
export const Smartphone3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  screenMode: PhoneScreenMode;
  frame: number;
  endAtFrame?: number;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  screenMode,
  frame,
  endAtFrame = 35,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  // Bucket frame every 3 frames for smooth animation with low texture churn
  const texFrame = Math.floor(frame / 3) * 3;
  const screenTex = useMemo(
    () => createPhoneScreenTexture(screenMode, texFrame, endAtFrame),
    [screenMode, texFrame, endAtFrame],
  );

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Bodi HP */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.72, 1.36, 0.06]} />
        <meshToonMaterial color="#1F222A" gradientMap={gradientMap} />
      </mesh>
      <mesh scale={[1.05, 1.03, 1.35]}>
        <boxGeometry args={[0.72, 1.36, 0.06]} />
        <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
      </mesh>
      {/* Layar menyala (emissive basic material agar tetap terbaca jernih di ruang gelap!) */}
      <mesh position={[0, 0, 0.033]}>
        <planeGeometry args={[0.64, 1.24]} />
        <meshBasicMaterial map={screenTex} />
      </mesh>
    </group>
  );
};

/**
 * Jam dinding kayu 3D analog menunjuk pukul 20:00 dengan jarum detik berdetak nyata (1 tick / detik).
 */
export const WallClock3D: React.FC<{
  position?: [number, number, number];
  frame: number;
  scale?: number;
}> = ({ position = [1.4, 2.75, -3.08], frame, scale = 1 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const secondStep = Math.floor(frame / 30);
  const secAngle = -(secondStep * (Math.PI / 30));

  return (
    <group position={position} scale={scale}>
      {/* Bingkai kayu bulat */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.48, 0.48, 0.09, 32]} />
        <meshToonMaterial color="#5E422E" gradientMap={gradientMap} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.06, 1.15, 1.06]}>
        <cylinderGeometry args={[0.48, 0.48, 0.09, 32]} />
        <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
      </mesh>
      {/* Wajah jam krem */}
      <mesh position={[0, 0, 0.048]}>
        <circleGeometry args={[0.41, 32]} />
        <meshToonMaterial color="#EFE6D5" gradientMap={gradientMap} />
      </mesh>
      {/* 12 penanda jam */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.sin(a) * 0.34, Math.cos(a) * 0.34, 0.055]}
            rotation={[0, 0, -a]}
          >
            <boxGeometry args={[i % 3 === 0 ? 0.028 : 0.016, i % 3 === 0 ? 0.08 : 0.045, 0.01]} />
            <meshBasicMaterial color={OUTLINE} />
          </mesh>
        );
      })}
      {/* Jarum jam menunjuk angka 8 (20:00) */}
      <group position={[0, 0, 0.06]} rotation={[0, 0, (4 / 12) * Math.PI * 2]}>
        <mesh position={[0, -0.09, 0]}>
          <boxGeometry args={[0.036, 0.22, 0.01]} />
          <meshBasicMaterial color={OUTLINE} />
        </mesh>
      </group>
      {/* Jarum menit menunjuk angka 12 */}
      <group position={[0, 0, 0.065]} rotation={[0, 0, -0.04]}>
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[0.026, 0.3, 0.01]} />
          <meshBasicMaterial color={OUTLINE} />
        </mesh>
      </group>
      {/* Jarum detik merah berdetak setiap detik! */}
      <group position={[0, 0, 0.072]} rotation={[0, 0, secAngle]}>
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[0.014, 0.33, 0.01]} />
          <meshBasicMaterial color="#C30819" />
        </mesh>
      </group>
      <mesh position={[0, 0, 0.08]}>
        <sphereGeometry args={[0.032, 12, 12]} />
        <meshBasicMaterial color={OUTLINE} />
      </mesh>
    </group>
  );
};

/**
 * Set Kamar Kos Malam di Kota: jendela malam dengan lampu gedung kota (bokeh hangat),
 * dinding abu malam, meja belajar kayu + laptop tertutup + lampu belajar hangat.
 */
export const KosRoomSet3D: React.FC<{
  frame: number;
  showDesk?: boolean;
}> = ({ frame, showDesk = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);

  return (
    <group>
      {/* Lantai */}
      <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshToonMaterial color="#4D484E" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding belakang kamar kos */}
      <mesh position={[0, 3.0, -3.2]} receiveShadow>
        <planeGeometry args={[14, 8]} />
        <meshToonMaterial color="#585664" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding kiri */}
      <mesh position={[-3.3, 3.0, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshToonMaterial color="#4A4957" gradientMap={gradientMap} />
      </mesh>

      {/* Jendela Malam Kota */}
      <group position={[0.25, 2.55, -3.12]}>
        {/* Langit malam kota */}
        <mesh position={[0, 0, -0.04]}>
          <planeGeometry args={[3.2, 2.1]} />
          <meshBasicMaterial color="#161D33" />
        </mesh>
        {/* Siluet gedung kota */}
        {[
          { x: -1.1, w: 0.55, h: 1.25 },
          { x: -0.45, w: 0.62, h: 1.55 },
          { x: 0.35, w: 0.65, h: 1.15 },
          { x: 1.05, w: 0.58, h: 1.45 },
        ].map((b, i) => (
          <mesh key={i} position={[b.x, -1.05 + b.h / 2, -0.03]}>
            <planeGeometry args={[b.w, b.h]} />
            <meshBasicMaterial color="#1F2740" />
          </mesh>
        ))}
        {/* Lampu jendela gedung (berkelip halus) */}
        {[
          [-1.18, -0.32], [-1.02, -0.58], [-0.55, -0.05], [-0.36, -0.42],
          [-0.52, -0.72], [0.22, -0.48], [0.46, -0.68], [0.95, -0.18], [1.14, -0.52],
        ].map(([lx, ly], idx) => {
          const twinkle = 0.72 + 0.28 * Math.sin(frame * 0.05 + idx * 1.9);
          return (
            <mesh key={idx} position={[lx, ly, -0.02]}>
              <planeGeometry args={[0.1, 0.1]} />
              <meshBasicMaterial
                color={idx % 3 === 0 ? '#A8D0F0' : '#F2C96B'}
                transparent
                opacity={twinkle}
              />
            </mesh>
          );
        })}

        {/* Bingkai jendela */}
        {[
          { pos: [0, 1.08, 0.04], size: [3.4, 0.14, 0.14] },
          { pos: [0, -1.08, 0.04], size: [3.4, 0.16, 0.2] },
          { pos: [-1.62, 0, 0.04], size: [0.14, 2.26, 0.14] },
          { pos: [1.62, 0, 0.04], size: [0.14, 2.26, 0.14] },
          { pos: [0, 0, 0.04], size: [0.09, 2.14, 0.12] },
        ].map((b, idx) => (
          <group key={idx} position={b.pos as [number, number, number]}>
            <mesh>
              <boxGeometry args={b.size as [number, number, number]} />
              <meshToonMaterial color="#8F8A82" gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[1.02, 1.08, 1.08]}>
              <boxGeometry args={b.size as [number, number, number]} />
              <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Meja Kos + Laptop + Lampu Belajar */}
      {showDesk ? (
        <group position={[0, 0.56, 0.75]}>
          <mesh receiveShadow castShadow>
            <boxGeometry args={[3.4, 0.12, 1.7]} />
            <meshToonMaterial map={wood} gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.068, 0.855]}>
            <boxGeometry args={[3.42, 0.024, 0.024]} />
            <meshBasicMaterial color={OUTLINE} />
          </mesh>
          {/* Laptop tertutup di sisi kiri meja */}
          <group position={[-0.95, 0.1, 0.05]} rotation={[0, 0.25, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.78, 0.05, 0.54]} />
              <meshToonMaterial color="#8B929E" gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[1.04, 1.4, 1.04]}>
              <boxGeometry args={[0.78, 0.05, 0.54]} />
              <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
            </mesh>
          </group>
          {/* Lampu meja hangat di sisi kanan */}
          <group position={[1.1, 0.08, -0.25]}>
            <mesh position={[0, 0.04, 0]}>
              <cylinderGeometry args={[0.16, 0.19, 0.07, 18]} />
              <meshToonMaterial color="#3A3C45" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0, 0.34, 0]} rotation={[0, 0, 0.12]}>
              <cylinderGeometry args={[0.025, 0.025, 0.56, 10]} />
              <meshBasicMaterial color={OUTLINE} />
            </mesh>
            <mesh position={[-0.1, 0.6, 0]} rotation={[0, 0, -0.45]}>
              <coneGeometry args={[0.2, 0.24, 20]} />
              <meshToonMaterial color="#D6A94A" gradientMap={gradientMap} />
            </mesh>
            <pointLight position={[-0.18, 0.45, 0.2]} intensity={1.35} distance={4.5} color="#FFD28A" />
          </group>
        </group>
      ) : null}
    </group>
  );
};

/**
 * Set Ruang Tamu Kampung Malam: panel kayu hangat bawah dinding, jam dinding 20:00 berdetak,
 * jendela malam bulan sabit, meja tamu kayu + taplak tenang.
 */
export const KampungLivingRoomSet3D: React.FC<{
  frame: number;
  showTable?: boolean;
  showClock?: boolean;
  tablePhoneMode?: PhoneScreenMode;
  tablePhoneFaceDown?: boolean;
  tablePhoneEndAtFrame?: number;
}> = ({
  frame,
  showTable = true,
  showClock = true,
  tablePhoneMode,
  tablePhoneFaceDown = false,
  tablePhoneEndAtFrame = 35,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);

  return (
    <group>
      {/* Lantai keramik kampung */}
      <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshToonMaterial color="#6F5F4F" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding atas krem-taupe hangat */}
      <mesh position={[0, 3.0, -3.2]} receiveShadow>
        <planeGeometry args={[14, 8]} />
        <meshToonMaterial color="#7C736B" gradientMap={gradientMap} />
      </mesh>
      {/* Panel kayu bawah (wainscot khas rumah kampung) */}
      <mesh position={[0, 0.35, -3.14]} receiveShadow>
        <boxGeometry args={[14, 1.9, 0.08]} />
        <meshToonMaterial map={wood} gradientMap={gradientMap} />
      </mesh>
      {/* Dinding kiri */}
      <mesh position={[-3.3, 3.0, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshToonMaterial color="#655E5A" gradientMap={gradientMap} />
      </mesh>

      {/* Jendela Malam Kampung + Bulan Sabit */}
      <group position={[-0.75, 2.55, -3.12]}>
        <mesh position={[0, 0, -0.04]}>
          <planeGeometry args={[2.3, 1.95]} />
          <meshBasicMaterial color="#18223A" />
        </mesh>
        {/* Bulan hangat */}
        <mesh position={[0.55, 0.48, -0.02]}>
          <circleGeometry args={[0.18, 22]} />
          <meshBasicMaterial color="#F2E2B6" />
        </mesh>
        {/* Siluet pepohonan kampung (terklip rapi di dalam jendela) */}
        <mesh position={[-0.52, -0.94, -0.02]}>
          <circleGeometry args={[0.68, 20, 0, Math.PI]} />
          <meshBasicMaterial color="#1E3024" />
        </mesh>
        <mesh position={[0.48, -0.94, -0.02]}>
          <circleGeometry args={[0.76, 20, 0, Math.PI]} />
          <meshBasicMaterial color="#17261C" />
        </mesh>
        {/* Bingkai jendela kayu krem */}
        {[
          { pos: [0, 1.0, 0.04], size: [2.5, 0.14, 0.14] },
          { pos: [0, -1.0, 0.04], size: [2.5, 0.16, 0.2] },
          { pos: [-1.18, 0, 0.04], size: [0.14, 2.12, 0.14] },
          { pos: [1.18, 0, 0.04], size: [0.14, 2.12, 0.14] },
          { pos: [0, 0, 0.04], size: [0.09, 2.0, 0.12] },
        ].map((b, idx) => (
          <group key={idx} position={b.pos as [number, number, number]}>
            <mesh>
              <boxGeometry args={b.size as [number, number, number]} />
              <meshToonMaterial color="#D6CDAC" gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[1.02, 1.08, 1.08]}>
              <boxGeometry args={b.size as [number, number, number]} />
              <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Jam Dinding Kayu 20:00 Berdetak */}
      {showClock ? <WallClock3D position={[1.25, 2.65, -3.08]} frame={frame} /> : null}

      {/* Meja Tamu Kayu */}
      {showTable ? (
        <group position={[0, 0.56, 0.72]}>
          <mesh receiveShadow castShadow>
            <boxGeometry args={[3.3, 0.13, 1.75]} />
            <meshToonMaterial map={wood} gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.072, 0.88]}>
            <boxGeometry args={[3.32, 0.025, 0.025]} />
            <meshBasicMaterial color={OUTLINE} />
          </mesh>
          {/* Kaki meja */}
          {[
            [-1.45, -0.58, -0.72],
            [1.45, -0.58, -0.72],
            [-1.45, -0.58, 0.72],
            [1.45, -0.58, 0.72],
          ].map((lp, idx) => (
            <mesh key={idx} position={lp as [number, number, number]} castShadow>
              <boxGeometry args={[0.12, 1.16, 0.12]} />
              <meshToonMaterial map={wood} gradientMap={gradientMap} />
            </mesh>
          ))}

          {/* Smartphone tergeletak di atas meja tamu */}
          {tablePhoneMode ? (
            <Smartphone3D
              position={[0.05, 0.105, 0.04]}
              rotation={
                tablePhoneFaceDown
                  ? [Math.PI / 2, 0, 0.18]
                  : [-Math.PI / 2, 0, -0.14]
              }
              scale={0.56}
              screenMode={tablePhoneMode}
              frame={frame}
              endAtFrame={tablePhoneEndAtFrame}
            />
          ) : null}
        </group>
      ) : null}
    </group>
  );
};
