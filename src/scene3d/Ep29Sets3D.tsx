import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#1E2228';

const ToonBox29: React.FC<{
  args: [number, number, number];
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  castShadow?: boolean;
  receiveShadow?: boolean;
  outline?: boolean;
  map?: THREE.Texture;
}> = ({
  args,
  color,
  position,
  rotation,
  castShadow = true,
  receiveShadow = true,
  outline = false,
  map,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow={castShadow} receiveShadow={receiveShadow}>
        <boxGeometry args={args} />
        <meshToonMaterial color={color} map={map} gradientMap={gradientMap} />
      </mesh>
      {outline ? (
        <mesh scale={[1.022, 1.022, 1.022]}>
          <boxGeometry args={args} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
      ) : null}
    </group>
  );
};

/**
 * SET 1: KELAS SMA SORE NOSTALGIA (Shot 1 & 2)
 * Papan tulis hijau dengan tulisan kapur "SUKSES LULUS & KULIAH 2016",
 * bangku kayu dua dudukan, jendela cahaya emas sore khas SMA Indonesia.
 */
export const KelasSMASoreSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  const boardTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 384;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#244A3A';
      ctx.fillRect(0, 0, 768, 384);
      // Debu kapur tipis
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.fillRect(40, 40, 688, 304);
      ctx.fillStyle = 'rgba(246, 248, 240, 0.92)';
      ctx.font = 'bold 40px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('XII IPA 2 — ANGKATAN 2016', 384, 118);
      ctx.fillStyle = 'rgba(255, 224, 138, 0.95)';
      ctx.font = 'italic 34px Georgia, serif';
      ctx.fillText('"Sukses Lulus & Kuliah Bareng!"', 384, 188);
      ctx.strokeStyle = 'rgba(246,248,240,0.45)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(150, 228);
      ctx.lineTo(618, 228);
      ctx.stroke();
      ctx.fillStyle = 'rgba(235, 242, 232, 0.72)';
      ctx.font = '24px monospace';
      ctx.fillText('Raka  •  Bagas  •  Dito  •  Sahabat Selamanya', 384, 286);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const dustShift = Math.sin(frame * 0.025) * 0.06;

  return (
    <group>
      {/* Lantai keramik kelas putih-krem */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7.2, 7.2]} />
        <meshToonMaterial color="#DDD6C7" gradientMap={gradientMap} />
      </mesh>
      {/* Plafon kelas */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.1, 0]}>
        <planeGeometry args={[7.2, 7.2]} />
        <meshToonMaterial color="#EAE5D9" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding depan (papan tulis hijau di z = -2.4) */}
      <ToonBox29 args={[7.2, 3.1, 0.14]} color="#EDE7D6" position={[0, 1.55, -2.4]} castShadow={false} />
      <ToonBox29 args={[7.2, 1.05, 0.15]} color="#C8D2C6" position={[0, 0.52, -2.39]} castShadow={false} />

      {/* Papan Tulis Hijau + Bingkai Kayu */}
      <group position={[0, 1.65, -2.31]}>
        <ToonBox29 args={[3.35, 1.48, 0.06]} color="#6E492C" map={woodTex} position={[0, 0, 0]} outline />
        <mesh position={[0, 0, 0.036]}>
          <planeGeometry args={[3.15, 1.32]} />
          <meshBasicMaterial map={boardTex} />
        </mesh>
        {/* Tempat kapur */}
        <ToonBox29 args={[2.8, 0.06, 0.12]} color="#5C3B22" position={[0, -0.74, 0.06]} />
      </group>

      {/* Lambang bingkai kelas & jam dinding di atas papan tulis */}
      <ToonBox29 args={[0.38, 0.44, 0.04]} color="#5C3B22" position={[0, 2.66, -2.31]} />
      <mesh position={[0, 2.66, -2.285]}>
        <planeGeometry args={[0.3, 0.36]} />
        <meshBasicMaterial color="#D9B24C" />
      </mesh>

      {/* Dinding kanan dengan jendela sinar emas sore */}
      <ToonBox29 args={[0.14, 3.1, 7.2]} color="#EDE7D6" position={[3.35, 1.55, 0.6]} castShadow={false} />
      <group position={[3.26, 1.72, -0.25]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[3.4, 1.35]} />
          <meshBasicMaterial color="#FFE7AE" />
        </mesh>
        {[-1.1, 0, 1.1].map((mx, i) => (
          <ToonBox29 key={i} args={[0.07, 1.4, 0.08]} color="#68452A" position={[mx, 0, 0.04]} />
        ))}
        <ToonBox29 args={[3.5, 0.08, 0.08]} color="#68452A" position={[0, 0.68, 0.04]} />
        <ToonBox29 args={[3.5, 0.08, 0.08]} color="#68452A" position={[0, -0.68, 0.04]} />
      </group>
      {/* Dinding kiri */}
      <ToonBox29 args={[0.14, 3.1, 7.2]} color="#E6DFCE" position={[-3.35, 1.55, 0.6]} castShadow={false} />

      {/* Berkas sinar emas sore masuk jendela kelas */}
      <mesh position={[1.4 + dustShift, 1.4, -0.25]} rotation={[0, 0, 0.52]}>
        <planeGeometry args={[2.8, 1.4]} />
        <meshBasicMaterial color="#FFE29A" transparent opacity={0.14} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>

      {/* === BANGKU SEBANGKU UTAMA RAKA & BAGAS (z = -0.35) === */}
      <group position={[0, 0, -0.35]}>
        {/* Meja kayu panjang untuk 2 siswa */}
        <ToonBox29 args={[1.56, 0.07, 0.62]} color="#8C5F38" map={woodTex} position={[0, 0.74, 0]} outline />
        <ToonBox29 args={[1.48, 0.14, 0.5]} color="#744C2A" position={[0, 0.64, -0.02]} />
        {[-0.7, 0.7].map((lx) =>
          [-0.25, 0.25].map((lz) => (
            <ToonBox29 key={`${lx}_${lz}`} args={[0.06, 0.72, 0.06]} color="#5C3B21" position={[lx, 0.36, lz]} />
          )),
        )}
        {/* Buku tulis & kotak pensil di atas meja */}
        <ToonBox29 args={[0.26, 0.03, 0.34]} color="#2F6690" position={[-0.38, 0.79, 0.04]} rotation={[0, 0.12, 0]} />
        <ToonBox29 args={[0.26, 0.03, 0.34]} color="#C85A3B" position={[0.34, 0.79, 0.02]} rotation={[0, -0.15, 0]} />
        <ToonBox29 args={[0.18, 0.04, 0.07]} color="#354656" position={[0.02, 0.795, -0.12]} />
      </group>

      {/* Dua kursi kayu sekolah di belakang meja utama (menghadap +Z ke kamera sehingga papan tulis tampak di belakang mereka!) */}
      {[-0.36, 0.38].map((cx, ci) => (
        <group key={ci} position={[cx, 0, -0.88]}>
          <ToonBox29 args={[0.46, 0.055, 0.44]} color="#825632" map={woodTex} position={[0, 0.44, 0]} outline />
          <ToonBox29 args={[0.46, 0.38, 0.055]} color="#825632" map={woodTex} position={[0, 0.66, -0.2]} outline />
          {[-0.19, 0.19].map((kx) =>
            [-0.18, 0.18].map((kz) => (
              <ToonBox29 key={`${kx}_${kz}`} args={[0.048, 0.44, 0.048]} color="#5C3B21" position={[kx, 0.22, kz]} />
            )),
          )}
        </group>
      ))}

      {/* Barisan meja belakang dekoratif untuk kedalaman kelas */}
      {[-1.95, 1.95].map((dx, di) => (
        <group key={di} position={[dx, 0, -0.55]}>
          <ToonBox29 args={[1.25, 0.06, 0.56]} color="#825632" position={[0, 0.74, 0]} />
          <ToonBox29 args={[0.06, 0.72, 0.06]} color="#5C3B21" position={[-0.56, 0.36, 0.22]} />
          <ToonBox29 args={[0.06, 0.72, 0.06]} color="#5C3B21" position={[0.56, 0.36, 0.22]} />
        </group>
      ))}
    </group>
  );
};

/**
 * SET 2: MACRO LAYAR HP — CHAT CENTANG SATU BERTAHUN-TAHUN (Shots 3 & 9)
 * Tampilan pesan WhatsApp ke "Bagas (SMA)" dari 2016 sampai 2022 semua cuma centang satu abu-abu.
 */
export const LayarHPChatCentangSatuMacroSet3D: React.FC<{
  frame: number;
  highlightEnd?: boolean;
}> = ({ frame, highlightEnd = false }) => {
  const screenTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1520;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Latar chat gelap elegan (mudah dibaca, kontras emosional!)
      ctx.fillStyle = '#0F181E';
      ctx.fillRect(0, 0, 900, 1520);

      // Pola titik wallpaper chat sangat halus
      ctx.fillStyle = 'rgba(255,255,255,0.025)';
      for (let y = 180; y < 1400; y += 64) {
        for (let x = 40; x < 880; x += 64) {
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Header bar WhatsApp-style
      ctx.fillStyle = '#1B2832';
      ctx.fillRect(0, 0, 900, 168);
      // Avatar inisial B
      ctx.fillStyle = '#4B657A';
      ctx.beginPath();
      ctx.arc(96, 92, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#EBF2F7';
      ctx.font = 'bold 44px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('B', 96, 107);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 40px sans-serif';
      ctx.fillText('Bagas (SMA)', 168, 86);
      ctx.fillStyle = '#8FA4B2';
      ctx.font = '26px sans-serif';
      ctx.fillText('Terakhir dilihat lama sekali', 168, 128);

      const drawDatePill = (y: number, label: string) => {
        ctx.fillStyle = '#1E2C36';
        ctx.beginPath();
        ctx.roundRect(300, y, 300, 48, 22);
        ctx.fill();
        ctx.fillStyle = '#9FB2BF';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(label, 450, y + 32);
        ctx.textAlign = 'left';
      };

      const drawRightBubble = (y: number, lines: string[], timeText: string, highlight = false) => {
        const h = 58 + lines.length * 42;
        const bx = 175;
        const bw = 685;
        ctx.fillStyle = highlight ? '#165246' : '#0E4A3E';
        ctx.beginPath();
        ctx.roundRect(bx, y, bw, h, 24);
        ctx.fill();
        if (highlight) {
          ctx.strokeStyle = '#6BD4B5';
          ctx.lineWidth = 3;
          ctx.stroke();
        }
        ctx.fillStyle = '#F2F7F5';
        ctx.font = '32px sans-serif';
        lines.forEach((ln, i) => {
          ctx.fillText(ln, bx + 28, y + 48 + i * 42);
        });
        // Jam + CENTANG SATU ABU-ABU (✓)
        ctx.fillStyle = '#9BB5AE';
        ctx.font = '24px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`${timeText}   ✓`, bx + bw - 26, y + h - 18);
        ctx.textAlign = 'left';
      };

      drawDatePill(205, '14 JUNI 2016');
      drawRightBubble(272, ['Gas, jadi daftar kuliah', 'bareng kan minggu depan?'], '16.12');

      drawDatePill(465, '3 MARET 2017');
      drawRightBubble(532, ['Bro, apa kabar? Kok nggak', 'pernah bales chat lagi sih?'], '20.41');

      drawDatePill(725, '19 AGUSTUS 2019');
      drawRightBubble(792, ['Gas, lo masih pakai nomor', 'ini nggak? Kangen ngumpul...'], '19.05');

      drawDatePill(985, '12 NOVEMBER 2022');
      drawRightBubble(
        1052,
        ['Yaudah deh Gas, kalau lo', 'emang udah lupa sama gue...'],
        '21.18',
        highlightEnd,
      );

      // Banner bawah: 10 tahun cuma centang satu
      ctx.fillStyle = '#202E38';
      ctx.beginPath();
      ctx.roundRect(68, 1268, 764, 112, 24);
      ctx.fill();
      ctx.fillStyle = '#E5B869';
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✓  Centang satu — Pesan tidak pernah terkirim', 450, 1316);
      ctx.fillStyle = '#9BAEB8';
      ctx.font = '24px sans-serif';
      ctx.fillText('Nomor lama tidak lagi aktif sejak Juni 2016', 450, 1354);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [highlightEnd]);

  const subtleGlow = 0.92 + Math.sin(frame * 0.08) * 0.04;

  return (
    <group>
      {/* Latar gelap lembut bokeh belakang HP */}
      <mesh position={[0, 0, -0.35]}>
        <planeGeometry args={[8, 8]} />
        <meshBasicMaterial color="#11161C" />
      </mesh>
      {/* Rangka bodi smartphone ramping */}
      <ToonBox29 args={[1.52, 2.54, 0.1]} color="#1D2228" position={[0, 0, -0.04]} outline />
      {/* Layar HP menyala tajam */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[1.38, 2.34]} />
        <meshBasicMaterial map={screenTex} opacity={subtleGlow} transparent />
      </mesh>
    </group>
  );
};

/**
 * SET 3: AULA REUNI AKBAR SMA 10 TAHUN (Shots 4, 5, 6, 8)
 * Lampu string-light hangat menggantung, spanduk emas "REUNI AKBAR SMA • 10 TAHUN",
 * meja jamuan berkain krem, kursi tamu, suasana malam reuni hangat penuh nostalgia.
 */
export const AulaReuniSMA10TahunSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  const bannerTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#1C2E45';
      ctx.fillRect(0, 0, 1024, 256);
      ctx.strokeStyle = '#E6B95E';
      ctx.lineWidth = 8;
      ctx.strokeRect(14, 14, 996, 228);
      ctx.fillStyle = '#F5D07E';
      ctx.font = 'bold 58px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('REUNI AKBAR SMA • 10 TAHUN', 512, 122);
      ctx.fillStyle = '#E4ECF4';
      ctx.font = 'italic 34px Georgia, serif';
      ctx.fillText('Angkatan 2016 — Temu Kangen Sahabat Lama', 512, 186);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const twinkle = 0.85 + Math.sin(frame * 0.12) * 0.15;

  return (
    <group>
      {/* Lantai aula keramik krem-hangat */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[9, 9]} />
        <meshToonMaterial color="#423C38" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding belakang aula biru-abu elegan */}
      <ToonBox29 args={[9, 3.8, 0.16]} color="#2A3442" position={[0, 1.9, -2.8]} castShadow={false} />
      {/* Dinding kiri & kanan */}
      <ToonBox29 args={[0.16, 3.8, 9]} color="#252E3A" position={[-4.2, 1.9, 0.5]} castShadow={false} />
      <ToonBox29 args={[0.16, 3.8, 9]} color="#252E3A" position={[4.2, 1.9, 0.5]} castShadow={false} />

      {/* Spanduk Utama Reuni Akbar SMA (proporsional 9:16 agar terbaca penuh kiri–kanan!) */}
      <mesh position={[0, 2.28, -2.68]}>
        <planeGeometry args={[2.55, 0.72]} />
        <meshBasicMaterial map={bannerTex} />
      </mesh>

      {/* Untaian lampu string-light kuning emas melintang di atas aula */}
      {[-1.6, -1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2, 1.6].map((lx, i) => {
        const sag = Math.cos((lx / 1.6) * (Math.PI / 2)) * -0.18;
        return (
          <mesh key={i} position={[lx, 2.86 + sag, -1.75]}>
            <sphereGeometry args={[0.052, 10, 10]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? '#FFE299' : '#FFD070'}
              transparent
              opacity={twinkle}
            />
          </mesh>
        );
      })}
      <pointLight position={[0, 2.5, 0.4]} intensity={1.1} distance={8.5} color="#FFE0A6" />

      {/* Meja jamuan bundar sudut tempat Raka & Dito mengobrol (x = 0, z = -0.35) */}
      <group position={[0, 0, -0.35]}>
        <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.72, 0.72, 0.06, 24]} />
          <meshToonMaterial color="#ECE3D2" gradientMap={gradientMap} />
        </mesh>
        {/* Taplak jatuh rapi */}
        <mesh position={[0, 0.4, 0]} receiveShadow>
          <cylinderGeometry args={[0.7, 0.74, 0.66, 24]} />
          <meshToonMaterial color="#DDD2BE" gradientMap={gradientMap} />
        </mesh>
        {/* 2 Gelas minuman hangat + vas bunga kecil di tengah */}
        <mesh position={[-0.28, 0.84, 0.14]}>
          <cylinderGeometry args={[0.042, 0.034, 0.12, 12]} />
          <meshToonMaterial color="#D69244" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.28, 0.84, 0.12]}>
          <cylinderGeometry args={[0.042, 0.034, 0.12, 12]} />
          <meshToonMaterial color="#D69244" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.85, -0.05]}>
          <cylinderGeometry args={[0.055, 0.045, 0.16, 12]} />
          <meshToonMaterial color="#F2ECE2" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.96, -0.05]}>
          <sphereGeometry args={[0.085, 10, 10]} />
          <meshToonMaterial color="#E69B6A" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Kursi tamu kanan & kiri */}
      {[-0.86, 0.86].map((cx, idx) => (
        <group key={idx} position={[cx, 0, -0.35]} rotation={[0, idx === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
          <ToonBox29 args={[0.46, 0.06, 0.46]} color="#5C4434" position={[0, 0.44, 0]} />
          <ToonBox29 args={[0.46, 0.44, 0.06]} color="#5C4434" position={[0, 0.68, -0.2]} />
        </group>
      ))}

      {/* Meja tamu latar belakang kiri & kanan (memberi suasana aula ramai tapi fokus di Raka & Dito) */}
      {[-2.35, 2.35].map((tx, ti) => (
        <group key={ti} position={[tx, 0, -1.75]}>
          <mesh position={[0, 0.42, 0]}>
            <cylinderGeometry args={[0.62, 0.66, 0.72, 18]} />
            <meshToonMaterial color="#C8BEA9" gradientMap={gradientMap} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * SET 4: SUDUT GUDANG / TOKO KERJA SERABUTAN BAGAS DI SENJA (Shot 7 — Flashback)
 * Lampu neon/jalan kuning redup, tumpukan dus kardus berat & galon, kontras tajam dengan gemerlap reuni!
 */
export const GudangKerjaSenjaBagasSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  return (
    <group>
      {/* Lantai semen abu gudang/emperan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 8]} />
        <meshToonMaterial color="#585E64" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding belakang rolling door gudang/toko */}
      <ToonBox29 args={[7.5, 3.4, 0.16]} color="#49525C" position={[0, 1.7, -2.1]} castShadow={false} />
      {/* Garis-garis horizontal rolling door */}
      {[0.4, 0.85, 1.3, 1.75, 2.2, 2.65].map((ry, i) => (
        <ToonBox29 key={i} args={[4.4, 0.035, 0.04]} color="#384048" position={[0, ry, -2.0]} castShadow={false} />
      ))}

      {/* Lampu gantung kuning redup sore/malam */}
      <mesh position={[0, 2.55, -0.6]}>
        <sphereGeometry args={[0.09, 12, 10]} />
        <meshBasicMaterial color="#FFE19A" />
      </mesh>
      <pointLight position={[0, 2.45, -0.5]} intensity={1.25} distance={6.5} color="#FFD284" />

      {/* Tumpukan dus kardus berat & galon air di kiri dan kanan */}
      <group position={[-1.45, 0, -1.15]}>
        <ToonBox29 args={[0.68, 0.56, 0.56]} color="#A87E51" position={[0, 0.28, 0]} outline />
        <ToonBox29 args={[0.62, 0.52, 0.52]} color="#997146" position={[0.06, 0.82, 0]} rotation={[0, 0.12, 0]} outline />
        <ToonBox29 args={[0.56, 0.44, 0.48]} color="#B2885A" position={[-0.04, 1.3, 0]} rotation={[0, -0.08, 0]} outline />
      </group>
      <group position={[1.45, 0, -1.25]}>
        <ToonBox29 args={[0.66, 0.54, 0.54]} color="#A0774B" position={[0, 0.27, 0]} outline />
        {/* 2 Galon air biru di sebelah dus */}
        <mesh position={[-0.58, 0.28, 0.15]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.48, 16]} />
          <meshToonMaterial color="#4C96C8" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[-0.22, 0.28, 0.22]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.48, 16]} />
          <meshToonMaterial color="#4C96C8" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Sedikit uap/debu halus diterpa lampu kuning */}
      {[0, 1, 2].map((d) => {
        const dx = -0.6 + d * 0.6 + Math.sin(frame * 0.03 + d) * 0.12;
        return (
          <mesh key={d} position={[dx, 1.7 + d * 0.15, -0.6]}>
            <sphereGeometry args={[0.018, 6, 6]} />
            <meshBasicMaterial color="#FFE6A8" transparent opacity={0.35} />
          </mesh>
        );
      })}
    </group>
  );
};
