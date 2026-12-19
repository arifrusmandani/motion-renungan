import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#1C1714';

const ToonBox32: React.FC<{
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

const createWallClock0115Tex = (): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#F6EDD9';
    ctx.fillRect(0, 0, 512, 512);
    ctx.beginPath();
    ctx.arc(256, 256, 236, 0, Math.PI * 2);
    ctx.fillStyle = '#FAF3E3';
    ctx.fill();
    ctx.lineWidth = 18;
    ctx.strokeStyle = '#4B3220';
    ctx.stroke();

    // Angka 1..12
    ctx.fillStyle = '#2B1F17';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let h = 1; h <= 12; h++) {
      const ang = (h / 12) * Math.PI * 2 - Math.PI / 2;
      const rx = 256 + Math.cos(ang) * 182;
      const ry = 256 + Math.sin(ang) * 182;
      ctx.fillText(String(h), rx, ry);
    }

    // Jarum jam pendek (01:15 -> sedikit melewati angka 1)
    const hourAng = ((1 + 15 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = '#1E1712';
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.lineTo(256 + Math.cos(hourAng) * 112, 256 + Math.sin(hourAng) * 112);
    ctx.stroke();

    // Jarum menit panjang (angka 3 = 15 menit)
    const minAng = (15 / 60) * Math.PI * 2 - Math.PI / 2;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.lineTo(256 + Math.cos(minAng) * 162, 256 + Math.sin(minAng) * 162);
    ctx.stroke();

    // Poros tengah
    ctx.beginPath();
    ctx.arc(256, 256, 14, 0, Math.PI * 2);
    ctx.fillStyle = '#8F3A26';
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

const createSwitchLabelTex = (): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 140;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#EFE3C8';
    ctx.fillRect(0, 0, 512, 140);
    ctx.strokeStyle = '#B8A27A';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 124);
    ctx.fillStyle = '#33261C';
    ctx.font = 'bold 54px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LAMPU TERAS', 256, 72);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * SET 1: GANG KAMPUNG MALAM + PAGAR BESI & LAMPU TERAS (Shots 1, 2, 3, 9)
 * Gang gelap rumah tetangga sudah padam semua, kecuali satu rumah di ujung
 * yang lampu terasnya selalu menyala hangat keemasan sampai anak pulang.
 */
export const GangKampungMalamLampuTerasSet3D: React.FC<{
  frame: number;
  porchLightOn?: boolean;
  gateOpenFrames?: [number, number];
  gateAlreadyOpen?: boolean;
}> = ({ frame, porchLightOn = true, gateOpenFrames, gateAlreadyOpen = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  const gateOpenProg = gateAlreadyOpen
    ? 1
    : gateOpenFrames
      ? interpolate(frame, [gateOpenFrames[0], gateOpenFrames[1]], [0, 1], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;
  const gateSwingY = -gateOpenProg * 1.12;

  const bulbPulse = 1 + Math.sin(frame * 0.08) * 0.04;

  return (
    <group>
      {/* Langit malam biru-indigo tenang + bintang lembut & bulan sabit */}
      <mesh position={[0, 4.5, -9.5]}>
        <planeGeometry args={[28, 16]} />
        <meshBasicMaterial color="#0F1828" />
      </mesh>
      {/* Bulan sabit lembut di langit kanan atas */}
      <group position={[3.2, 5.4, -8.8]}>
        <mesh>
          <circleGeometry args={[0.42, 24]} />
          <meshBasicMaterial color="#F2EBD5" />
        </mesh>
        <mesh position={[0.16, 0.08, 0.02]}>
          <circleGeometry args={[0.38, 24]} />
          <meshBasicMaterial color="#0F1828" />
        </mesh>
      </group>
      {/* Taburan bintang tipis */}
      {[
        [-4.2, 5.8], [-2.5, 4.9], [-1.1, 6.2], [0.8, 5.5], [1.9, 6.4], [-3.4, 3.9], [4.5, 4.8],
      ].map(([sx, sy], idx) => (
        <mesh key={idx} position={[sx, sy, -8.9]}>
          <circleGeometry args={[0.032 + (idx % 2) * 0.014, 8]} />
          <meshBasicMaterial color="#E6EEFF" transparent opacity={0.68} />
        </mesh>
      ))}

      {/* Jalan aspal gang kampung gelap */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2.5]} receiveShadow>
        <planeGeometry args={[12, 16]} />
        <meshToonMaterial color="#252C38" gradientMap={gradientMap} />
      </mesh>
      {/* Garis tepi jalan/selokan gang kiri & kanan */}
      <ToonBox32 args={[0.26, 0.1, 12]} color="#353E4D" position={[-2.35, 0.05, 3.2]} castShadow={false} />
      <ToonBox32 args={[0.26, 0.1, 12]} color="#353E4D" position={[2.35, 0.05, 3.2]} castShadow={false} />

      {/* === RUMAH TETANGGA KIRI & KANAN (Semua sudah gelap & tidur!) === */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {/* Rumah tetangga depan */}
          <group position={[side * 3.8, 0, 3.4]}>
            <ToonBox32 args={[2.6, 3.1, 3.4]} color="#222A38" position={[0, 1.55, 0]} outline />
            {/* Atap genteng gelap */}
            <ToonBox32 args={[2.9, 0.24, 3.7]} color="#1D202A" position={[0, 3.15, 0]} />
            {/* Jendela gelap padam */}
            <ToonBox32
              args={[0.08, 0.95, 0.85]}
              color="#151C28"
              position={[-side * 1.32, 1.55, 0.35]}
            />
            <ToonBox32
              args={[0.08, 0.95, 0.85]}
              color="#151C28"
              position={[-side * 1.32, 1.55, -0.75]}
            />
            {/* Pagar tembok tetangga gelap */}
            <ToonBox32 args={[0.18, 1.18, 3.5]} color="#2A3342" position={[-side * 1.48, 0.59, 0]} />
          </group>
          {/* Rumah tetangga tengah (dekat rumah hero) */}
          <group position={[side * 3.85, 0, -0.25]}>
            <ToonBox32 args={[2.6, 3.1, 3.2]} color="#1F2735" position={[0, 1.55, 0]} outline />
            <ToonBox32 args={[2.9, 0.24, 3.5]} color="#1B1E28" position={[0, 3.15, 0]} />
            <ToonBox32
              args={[0.08, 0.9, 0.8]}
              color="#141B26"
              position={[-side * 1.32, 1.5, 0.1]}
            />
          </group>
        </group>
      ))}

      {/* Tiang listrik gang + kabel */}
      <group position={[-2.18, 0, 1.9]}>
        <mesh position={[0, 2.6, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.085, 5.2, 10]} />
          <meshToonMaterial color="#3B424D" gradientMap={gradientMap} />
        </mesh>
        <ToonBox32 args={[0.55, 0.07, 0.07]} color="#3B424D" position={[0.15, 4.75, 0]} />
      </group>

      {/* === RUMAH HERO DI UJUNG GANG (z = -2.4) === */}
      <group position={[0, 0, -2.4]}>
        {/* Lantai keramik teras rumah */}
        <ToonBox32
          args={[4.6, 0.14, 2.3]}
          color={porchLightOn ? '#C7B49A' : '#434A56'}
          position={[0, 0.07, 1.15]}
          castShadow={false}
        />
        {/* Dinding depan rumah hangat */}
        <ToonBox32
          args={[4.8, 3.2, 0.22]}
          color={porchLightOn ? '#D8C7AE' : '#3C4454'}
          position={[0, 1.6, 0]}
          outline
        />
        {/* Kanopi / atap genteng teras menjorok ke depan */}
        <ToonBox32
          args={[5.1, 0.22, 2.65]}
          color="#5C3626"
          position={[0, 3.12, 1.18]}
          rotation={[0.14, 0, 0]}
          outline
        />
        {/* Dua pilar penyangga teras kiri & kanan */}
        <ToonBox32
          args={[0.2, 2.9, 0.2]}
          color={porchLightOn ? '#C8B8A2' : '#404858'}
          position={[-2.1, 1.48, 2.05]}
          outline
        />
        <ToonBox32
          args={[0.2, 2.9, 0.2]}
          color={porchLightOn ? '#C8B8A2' : '#404858'}
          position={[2.1, 1.48, 2.05]}
          outline
        />

        {/* Pintu kayu jati depan rumah (x = -0.62) */}
        <group position={[-0.62, 1.12, 0.14]}>
          <ToonBox32 args={[1.04, 2.12, 0.08]} color="#4B3120" map={woodTex} outline />
          <ToonBox32 args={[0.88, 1.98, 0.08]} color="#68452C" map={woodTex} position={[0, 0, 0.02]} />
          {/* Gagang kuningan */}
          <mesh position={[0.32, -0.05, 0.08]}>
            <sphereGeometry args={[0.042, 10, 8]} />
            <meshBasicMaterial color="#D9B468" />
          </mesh>
        </group>

        {/* Jendela kaca ruang tamu hangat (x = 0.92) — tirai sedikit terbuka! */}
        <group position={[0.92, 1.48, 0.14]}>
          {/* Kusen kayu */}
          <ToonBox32 args={[1.48, 1.24, 0.1]} color="#4A3120" map={woodTex} outline />
          {/* Cahaya hangat dalam ruang tamu (terlihat jelas dari luar!) */}
          <mesh position={[0, 0, 0.058]}>
            <planeGeometry args={[1.32, 1.08]} />
            <meshBasicMaterial color={porchLightOn ? '#F5CE86' : '#252F40'} />
          </mesh>
          {/* Siluet lembut Ibu menunggu di kursi di balik kaca saat lampu masih menyala */}
          {porchLightOn ? (
            <group position={[0.14, -0.14, 0.064]}>
              <mesh position={[0, 0.18, 0]}>
                <circleGeometry args={[0.14, 16]} />
                <meshBasicMaterial color="#9C7347" transparent opacity={0.55} />
              </mesh>
              <mesh position={[0, -0.12, 0]}>
                <planeGeometry args={[0.34, 0.42]} />
                <meshBasicMaterial color="#9C7347" transparent opacity={0.5} />
              </mesh>
            </group>
          ) : null}
          {/* Tirai kain krem tersibak di sisi kiri & kanan jendela */}
          <ToonBox32
            args={[0.28, 1.08, 0.02]}
            color={porchLightOn ? '#E3D3BA' : '#3A4352'}
            position={[-0.52, 0, 0.068]}
            castShadow={false}
          />
          <ToonBox32
            args={[0.26, 1.08, 0.02]}
            color={porchLightOn ? '#E3D3BA' : '#3A4352'}
            position={[0.53, 0, 0.068]}
            castShadow={false}
          />
          {/* Palang kusen jendela tipis */}
          <ToonBox32 args={[0.05, 1.12, 0.04]} color="#4A3120" position={[0, 0, 0.075]} />
          <ToonBox32 args={[1.36, 0.05, 0.04]} color="#4A3120" position={[0, 0.15, 0.075]} />
        </group>

        {/* Pot tanaman teras kiri & kanan */}
        {[
          [-1.65, 1.45],
          [1.68, 1.45],
        ].map(([px, pz], idx) => (
          <group key={idx} position={[px, 0.14, pz]}>
            <mesh position={[0, 0.18, 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.14, 0.36, 12]} />
              <meshToonMaterial color="#8A4B34" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0, 0.44, 0]} castShadow>
              <sphereGeometry args={[0.24, 12, 10]} />
              <meshToonMaterial color={porchLightOn ? '#3C6E42' : '#1E3324'} gradientMap={gradientMap} />
            </mesh>
          </group>
        ))}

        {/* === LAMPU TERAS UTAMA (HERO BEACON!) === */}
        <group position={[0.12, 2.88, 1.25]}>
          {/* Kabel gantung */}
          <mesh position={[0, -0.14, 0]}>
            <cylinderGeometry args={[0.014, 0.014, 0.28, 8]} />
            <meshBasicMaterial color="#1C1C20" />
          </mesh>
          {/* Kap lampu teras klasik */}
          <mesh position={[0, -0.3, 0]}>
            <coneGeometry args={[0.22, 0.14, 18]} />
            <meshToonMaterial color="#2D353C" gradientMap={gradientMap} />
          </mesh>
          {/* Bohlam lampu teras */}
          <mesh position={[0, -0.39, 0]}>
            <sphereGeometry args={[0.082, 14, 12]} />
            <meshBasicMaterial color={porchLightOn ? '#FFF4C8' : '#58606B'} />
          </mesh>
          {/* Pendar cahaya kuning hangat & kerucut cahaya volumetrik saat menyala! */}
          {porchLightOn ? (
            <>
              <mesh position={[0, -0.39, 0]} scale={[bulbPulse, bulbPulse, bulbPulse]}>
                <sphereGeometry args={[0.24, 16, 12]} />
                <meshBasicMaterial color="#FFD578" transparent opacity={0.28} depthWrite={false} />
              </mesh>
              <mesh position={[0, -1.42, 0]}>
                <coneGeometry args={[1.85, 2.2, 22, 1, true]} />
                <meshBasicMaterial
                  color="#FFE09C"
                  transparent
                  opacity={0.11}
                  depthWrite={false}
                  side={THREE.DoubleSide}
                />
              </mesh>
              <pointLight
                position={[0, -0.5, 0.1]}
                intensity={2.45 * bulbPulse}
                distance={9.5}
                color="#FFD27D"
              />
            </>
          ) : null}
        </group>

        {/* === PAGAR BESI DEPAN RUMAH (z = 2.48) === */}
        <group position={[0, 0, 2.48]}>
          {/* Bagian pagar kiri (statis) */}
          <ToonBox32 args={[2.1, 0.34, 0.16]} color="#3F4756" position={[-1.25, 0.17, 0]} />
          <ToonBox32 args={[2.05, 0.05, 0.05]} color="#1E242E" position={[-1.22, 1.32, 0]} />
          <ToonBox32 args={[2.05, 0.05, 0.05]} color="#1E242E" position={[-1.22, 0.42, 0]} />
          {[-2.1, -1.8, -1.5, -1.2, -0.9, -0.6, -0.32].map((bx, i) => (
            <ToonBox32 key={i} args={[0.036, 0.98, 0.036]} color="#1E242E" position={[bx, 0.88, 0]} />
          ))}

          {/* Bagian pagar kanan jauh (statis kecil) */}
          <ToonBox32 args={[0.75, 0.34, 0.16]} color="#3F4756" position={[1.95, 0.17, 0]} />
          <ToonBox32 args={[0.75, 1.35, 0.18]} color="#495262" position={[2.18, 0.68, 0]} />

          {/* Daun pintu pagar besi (berengsel di x = 1.68, membuka pelan ke dalam!) */}
          <group position={[1.68, 0, 0]} rotation={[0, gateSwingY, 0]}>
            <ToonBox32 args={[1.82, 0.06, 0.05]} color="#1F2630" position={[-0.91, 1.32, 0]} outline />
            <ToonBox32 args={[1.82, 0.06, 0.05]} color="#1F2630" position={[-0.91, 0.28, 0]} outline />
            <ToonBox32 args={[0.06, 1.15, 0.06]} color="#1F2630" position={[-0.03, 0.8, 0]} />
            <ToonBox32 args={[0.06, 1.15, 0.06]} color="#1F2630" position={[-1.79, 0.8, 0]} />
            {[-0.28, -0.54, -0.8, -1.06, -1.32, -1.58].map((bx, i) => (
              <ToonBox32 key={i} args={[0.035, 1.06, 0.035]} color="#1F2630" position={[bx, 0.8, 0]} />
            ))}
            {/* Grendel / selot pagar logam */}
            <ToonBox32 args={[0.16, 0.045, 0.06]} color="#C8B078" position={[-1.72, 0.95, 0.04]} />
          </group>
        </group>
      </group>
    </group>
  );
};

/**
 * SET 2: RUANG TAMU HANGAT + KURSI ROTAN IBU + MEJA MAKAN TUDUNG SAJI & JAM 01:15 (Shots 4, 5, 6, 8)
 */
export const RuangTamuKursiRotanIbuSet3D: React.FC<{
  frame: number;
  tudungOpen?: boolean;
}> = ({ frame, tudungOpen = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const clockTex = useMemo(() => createWallClock0115Tex(), []);

  return (
    <group>
      {/* Lantai ubin krem-terakota rumahan hangat */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7.4, 7.4]} />
        <meshToonMaterial color="#9E7E60" map={woodTex} gradientMap={gradientMap} />
      </mesh>
      {/* Plafon rumah */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 2.95, 0]}>
        <planeGeometry args={[7.4, 7.4]} />
        <meshToonMaterial color="#C8B89E" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding belakang (z = -2.2), kiri (x = -2.7), kanan (x = 2.7) */}
      <ToonBox32 args={[7.4, 3.0, 0.14]} color="#DFD0B7" position={[0, 1.5, -2.2]} castShadow={false} />
      <ToonBox32 args={[0.14, 3.0, 7.4]} color="#D6C6AC" position={[-2.7, 1.5, 0.6]} castShadow={false} />
      <ToonBox32 args={[0.14, 3.0, 7.4]} color="#D6C6AC" position={[2.7, 1.5, 0.6]} castShadow={false} />
      {/* List papan bawah dinding (wainscoting kayu hangat) */}
      <ToonBox32 args={[7.2, 0.16, 0.04]} color="#6E4C32" position={[0, 0.08, -2.11]} castShadow={false} />

      {/* === JENDELA DEPAN RUANG TAMU MELIHAT KE TERAS MALAM (x = -1.25, z = -2.11) === */}
      <group position={[-1.25, 1.55, -2.11]}>
        <ToonBox32 args={[1.42, 1.24, 0.08]} color="#5A3B26" map={woodTex} outline />
        {/* Kaca malam biru gelap di luar */}
        <mesh position={[0, 0, 0.048]}>
          <planeGeometry args={[1.26, 1.08]} />
          <meshBasicMaterial color="#182336" />
        </mesh>
        {/* Pendar kuning halus lampu teras dari luar jendela */}
        <mesh position={[0.18, 0.25, 0.052]}>
          <circleGeometry args={[0.38, 18]} />
          <meshBasicMaterial color="#FFD685" transparent opacity={0.22} depthWrite={false} />
        </mesh>
        {/* Tirai kain krem tersibak */}
        <ToonBox32 args={[0.26, 1.22, 0.04]} color="#EDE2CE" position={[-0.56, 0, 0.065]} />
        <ToonBox32 args={[0.26, 1.22, 0.04]} color="#EDE2CE" position={[0.56, 0, 0.065]} />
      </group>

      {/* === JAM DINDING KLASIK MENUNJUK PUKUL 01:15 (x = 0.25, y = 2.02, z = -2.11) === */}
      <group position={[0.25, 2.02, -2.1]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.06, 26]} />
          <meshToonMaterial color="#593A24" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <circleGeometry args={[0.245, 26]} />
          <meshBasicMaterial map={clockTex} />
        </mesh>
      </group>

      {/* Bingkai foto keluarga hangat di kanan dinding */}
      <group position={[1.45, 1.72, -2.1]}>
        <ToonBox32 args={[0.56, 0.44, 0.04]} color="#5C3D26" outline />
        <mesh position={[0, 0, 0.025]}>
          <planeGeometry args={[0.46, 0.34]} />
          <meshBasicMaterial color="#E6D8C0" />
        </mesh>
      </group>

      {/* === KURSI ROTAN KLASIK TEMPAT IBU TERTIDUR MENUNGGU (x = -0.82, z = -0.58) === */}
      <group position={[-0.82, 0, -0.58]} rotation={[0, 0.36, 0]}>
        {/* Rangka dudukan rotan madu */}
        <ToonBox32 args={[0.66, 0.08, 0.62]} color="#B68446" map={woodTex} position={[0, 0.42, 0]} outline />
        {/* Bantalan duduk kain hangat */}
        <ToonBox32 args={[0.58, 0.09, 0.54]} color="#7D8C72" position={[0, 0.48, 0.01]} />
        {/* Sandaran lengkung jari-jari rotan */}
        <ToonBox32 args={[0.66, 0.07, 0.07]} color="#A8763C" position={[0, 1.04, -0.27]} outline />
        {[-0.28, -0.14, 0, 0.14, 0.28].map((rx, idx) => (
          <mesh key={idx} position={[rx, 0.74, -0.27]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 0.6, 8]} />
            <meshToonMaterial color="#B9884B" gradientMap={gradientMap} />
          </mesh>
        ))}
        {/* Sandaran tangan rotan kiri & kanan */}
        <ToonBox32 args={[0.07, 0.06, 0.58]} color="#A8763C" position={[-0.31, 0.66, 0]} outline />
        <ToonBox32 args={[0.07, 0.06, 0.58]} color="#A8763C" position={[0.31, 0.66, 0]} outline />
        {[-0.29, 0.29].map((kx) =>
          [-0.26, 0.26].map((kz) => (
            <mesh key={`${kx}_${kz}`} position={[kx, 0.21, kz]} castShadow>
              <cylinderGeometry args={[0.028, 0.024, 0.42, 8]} />
              <meshToonMaterial color="#9E6E35" gradientMap={gradientMap} />
            </mesh>
          )),
        )}
      </group>

      {/* === MEJA MAKAN KAYU + TUDUNG SAJI & LAUK HANGAT (x = 0.55, z = -0.35) === */}
      <group position={[0.55, 0, -0.35]}>
        {/* Daun meja kayu jati */}
        <ToonBox32 args={[1.32, 0.08, 0.88]} color="#6E4A2E" map={woodTex} position={[0, 0.76, 0]} outline />
        {/* Taplak meja kotak lembut di tengah */}
        <ToonBox32 args={[0.92, 0.015, 0.58]} color="#EFE4D0" position={[0, 0.805, 0]} castShadow={false} />
        {[-0.58, 0.58].map((tx) =>
          [-0.36, 0.36].map((tz) => (
            <ToonBox32 key={`${tx}_${tz}`} args={[0.065, 0.74, 0.065]} color="#593B24" position={[tx, 0.37, tz]} />
          )),
        )}

        {/* Piring nasi + lauk hangat di meja */}
        <group position={[-0.14, 0.82, 0.02]}>
          <mesh position={[0, 0.014, 0]}>
            <cylinderGeometry args={[0.16, 0.12, 0.028, 20]} />
            <meshToonMaterial color="#FAF5EB" gradientMap={gradientMap} />
          </mesh>
          {/* Gundukan nasi putih hangat */}
          <mesh position={[-0.03, 0.048, 0]} scale={[1.1, 0.62, 1.0]}>
            <sphereGeometry args={[0.072, 14, 10]} />
            <meshToonMaterial color="#FFFDF7" gradientMap={gradientMap} />
          </mesh>
          {/* Potongan ayam goreng / tempe keemasan */}
          <mesh position={[0.065, 0.042, 0.02]} scale={[1.2, 0.65, 0.85]}>
            <sphereGeometry args={[0.048, 12, 10]} />
            <meshToonMaterial color="#BA6F28" gradientMap={gradientMap} />
          </mesh>
          {/* Sendok di samping piring */}
          <mesh position={[0.2, 0.01, 0.02]}>
            <boxGeometry args={[0.028, 0.008, 0.16]} />
            <meshToonMaterial color="#D6DCE2" gradientMap={gradientMap} />
          </mesh>
        </group>

        {/* Gelas teh hangat + uap tipis naik */}
        <group position={[0.28, 0.82, 0.14]}>
          <mesh position={[0, 0.065, 0]}>
            <cylinderGeometry args={[0.044, 0.038, 0.13, 14]} />
            <meshToonMaterial color="#D9984A" transparent opacity={0.85} gradientMap={gradientMap} />
          </mesh>
          {[0, 1].map((s) => {
            const sp = ((frame * 0.03 + s * 0.5) % 1);
            return (
              <mesh key={s} position={[Math.sin(frame * 0.07 + s) * 0.01, 0.14 + sp * 0.14, 0]}>
                <sphereGeometry args={[0.016 + sp * 0.01, 8, 8]} />
                <meshBasicMaterial color="#FFFDF8" transparent opacity={Math.sin(sp * Math.PI) * 0.35} />
              </mesh>
            );
          })}
        </group>

        {/* === TUDUNG SAJI KLASIK INDONESIA (menutupi piring saat menunggu, digeser rapi saat makan!) === */}
        <group position={tudungOpen ? [0.34, 0.82, -0.22] : [-0.12, 0.82, 0.02]} scale={tudungOpen ? [0.82, 0.82, 0.82] : [1, 1, 1]}>
          {/* Kubah kawat/anyaman tudung saji setengah kubah */}
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.26, 22, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshToonMaterial
              color="#7DA38B"
              transparent
              opacity={0.78}
              gradientMap={gradientMap}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Bingkai bawah tudung saji krem */}
          <mesh position={[0, 0.012, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.26, 0.014, 8, 26]} />
            <meshToonMaterial color="#EFE3CE" gradientMap={gradientMap} />
          </mesh>
          {/* Pegangan atas tudung saji */}
          <mesh position={[0, 0.27, 0]}>
            <torusGeometry args={[0.036, 0.009, 8, 16, Math.PI]} />
            <meshToonMaterial color="#EFE3CE" gradientMap={gradientMap} />
          </mesh>
        </group>
      </group>

      {/* Kursi kayu di sisi kanan meja makan (dekat dengan meja & Ibu untuk Shot 9) */}
      <group position={[0.66, 0, 0.34]} rotation={[0, -0.52, 0]}>
        <ToonBox32 args={[0.48, 0.06, 0.46]} color="#68452C" map={woodTex} position={[0, 0.44, 0]} outline />
        <ToonBox32 args={[0.48, 0.48, 0.06]} color="#68452C" map={woodTex} position={[0, 0.72, -0.21]} outline />
        {[-0.2, 0.2].map((kx) =>
          [-0.19, 0.19].map((kz) => (
            <ToonBox32 key={`${kx}_${kz}`} args={[0.05, 0.44, 0.05]} color="#523622" position={[kx, 0.22, kz]} />
          )),
        )}
      </group>

      {/* Lampu gantung ruang tamu hangat keemasan */}
      <group position={[0.1, 2.48, -0.35]}>
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.48, 8]} />
          <meshBasicMaterial color="#2A2420" />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <coneGeometry args={[0.22, 0.14, 18]} />
          <meshToonMaterial color="#D8A756" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <sphereGeometry args={[0.075, 14, 12]} />
          <meshBasicMaterial color="#FFF4CE" />
        </mesh>
        <pointLight position={[0, -0.22, 0.25]} intensity={1.7} distance={8.5} color="#FFD48A" />
      </group>
    </group>
  );
};

/**
 * SET 3: MACRO KUNCI GRENDEL PINTU & SAKLAR LAMPU TERAS (Shot 7 — TWIST KLIK PADAM!)
 * Grendel besi meluncur terkunci dari dalam, lalu saklar "LAMPU TERAS" berbunyi KLIK padam,
 * mengubah pendar cahaya amber hangat di dinding menjadi biru malam yang tenang.
 */
export const SaklarLampuTerasMacroSet3D: React.FC<{
  frame: number;
  lockFrames?: [number, number];
  switchOffFrame?: number;
}> = ({ frame, lockFrames = [38, 86], switchOffFrame = 148 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const labelTex = useMemo(() => createSwitchLabelTex(), []);

  const lockProg = interpolate(frame, [lockFrames[0], lockFrames[1]], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isSwitchOff = frame >= switchOffFrame;
  const switchRotX = interpolate(frame, [switchOffFrame - 3, switchOffFrame + 4], [-0.24, 0.24], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Transisi lembut warna pendar cahaya di dinding dari kuning hangat (ON) ke biru malam tenang (OFF)
  const offBlend = interpolate(frame, [switchOffFrame, switchOffFrame + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wallColor = isSwitchOff ? '#4B576C' : '#D9C7AB';

  return (
    <group>
      {/* Dinding krem-hangat -> biru tenang saat lampu teras dimatikan */}
      <mesh position={[0.4, 0, -0.35]} receiveShadow>
        <planeGeometry args={[7.5, 7.5]} />
        <meshToonMaterial color={wallColor} gradientMap={gradientMap} />
      </mesh>

      {/* Pintu kayu jati di sisi kiri frame + kusen */}
      <ToonBox32 args={[1.35, 4.4, 0.28]} color="#5C3B24" map={woodTex} position={[-1.08, 0, -0.22]} outline />
      <ToonBox32 args={[0.18, 4.4, 0.34]} color="#422A19" map={woodTex} position={[-0.36, 0, -0.2]} outline />

      {/* === GRENDEL KUNCI PINTU LOGAM (di sisi kiri, meluncur terkunci ke kanan!) === */}
      <group position={[-0.68, 0.16, -0.02]}>
        {/* Pelat dasar grendel di daun pintu */}
        <ToonBox32 args={[0.44, 0.18, 0.04]} color="#3F454E" position={[0, 0, 0]} outline />
        {/* Rumah penerima grendel di kusen */}
        <ToonBox32 args={[0.14, 0.18, 0.06]} color="#3F454E" position={[0.32, 0, 0.01]} outline />
        {/* Batang kunci grendel yang meluncur ke kanan saat dikunci! */}
        <group position={[-0.08 + lockProg * 0.28, 0, 0.045]}>
          <ToonBox32 args={[0.44, 0.055, 0.045]} color="#C8A864" outline />
          <mesh position={[-0.14, 0, 0.048]}>
            <sphereGeometry args={[0.042, 12, 10]} />
            <meshToonMaterial color="#DFC078" gradientMap={gradientMap} />
          </mesh>
        </group>
      </group>

      {/* === SAKLAR DINDING "LAMPU TERAS" (di sisi kanan tengah, sangat terbaca!) === */}
      <group position={[0.38, 0.04, -0.24]}>
        {/* Label tempel rapi "LAMPU TERAS" tepat di atas saklar */}
        <group position={[0, 0.44, 0.015]}>
          <ToonBox32 args={[0.74, 0.21, 0.02]} color="#EFE3C8" outline />
          <mesh position={[0, 0, 0.014]}>
            <planeGeometry args={[0.7, 0.18]} />
            <meshBasicMaterial map={labelTex} />
          </mesh>
        </group>

        {/* Bingkai saklar ivory klasik Indonesia */}
        <ToonBox32 args={[0.56, 0.56, 0.1]} color="#F2EDE2" position={[0, 0, 0]} outline />
        <ToonBox32 args={[0.44, 0.44, 0.05]} color="#E2DBD0" position={[0, 0, 0.045]} />

        {/* Tombol rocker saklar yang miring ON -> KLIK OFF! */}
        <group position={[0, 0, 0.08]} rotation={[switchRotX, 0, 0]}>
          <ToonBox32 args={[0.24, 0.34, 0.07]} color="#FAF6EE" outline />
          {/* Indikator lampu kecil oranye menyala saat ON, padam saat OFF */}
          <mesh position={[0, 0.095, 0.04]}>
            <boxGeometry args={[0.09, 0.024, 0.008]} />
            <meshBasicMaterial color={isSwitchOff ? '#454C56' : '#FFAE42'} />
          </mesh>
        </group>
      </group>

      {/* Cahaya dinamis: kuning hangat saat saklar ON -> biru malam tenang saat OFF */}
      <pointLight
        position={[0.4, 0.8, 1.4]}
        intensity={1.75 * (1 - offBlend) + 0.55 * offBlend}
        distance={7.5}
        color={isSwitchOff ? '#9BC0EB' : '#FFD68A'}
      />
    </group>
  );
};
