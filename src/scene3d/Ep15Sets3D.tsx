import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#221814';

const ToonBox15: React.FC<{
  args: [number, number, number];
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  castShadow?: boolean;
  receiveShadow?: boolean;
  outline?: boolean;
}> = ({
  args,
  color,
  position,
  rotation,
  castShadow = true,
  receiveShadow = true,
  outline = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow={castShadow} receiveShadow={receiveShadow}>
        <boxGeometry args={args} />
        <meshToonMaterial color={color} gradientMap={gradientMap} />
      </mesh>
      {outline ? (
        <mesh scale={[1.03, 1.03, 1.03]}>
          <boxGeometry args={args} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
      ) : null}
    </group>
  );
};

export type KakekPhoneScreenMode =
  | 'noteFocus'
  | 'galleryFolder'
  | 'unsentDraft'
  | 'sentDelivered';

/**
 * SET 1: RUANG TAMU SORE RUMAH KAKEK (Shots 1, 2, 3, 4, 5)
 * Dua kursi kayu berdampingan + meja tamu rendah + jendela cahaya sore hangat.
 */
export const RuangTamuKakekSoreSet3D: React.FC<{
  frame: number;
  phoneClosedOnTable?: boolean;
}> = ({ phoneClosedOnTable = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  const renderChair = (cx: number, rotY: number) => (
    <group position={[cx, 0, -0.18]} rotation={[0, rotY, 0]}>
      {/* Dudukan kursi tepat y = 0.44 */}
      <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.52, 0.05, 0.5]} />
        <meshToonMaterial map={woodTex} color="#7A5033" gradientMap={gradientMap} />
      </mesh>
      {/* Sandaran punggung */}
      <ToonBox15 args={[0.52, 0.52, 0.05]} color="#68432A" position={[0, 0.7, -0.22]} outline />
      {/* Sandaran tangan kiri & kanan */}
      <ToonBox15 args={[0.05, 0.04, 0.46]} color="#68432A" position={[-0.24, 0.58, 0]} />
      <ToonBox15 args={[0.05, 0.04, 0.46]} color="#68432A" position={[0.24, 0.58, 0]} />
      {/* 4 kaki kursi */}
      {[
        [-0.21, -0.2],
        [0.21, -0.2],
        [-0.21, 0.2],
        [0.21, 0.2],
      ].map(([lx, lz], i) => (
        <ToonBox15 key={i} args={[0.05, 0.42, 0.05]} color="#5C3B24" position={[lx, 0.21, lz]} />
      ))}
    </group>
  );

  return (
    <group>
      {/* Lantai keramik krem hangat */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6.8, 6.2]} />
        <meshToonMaterial color="#D5C8B2" gradientMap={gradientMap} />
      </mesh>
      {/* Karpet tenun hangat */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0.15]} receiveShadow>
        <planeGeometry args={[2.5, 1.8]} />
        <meshToonMaterial color="#8E674E" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding belakang & kiri */}
      <ToonBox15 args={[6.8, 3.6, 0.18]} color="#EAE0CC" position={[0, 1.8, -1.55]} />
      <ToonBox15 args={[6.8, 0.55, 0.2]} color="#8C7761" position={[0, 0.28, -1.54]} />
      <ToonBox15 args={[0.18, 3.6, 6.2]} color="#E2D5BE" position={[-2.35, 1.8, 0.4]} />

      {/* Jendela Kayu Jalusi Sore di Kiri + Cahaya Keemasan */}
      <group position={[-2.24, 1.56, -0.25]} rotation={[0, Math.PI / 2, 0]}>
        <ToonBox15 args={[1.35, 1.35, 0.08]} color="#5C3E28" />
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.18, 1.18]} />
          <meshBasicMaterial color="#FFF1C9" />
        </mesh>
      </group>
      <pointLight position={[-1.4, 2.2, 0.2]} intensity={1.45} distance={6.5} color="#FFE0A3" />

      {/* Bingkai Foto Masa Kecil Cucu & Kakek di Dinding Belakang */}
      <group position={[0, 1.72, -1.44]}>
        <ToonBox15 args={[0.56, 0.44, 0.04]} color="#5B3D28" outline />
        <mesh position={[0, 0, 0.024]}>
          <planeGeometry args={[0.46, 0.34]} />
          <meshBasicMaterial color="#EFE3CC" />
        </mesh>
        <mesh position={[-0.08, -0.02, 0.028]}>
          <circleGeometry args={[0.046, 12]} />
          <meshBasicMaterial color="#8B7C6E" />
        </mesh>
        <mesh position={[0.08, -0.06, 0.028]}>
          <circleGeometry args={[0.034, 12]} />
          <meshBasicMaterial color="#A87E5E" />
        </mesh>
      </group>

      {/* Kursi Kakek (kiri) & Kursi Cucu (kanan) */}
      {renderChair(-0.42, 0.22)}
      {renderChair(0.42, -0.22)}

      {/* Meja Tamu Kayu Rendah di Depan */}
      <group position={[0, 0, 0.56]}>
        <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.05, 0.05, 0.54]} />
          <meshToonMaterial map={woodTex} color="#784E32" gradientMap={gradientMap} />
        </mesh>
        {[
          [-0.46, -0.21],
          [0.46, -0.21],
          [-0.46, 0.21],
          [0.46, 0.21],
        ].map(([tx, tz], i) => (
          <ToonBox15 key={i} args={[0.048, 0.4, 0.048]} color="#5E3C25" position={[tx, 0.2, tz]} />
        ))}
        {/* Dua cangkir teh hangat */}
        <mesh position={[-0.32, 0.49, 0.04]} castShadow>
          <cylinderGeometry args={[0.042, 0.036, 0.095, 12]} />
          <meshToonMaterial color="#EAE2D3" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.32, 0.49, -0.04]} castShadow>
          <cylinderGeometry args={[0.042, 0.036, 0.095, 12]} />
          <meshToonMaterial color="#EAE2D3" gradientMap={gradientMap} />
        </mesh>

        {/* HP Flip-Case Kakek tergeletak tertutup di meja (Shot 5) */}
        {phoneClosedOnTable ? (
          <ToonBox15
            args={[0.1, 0.024, 0.17]}
            color="#583822"
            position={[-0.1, 0.458, -0.02]}
            rotation={[0, 0.28, 0]}
            outline
          />
        ) : null}
      </group>
    </group>
  );
};

/**
 * SET 2: KAMAR RAWAT RUMAH SAKIT KAKEK (Shots 6, 10, 11, 12)
 * Ranjang rumah sakit dengan Kakek berbaring tenang di bawah selimut, tiang infus, monitor detak lembut,
 * dan kursi penunggu di samping ranjang.
 */
export const KamarRumahSakitKakekSet3D: React.FC<{
  frame: number;
  handTwitchWarm?: boolean;
}> = ({ frame, handTwitchWarm = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  const fingerMove = handTwitchWarm ? Math.sin(frame * 0.12) * 0.015 : 0;

  return (
    <group>
      {/* Lantai bersih kamar RS */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6.4, 6.0]} />
        <meshToonMaterial color="#C8D0CC" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding krem-hijau medis menenangkan */}
      <ToonBox15 args={[6.4, 3.6, 0.18]} color="#DCE3DF" position={[0, 1.8, -1.62]} />
      <ToonBox15 args={[6.4, 0.95, 0.2]} color="#B6C4BE" position={[0, 0.48, -1.6]} />
      {/* Jendela senja lembut di kanan belakang */}
      <group position={[1.45, 1.72, -1.5]}>
        <ToonBox15 args={[1.18, 1.24, 0.06]} color="#9BA8A3" />
        <mesh position={[0, 0, 0.032]}>
          <planeGeometry args={[1.04, 1.1]} />
          <meshBasicMaterial color="#FAD9A8" transparent opacity={0.78} />
        </mesh>
      </group>

      {/* Tiang Infus Medis (IV Stand) di sisi kiri ranjang */}
      <group position={[-1.28, 0, -0.68]}>
        <mesh position={[0, 0.92, 0]} castShadow>
          <cylinderGeometry args={[0.016, 0.018, 1.84, 10]} />
          <meshToonMaterial color="#CFD7DE" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.14, 1.82, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.01, 0.01, 0.28, 8]} />
          <meshToonMaterial color="#CFD7DE" gradientMap={gradientMap} />
        </mesh>
        {/* Kantung cairan infus bening */}
        <mesh position={[0.24, 1.66, 0]}>
          <boxGeometry args={[0.09, 0.19, 0.04]} />
          <meshBasicMaterial color="#DCEEFF" transparent opacity={0.78} />
        </mesh>
        {/* Kaki roda tiang infus */}
        <ToonBox15 args={[0.38, 0.03, 0.04]} color="#9AA5B0" position={[0, 0.03, 0]} />
        <ToonBox15 args={[0.04, 0.03, 0.38]} color="#9AA5B0" position={[0, 0.03, 0]} />
      </group>

      {/* Monitor Medis Kecil di Dinding Belakang */}
      <group position={[0.32, 1.56, -1.48]}>
        <ToonBox15 args={[0.36, 0.26, 0.08]} color="#E4E9EC" outline />
        <mesh position={[0, 0, 0.042]}>
          <planeGeometry args={[0.29, 0.19]} />
          <meshBasicMaterial color="#132421" />
        </mesh>
        {/* Garis hijau detak jantung stabil */}
        <mesh position={[0, 0.01, 0.045]}>
          <boxGeometry args={[0.24, 0.012, 0.004]} />
          <meshBasicMaterial color="#4CE08A" />
        </mesh>
      </group>

      {/* Ranjang Rumah Sakit + Kakek Berbaring Tenang */}
      <group position={[-0.58, 0, -0.22]}>
        {/* Rangka ranjang putih-biru medis */}
        <ToonBox15 args={[1.18, 0.16, 1.95]} color="#D6DFE3" position={[0, 0.44, 0]} outline />
        <ToonBox15 args={[1.18, 0.56, 0.08]} color="#7A9BB5" position={[0, 0.72, -0.95]} outline />
        {[
          [-0.52, -0.86],
          [0.52, -0.86],
          [-0.52, 0.86],
          [0.52, 0.86],
        ].map(([bx, bz], idx) => (
          <ToonBox15 key={idx} args={[0.06, 0.42, 0.06]} color="#96A4AE" position={[bx, 0.21, bz]} />
        ))}
        {/* Kasur putih & bantal miring */}
        <ToonBox15 args={[1.12, 0.16, 1.86]} color="#F7F9FA" position={[0, 0.58, 0]} />
        <ToonBox15
          args={[0.58, 0.14, 0.38]}
          color="#FFFFFF"
          position={[0, 0.72, -0.66]}
          rotation={[0.24, 0, 0]}
          outline
        />

        {/* Tubuh Kakek di bawah selimut medis biru muda */}
        <ToonBox15 args={[0.88, 0.24, 1.24]} color="#8FB5CF" position={[0, 0.72, 0.18]} outline />
        {/* Bahu piyama krem Kakek */}
        <mesh position={[0, 0.76, -0.4]} scale={[1.15, 0.65, 0.85]} castShadow>
          <sphereGeometry args={[0.21, 16, 12]} />
          <meshToonMaterial color="#D8CFC0" gradientMap={gradientMap} />
        </mesh>
        {/* Kepala Kakek berambut perak tidur tenang di atas bantal */}
        <group position={[0, 0.85, -0.62]} rotation={[-0.32, 0.18, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.175, 22, 18]} />
            <meshToonMaterial color="#C8926A" gradientMap={gradientMap} />
          </mesh>
          {/* Rambut perak Kakek */}
          <mesh position={[0, 0.06, -0.02]} scale={[1.04, 0.78, 1.04]}>
            <sphereGeometry args={[0.176, 18, 14]} />
            <meshToonMaterial color="#B2ADA6" gradientMap={gradientMap} />
          </mesh>
          {/* Mata terpejam damai & kumis tipis perak */}
          <mesh position={[-0.055, 0.02, 0.168]}>
            <boxGeometry args={[0.042, 0.01, 0.01]} />
            <meshBasicMaterial color="#3A2F2A" />
          </mesh>
          <mesh position={[0.055, 0.02, 0.168]}>
            <boxGeometry args={[0.042, 0.01, 0.01]} />
            <meshBasicMaterial color="#3A2F2A" />
          </mesh>
          <mesh position={[0, -0.042, 0.168]}>
            <boxGeometry args={[0.06, 0.014, 0.01]} />
            <meshBasicMaterial color="#8F8A84" />
          </mesh>
        </group>

        {/* Tangan kanan Kakek di tepi kanan kasur (agar cucu bisa menggenggamnya!) */}
        <group position={[0.42, 0.69 + fingerMove, 0.16]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.04, 0.1, 8, 12]} />
            <meshToonMaterial color="#C8926A" gradientMap={gradientMap} />
          </mesh>
        </group>
      </group>

      {/* Kursi Penunggu Rumah Sakit di sisi kanan ranjang (seat y = 0.44) */}
      <group position={[0.38, 0, 0.02]} rotation={[0, -Math.PI / 2, 0]}>
        <ToonBox15 args={[0.46, 0.05, 0.46]} color="#5C748A" position={[0, 0.43, 0]} />
        <ToonBox15 args={[0.46, 0.44, 0.05]} color="#4B6073" position={[0, 0.66, -0.2]} />
        {[
          [-0.19, -0.19],
          [0.19, -0.19],
          [-0.19, 0.19],
          [0.19, 0.19],
        ].map(([kx, kz], i) => (
          <ToonBox15 key={i} args={[0.04, 0.42, 0.04]} color="#8C99A6" position={[kx, 0.21, kz]} />
        ))}
      </group>

      {/* Cahaya hangat senja di atas ranjang */}
      <pointLight position={[0.3, 2.2, 0.8]} intensity={1.55} distance={6.5} color="#FFE2AE" />
    </group>
  );
};

/**
 * SET 3: MACRO HP FLIP-CASE KAKEK — CATATAN TANGAN, GALERI 148 FOTO CUCU, & DRAFT WA (Shots 7, 8, 9, 11)
 */
export const LayarHPKakekMacroSet3D: React.FC<{
  frame: number;
  screenMode: KakekPhoneScreenMode;
}> = ({ frame, screenMode }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  // Tekstur Kertas Catatan Tulisan Tangan Kakek di sisi kiri Flip-Case
  const noteTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 420;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#F7EED6';
      ctx.fillRect(0, 0, 420, 640);

      // Garis buku tulis biru tipis
      ctx.strokeStyle = 'rgba(110, 150, 195, 0.35)';
      ctx.lineWidth = 2;
      for (let y = 80; y < 610; y += 52) {
        ctx.beginPath();
        ctx.moveTo(20, y);
        ctx.lineTo(400, y);
        ctx.stroke();
      }

      // Tulisan tangan Kakek agak miring/bergetar
      ctx.fillStyle = '#263248';
      ctx.font = 'bold 25px serif';
      ctx.fillText('CARA KIRIM FOTO WA:', 28, 72);

      ctx.font = 'italic 24px serif';
      ctx.fillText('1. Pencet gambar hijau', 28, 142);
      ctx.fillText('2. Cari nama:', 28, 196);
      ctx.font = 'bold italic 25px serif';
      ctx.fillStyle = '#8B2E24';
      ctx.fillText('   "Cucu Kesayangan"', 28, 246);

      ctx.fillStyle = '#263248';
      ctx.font = 'italic 24px serif';
      ctx.fillText('3. Pencet klip kertas', 28, 308);
      ctx.fillText('4. Pilih foto di Galeri', 28, 362);
      ctx.fillText('5. Ketik pesan dulu', 28, 416);
      ctx.fillText('6. Pencet panah kanan', 28, 470);
      ctx.font = 'italic 20px serif';
      ctx.fillStyle = '#6B655B';
      ctx.fillText('(jangan tanya pas cucu capek)', 26, 552);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Tekstur Layar Smartphone di sisi kanan sesuai screenMode
  const phoneTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 820;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      if (screenMode === 'noteFocus') {
        // Lockscreen sederhana hangat
        ctx.fillStyle = '#1E2D3D';
        ctx.fillRect(0, 0, 480, 820);
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = 'bold 84px sans-serif';
        ctx.fillText('17:42', 240, 210);
        ctx.font = '24px sans-serif';
        ctx.fillStyle = '#CBD8E6';
        ctx.fillText('Kamis, Rumah Sakit', 240, 255);
      } else if (screenMode === 'galleryFolder') {
        // Layar Galeri HP Kakek: Album "Foto Cucu (148)"
        ctx.fillStyle = '#F7F8FA';
        ctx.fillRect(0, 0, 480, 820);
        // Header bar
        ctx.fillStyle = '#243447';
        ctx.fillRect(0, 0, 480, 96);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('←  Foto Cucu (148)', 28, 60);

        // Grid 3x4 foto tangkapan layar status WA si cucu
        const bgCols = [
          '#D8E6F3', '#EDE0CE', '#D6E8DC',
          '#EAE2F2', '#F2DFCE', '#D4E6EC',
          '#E5EBD6', '#EFE4D4', '#DCE4F2',
          '#EADAD6', '#D8ECE6', '#F0E6D2',
        ];
        let idx = 0;
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 3; c++) {
            const x = 16 + c * 152;
            const y = 114 + r * 170;
            ctx.fillStyle = bgCols[idx % bgCols.length];
            ctx.fillRect(x, y, 140, 156);
            // Bar status WA kecil di atas tiap foto bukti di-screenshot Kakek!
            ctx.fillStyle = 'rgba(20,25,32,0.65)';
            ctx.fillRect(x, y, 140, 22);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(x + 8, y + 6, 52, 4);
            // Siluet hangat tokoh cucu di tiap foto
            ctx.fillStyle = '#36495E';
            ctx.beginPath();
            ctx.arc(x + 70, y + 134, 38, Math.PI, 0);
            ctx.fill();
            ctx.fillStyle = '#D9A378';
            ctx.beginPath();
            ctx.arc(x + 70, y + 78, 24, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#241C18';
            ctx.beginPath();
            ctx.arc(x + 70, y + 70, 24, Math.PI, 0);
            ctx.fill();
            idx++;
          }
        }
      } else {
        // Layar Chat WhatsApp ("unsentDraft" atau "sentDelivered")
        const isSent = screenMode === 'sentDelivered';
        ctx.fillStyle = '#ECE5DD';
        ctx.fillRect(0, 0, 480, 820);

        // Header hijau tua WhatsApp
        ctx.fillStyle = '#075E54';
        ctx.fillRect(0, 0, 480, 102);
        ctx.fillStyle = '#CFD8DC';
        ctx.beginPath();
        ctx.arc(64, 52, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('Cucu Kesayangan', 106, 50);
        ctx.font = '18px sans-serif';
        ctx.fillStyle = '#D2ECE8';
        ctx.fillText('terakhir dilihat hari ini', 106, 76);

        if (isSent) {
          // Pesan & foto sudah berhasil terkirim sebagai gelembung hijau!
          ctx.fillStyle = '#DCF8C6';
          ctx.fillRect(74, 150, 382, 340);
          // Foto kenangan Kakek & cucu di dalam bubble
          ctx.fillStyle = '#E8D8BE';
          ctx.fillRect(88, 164, 354, 195);
          ctx.fillStyle = '#766953';
          ctx.beginPath();
          ctx.arc(215, 345, 52, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = '#C8926A';
          ctx.beginPath();
          ctx.arc(215, 255, 32, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#B2ADA6';
          ctx.beginPath();
          ctx.arc(215, 245, 32, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = '#5294D6';
          ctx.beginPath();
          ctx.arc(298, 352, 42, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = '#DCA376';
          ctx.beginPath();
          ctx.arc(298, 278, 25, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#241C18';
          ctx.beginPath();
          ctx.arc(298, 270, 25, Math.PI, 0);
          ctx.fill();

          ctx.fillStyle = '#1E2428';
          ctx.font = '24px sans-serif';
          ctx.fillText('Kakek bangga sekali sama', 92, 398);
          ctx.fillText('kamu. Sehat-sehat ya Nak.', 92, 432);
          ctx.fillStyle = '#34B7F1';
          ctx.font = 'bold 19px sans-serif';
          ctx.fillText('18:04  ✓✓', 345, 472);

          // Kotak ketik bawah sekarang kosong bersih
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(16, 728, 378, 66);
          ctx.fillStyle = '#9AA3AB';
          ctx.font = '22px sans-serif';
          ctx.fillText('Ketik pesan', 36, 768);
        } else {
          // DRAFT BELUM TERKIRIM: Pratinjau foto + teks panjang tertahan di kotak ketik bawah!
          ctx.fillStyle = '#FFF9C4';
          ctx.fillRect(56, 134, 368, 52);
          ctx.fillStyle = '#5D5338';
          ctx.font = '18px sans-serif';
          ctx.fillText('Belum ada pesan terkirim di ruang chat ini', 72, 166);

          // Kartu lampiran foto siap kirim di atas kotak ketik
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(18, 390, 444, 245);
          ctx.fillStyle = '#E8D8BE';
          ctx.fillRect(34, 406, 412, 212);
          ctx.fillStyle = '#766953';
          ctx.beginPath();
          ctx.arc(195, 608, 58, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = '#C8926A';
          ctx.beginPath();
          ctx.arc(195, 505, 34, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#B2ADA6';
          ctx.beginPath();
          ctx.arc(195, 494, 34, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = '#5294D6';
          ctx.beginPath();
          ctx.arc(286, 612, 46, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = '#DCA376';
          ctx.beginPath();
          ctx.arc(286, 528, 27, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#241C18';
          ctx.beginPath();
          ctx.arc(286, 520, 27, Math.PI, 0);
          ctx.fill();

          // Kotak ketik bawah penuh dengan DRAFT yang belum sempat dikirim Kakek!
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#128C7E';
          ctx.lineWidth = 3;
          ctx.fillRect(16, 650, 378, 144);
          ctx.strokeRect(16, 650, 378, 144);
          ctx.fillStyle = '#1C2226';
          ctx.font = 'bold 24px sans-serif';
          ctx.fillText('Kakek bangga sekali', 32, 692);
          ctx.fillText('sama kamu. Sehat-sehat', 32, 728);
          ctx.fillText('ya di sana|', 32, 764);
        }

        // Tombol hijau bulat Kirim (➤) di kanan bawah
        ctx.fillStyle = '#128C7E';
        ctx.beginPath();
        ctx.arc(434, 742, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('➤', 420, 752);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [screenMode]);

  const trembleX = Math.sin(frame * 0.45) * 0.003;
  const trembleY = Math.cos(frame * 0.58) * 0.0025;

  return (
    <group>
      {/* Latar belakang kamar RS lembut jauh di belakang (tidak menutupi prop!) */}
      <mesh position={[0, 0, -1.8]}>
        <planeGeometry args={[5.5, 5.5]} />
        <meshBasicMaterial color="#1B262B" />
      </mesh>

      {/* Sampul Flip-Case Kulit Cokelat Terbuka (Kiri = Kertas Catatan, Kanan = Layar HP) */}
      <group position={[trembleX, 0.1 + trembleY, 0]} rotation={[0.06, -0.04, 0]}>
        {/* Engsel tengah kulit */}
        <ToonBox15 args={[0.04, 0.78, 0.025]} color="#3E2516" position={[0, 0, -0.01]} />

        {/* Sayap Kiri Flip-Case + Kertas Catatan Kakek */}
        <group position={[-0.24, 0, 0.02]} rotation={[0, 0.16, 0]}>
          <ToonBox15 args={[0.45, 0.78, 0.018]} color="#5A3721" outline />
          <mesh position={[0.01, 0, 0.012]}>
            <planeGeometry args={[0.39, 0.66]} />
            <meshBasicMaterial map={noteTexture} />
          </mesh>
        </group>

        {/* Bodi Kanan Smartphone + Layar Menyala */}
        <group position={[0.24, 0, 0]}>
          <ToonBox15 args={[0.46, 0.78, 0.024]} color="#22262C" outline />
          <mesh position={[0, 0, 0.014]}>
            <planeGeometry args={[0.42, 0.72]} />
            <meshBasicMaterial map={phoneTexture} />
          </mesh>
        </group>

        {/* Tangan Kiri & Kanan Cucu Memegang Tepian Flip-Case */}
        <group position={[-0.46, -0.18, 0.06]} rotation={[0, 0, 0.14]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.042, 0.11, 8, 12]} />
            <meshToonMaterial color="#D9A37C" gradientMap={gradientMap} />
          </mesh>
        </group>
        <group position={[0.46, -0.18, 0.04]} rotation={[0, 0, -0.14]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.042, 0.11, 8, 12]} />
            <meshToonMaterial color="#D9A37C" gradientMap={gradientMap} />
          </mesh>
        </group>
      </group>

      <pointLight position={[0.2, 0.8, 1.6]} intensity={2.0} distance={6} color="#FFE8BE" />
    </group>
  );
};
