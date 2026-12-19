import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#1F1A16';

const ToonBox30: React.FC<{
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
 * Helper: Pemutar Kaset Tape Recorder Retro 3D (dipakai di gudang & meja kamar Ayah)
 */
const MiniTapeRecorder3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  ledMode?: 'off' | 'playGreen' | 'recRed';
  frame: number;
}> = ({ position, rotationY = 0, scale = 1, ledMode = 'off', frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const blinkRec = Math.sin(frame * 0.18) > -0.2;
  const ledColor =
    ledMode === 'recRed'
      ? blinkRec
        ? '#FF3B30'
        : '#661814'
      : ledMode === 'playGreen'
        ? '#5CD685'
        : '#3A3E42';

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={[scale, scale, scale]}>
      {/* Bodi tape recorder abu-perak retro */}
      <ToonBox30 args={[0.56, 0.24, 0.22]} color="#42484F" position={[0, 0.12, 0]} outline />
      {/* Panel perak depan */}
      <ToonBox30 args={[0.52, 0.19, 0.02]} color="#9FA6AE" position={[0, 0.12, 0.11]} />
      {/* Pintu jendela kaset kiri */}
      <ToonBox30 args={[0.24, 0.13, 0.024]} color="#252A30" position={[-0.11, 0.12, 0.118]} />
      {/* Stiker kaset krem di dalam jendela */}
      <mesh position={[-0.11, 0.12, 0.132]}>
        <planeGeometry args={[0.17, 0.085]} />
        <meshBasicMaterial color="#F2E4C6" />
      </mesh>
      {/* Speaker bulat kanan */}
      <mesh position={[0.14, 0.12, 0.124]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.072, 0.072, 0.014, 16]} />
        <meshToonMaterial color="#2A2F36" gradientMap={gradientMap} />
      </mesh>
      {/* LED indikator (REC merah / PLAY hijau) */}
      <mesh position={[0.22, 0.19, 0.125]}>
        <sphereGeometry args={[0.014, 8, 8]} />
        <meshBasicMaterial color={ledColor} />
      </mesh>
      {/* Deretan tombol atas */}
      {[-0.18, -0.11, -0.04, 0.03, 0.1].map((bx, i) => (
        <ToonBox30 key={i} args={[0.052, 0.028, 0.055]} color={i === 0 && ledMode === 'recRed' ? '#B8322A' : '#2C3138'} position={[bx, 0.248, 0.02]} />
      ))}
    </group>
  );
};

/**
 * SET 1: GUDANG BERDEBU SORE HARI (Shots 1, 2, 3, 6, 9, 10)
 * Rak kayu tua, kardus-kardus kenangan, jendela kecil gudang dengan sinar matahari emas sore
 * dan partikel debu melayang hangat, serta tape recorder tua di atas peti kayu.
 */
export const GudangBerdebuSoreSet3D: React.FC<{
  frame: number;
  tapePlaying?: boolean;
  showBoxOpen?: boolean;
}> = ({ frame, tapePlaying = false, showBoxOpen = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  return (
    <group>
      {/* Lantai papan kayu gudang tua */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6.8, 6.8]} />
        <meshToonMaterial color="#6D523B" map={woodTex} gradientMap={gradientMap} />
      </mesh>
      {/* Plafon kayu gudang miring hangat */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 2.95, 0]}>
        <planeGeometry args={[6.8, 6.8]} />
        <meshToonMaterial color="#4A3626" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding belakang & samping krem-cokelat tua berdebu */}
      <ToonBox30 args={[6.8, 3.0, 0.14]} color="#B8A992" position={[0, 1.5, -2.2]} castShadow={false} />
      <ToonBox30 args={[0.14, 3.0, 6.8]} color="#A99982" position={[-2.9, 1.5, 0.5]} castShadow={false} />
      <ToonBox30 args={[0.14, 3.0, 6.8]} color="#B2A38C" position={[2.9, 1.5, 0.5]} castShadow={false} />

      {/* Balok kayu tiang & kaso gudang */}
      {[-1.5, 0, 1.5].map((bx, i) => (
        <ToonBox30 key={i} args={[0.14, 3.0, 0.14]} color="#5C3D26" position={[bx, 1.5, -2.1]} castShadow={false} />
      ))}

      {/* Jendela kecil gudang di dinding kanan dengan berkas sinar sore emas */}
      <group position={[2.81, 1.85, -0.45]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[1.15, 0.92]} />
          <meshBasicMaterial color="#FFE3A3" />
        </mesh>
        <ToonBox30 args={[1.24, 0.08, 0.08]} color="#5A3A22" position={[0, 0.46, 0.03]} />
        <ToonBox30 args={[1.24, 0.08, 0.08]} color="#5A3A22" position={[0, -0.46, 0.03]} />
        <ToonBox30 args={[0.08, 0.98, 0.08]} color="#5A3A22" position={[-0.58, 0, 0.03]} />
        <ToonBox30 args={[0.08, 0.98, 0.08]} color="#5A3A22" position={[0.58, 0, 0.03]} />
        <ToonBox30 args={[0.05, 0.92, 0.06]} color="#5A3A22" position={[0, 0, 0.03]} />
      </group>

      {/* Berkas cahaya sore emas menembus gudang berdebu */}
      <mesh position={[1.1, 1.32, -0.45]} rotation={[0, 0, 0.56]}>
        <planeGeometry args={[2.9, 1.15]} />
        <meshBasicMaterial color="#FFE099" transparent opacity={0.14} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>

      {/* Partikel debu emas melayang lambat di dalam sinar matahari */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const px = -0.8 + i * 0.34 + Math.sin(frame * 0.018 + i * 1.3) * 0.12;
        const py = 0.72 + ((i * 0.27 + frame * 0.002) % 1.35);
        const pz = -0.8 + (i % 3) * 0.45;
        return (
          <mesh key={i} position={[px, py, pz]}>
            <sphereGeometry args={[0.014, 6, 6]} />
            <meshBasicMaterial color="#FFF0C2" transparent opacity={0.55} />
          </mesh>
        );
      })}

      {/* Rak kayu tua penuh tumpukan kardus di kiri belakang */}
      <group position={[-1.65, 0, -1.65]}>
        {[-0.65, 0.65].map((rx) =>
          [-0.26, 0.26].map((rz) => (
            <ToonBox30 key={`${rx}_${rz}`} args={[0.07, 2.05, 0.07]} color="#5E3E26" position={[rx, 1.02, rz]} />
          )),
        )}
        {[0.55, 1.18, 1.82].map((ry, i) => (
          <ToonBox30 key={i} args={[1.42, 0.06, 0.62]} color="#785234" map={woodTex} position={[0, ry, 0]} />
        ))}
        {/* Kardus kenangan & buku tua di rak */}
        <ToonBox30 args={[0.52, 0.42, 0.44]} color="#B0895A" position={[-0.32, 0.8, 0]} outline />
        <ToonBox30 args={[0.48, 0.38, 0.44]} color="#9E784D" position={[0.28, 0.78, 0]} outline />
        <ToonBox30 args={[0.56, 0.44, 0.44]} color="#A88255" position={[-0.18, 1.44, 0]} outline />
        <ToonBox30 args={[0.42, 0.32, 0.36]} color="#6E5A48" position={[0.36, 1.38, 0]} outline />
      </group>

      {/* Tumpukan kardus di kanan belakang */}
      <group position={[1.55, 0, -1.55]}>
        <ToonBox30 args={[0.68, 0.52, 0.56]} color="#A88255" position={[0, 0.26, 0]} outline />
        <ToonBox30 args={[0.56, 0.42, 0.48]} color="#98734A" position={[-0.08, 0.73, -0.02]} rotation={[0, 0.14, 0]} outline />
      </group>

      {/* === AREA TENGAH DEPAN: KARDUS TERBUKA + PETI KAYU + TAPE RECORDER TUA === */}
      {showBoxOpen ? (
        <group position={[-0.75, 0, -0.35]} rotation={[0, 0.25, 0]}>
          <ToonBox30 args={[0.62, 0.38, 0.5]} color="#B38A5B" position={[0, 0.19, 0]} outline />
          {/* Tutup kardus terbuka miring */}
          <ToonBox30 args={[0.62, 0.025, 0.26]} color="#C29A6B" position={[0, 0.44, -0.34]} rotation={[-0.55, 0, 0]} />
          <ToonBox30 args={[0.62, 0.025, 0.26]} color="#C29A6B" position={[0, 0.44, 0.34]} rotation={[0.55, 0, 0]} />
        </group>
      ) : null}

      {/* Peti kayu kecil di tengah sebagai alas pemutar kaset */}
      <group position={[0.02, 0, -0.25]}>
        <ToonBox30 args={[0.78, 0.42, 0.54]} color="#7D5636" map={woodTex} position={[0, 0.21, 0]} outline />
        <MiniTapeRecorder3D
          position={[0, 0.42, 0.02]}
          rotationY={-0.12}
          scale={1.08}
          ledMode={tapePlaying ? 'playGreen' : 'off'}
          frame={frame}
        />
      </group>
    </group>
  );
};

/**
 * SET 2: MACRO TAPE RECORDER & KASET PITA "UNTUK DIMAS" (Shots 4, 5, 8)
 * Close-up super detail pemutar kaset retro dengan 2 kumparan pita berputar deterministik
 * dan stiker tulisan tangan Ayah: "Untuk Dimas — Dongeng dari Ayah (2008)"!
 */
export const TapeRecorderKasetMacroSet3D: React.FC<{
  frame: number;
  isPlaying?: boolean;
}> = ({ frame, isPlaying = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  // Label stiker kaset tulisan tangan Ayah
  const cassetteLabelTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 460;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Cangkang kaset hitam-abu klasik
      ctx.fillStyle = '#24292E';
      ctx.fillRect(0, 0, 768, 460);
      ctx.strokeStyle = '#4B525A';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, 748, 440);

      // Stiker krem-oranye vintage khas kaset 90an/2000an
      ctx.fillStyle = '#F5EAD2';
      ctx.beginPath();
      ctx.roundRect(42, 36, 684, 320, 16);
      ctx.fill();

      // Pita garis oranye hangat di bagian atas stiker
      ctx.fillStyle = '#D96B38';
      ctx.fillRect(42, 36, 684, 48);
      ctx.fillStyle = '#FFF9EC';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('SIDE A  •  60 MIN', 68, 69);
      ctx.textAlign = 'right';
      ctx.fillText('NORMAL BIAS', 700, 69);

      // Tulisan tangan hangat Ayah
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1E2D4A';
      ctx.font = 'italic bold 54px Georgia, serif';
      ctx.fillText('Untuk Dimas', 384, 152);

      // Garis buku tulis tipis di bawah nama
      ctx.strokeStyle = 'rgba(80, 110, 150, 0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(96, 170);
      ctx.lineTo(672, 170);
      ctx.stroke();

      ctx.fillStyle = '#4A3D32';
      ctx.font = 'italic 30px Georgia, serif';
      ctx.fillText('Dongeng Sebelum Tidur dari Ayah — 2008', 384, 212);

      // Jendela pita tengah gelap tempat kumparan berputar
      ctx.fillStyle = '#1A1E22';
      ctx.beginPath();
      ctx.roundRect(148, 240, 472, 92, 42);
      ctx.fill();
      ctx.strokeStyle = '#6E7680';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Pita magnetik cokelat di tengah jendela
      ctx.fillStyle = '#4A2C1D';
      ctx.fillRect(240, 266, 288, 40);

      // Label bawah cangkang kaset
      ctx.fillStyle = '#B8C0C8';
      ctx.font = 'bold 22px monospace';
      ctx.fillText('A  •  ANALOG VOICE RECORDING', 384, 412);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const reelAngle = isPlaying ? -frame * 0.085 : 0;
  const vuPulse = isPlaying ? 0.55 + Math.abs(Math.sin(frame * 0.24)) * 0.45 : 0.08;

  return (
    <group>
      {/* Latar belakang gudang hangat bokeh */}
      <mesh position={[0, 0, -0.65]}>
        <planeGeometry args={[9, 9]} />
        <meshBasicMaterial color="#2A2018" />
      </mesh>

      {/* Bodi Utama Vintage Tape Recorder */}
      <ToonBox30 args={[2.18, 2.38, 0.42]} color="#3A4048" position={[0, 0, -0.22]} outline />
      {/* Plat depan perak-sikat retro */}
      <ToonBox30 args={[2.02, 2.18, 0.06]} color="#9FA7B0" position={[0, 0, 0.0]} />

      {/* Header merek & indikator PLAY / VU LED di bagian atas */}
      <ToonBox30 args={[1.84, 0.26, 0.04]} color="#252A30" position={[0, 0.88, 0.04]} />
      <mesh position={[-0.68, 0.88, 0.07]}>
        <sphereGeometry args={[0.048, 12, 12]} />
        <meshBasicMaterial color={isPlaying ? '#58E08A' : '#586068'} />
      </mesh>
      {/* Bar VU Meter hangat menyala mengikuti irama suara Ayah */}
      {[0, 1, 2, 3, 4, 5].map((bi) => {
        const active = isPlaying && bi < Math.ceil(vuPulse * 6);
        return (
          <mesh key={bi} position={[-0.36 + bi * 0.16, 0.88, 0.068]}>
            <boxGeometry args={[0.11, 0.09, 0.02]} />
            <meshBasicMaterial color={active ? (bi >= 4 ? '#F2994A' : '#6FCF97') : '#383E46'} />
          </mesh>
        );
      })}

      {/* Bingkai Jendela Kaset Utama di tengah */}
      <ToonBox30 args={[1.82, 1.12, 0.06]} color="#1E2328" position={[0, 0.14, 0.04]} outline />
      {/* Stiker Kaset "Untuk Dimas" */}
      <mesh position={[0, 0.14, 0.08]}>
        <planeGeometry args={[1.66, 0.99]} />
        <meshBasicMaterial map={cassetteLabelTex} />
      </mesh>

      {/* DUA KUMPARAN PITA BERPUTAR NYATA! */}
      {[-0.35, 0.35].map((rx, ri) => (
        <group key={ri} position={[rx, 0.015, 0.095]} rotation={[0, 0, reelAngle]}>
          <mesh>
            <circleGeometry args={[0.095, 18]} />
            <meshBasicMaterial color="#F2EDE2" />
          </mesh>
          <mesh position={[0, 0, 0.004]}>
            <circleGeometry args={[0.052, 14]} />
            <meshBasicMaterial color="#23282E" />
          </mesh>
          {/* 3 gigi hub kumparan yang terlihat jelas berputar */}
          {[0, 1, 2].map((ti) => {
            const ang = (ti / 3) * Math.PI * 2;
            return (
              <mesh
                key={ti}
                position={[Math.cos(ang) * 0.068, Math.sin(ang) * 0.068, 0.006]}
                rotation={[0, 0, ang]}
              >
                <boxGeometry args={[0.036, 0.018, 0.004]} />
                <meshBasicMaterial color="#D96B38" />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* Deretan Tombol Mekanik Retro di bagian bawah (PLAY tertekan saat isPlaying!) */}
      {[
        { x: -0.68, color: '#B83A32', pressed: false }, // REC
        { x: -0.34, color: '#3E4650', pressed: isPlaying }, // PLAY
        { x: 0.0, color: '#3E4650', pressed: false }, // REW
        { x: 0.34, color: '#3E4650', pressed: false }, // FF
        { x: 0.68, color: '#282E35', pressed: !isPlaying }, // STOP
      ].map((btn, bi) => (
        <ToonBox30
          key={bi}
          args={[0.28, 0.34, btn.pressed ? 0.08 : 0.16]}
          color={btn.color}
          position={[btn.x, -0.74, btn.pressed ? 0.05 : 0.1]}
          outline
        />
      ))}

      {/* Cincin gelombang suara hangat berpendar lembut saat suara Ayah berputar */}
      {isPlaying
        ? [0, 1].map((wi) => {
            const p = (frame * 0.025 + wi * 0.5) % 1;
            const s = 0.85 + p * 0.65;
            return (
              <mesh key={wi} position={[0, 0.14, 0.12]} scale={[s, s, 1]}>
                <ringGeometry args={[0.82, 0.85, 42]} />
                <meshBasicMaterial
                  color="#FFD88C"
                  transparent
                  opacity={Math.sin(p * Math.PI) * 0.28}
                  depthWrite={false}
                />
              </mesh>
            );
          })
        : null}
    </group>
  );
};

/**
 * SET 3: KAMAR MALAM AYAH MEREKAM DONGENG 2008 (Shot 7 — Flashback)
 * Lampu meja hangat, buku dongeng terbuka, botol obat & gelas air di sebelah tape recorder
 * dengan lampu LED merah REC berkedip pelan saat Ayah merekam suara di tengah malam.
 */
export const KamarMalamAyahRekamKasetSet3D: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  return (
    <group>
      {/* Lantai kamar tidur malam */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7, 7]} />
        <meshToonMaterial color="#4D423A" gradientMap={gradientMap} />
      </mesh>
      {/* Dinding belakang kamar malam hangat */}
      <ToonBox30 args={[7, 3.2, 0.14]} color="#5E5248" position={[0, 1.6, -2.0]} castShadow={false} />
      {/* Jendela malam di belakang kanan */}
      <group position={[1.45, 1.72, -1.92]}>
        <mesh>
          <planeGeometry args={[1.2, 1.15]} />
          <meshBasicMaterial color="#182232" />
        </mesh>
        <ToonBox30 args={[1.28, 0.06, 0.06]} color="#422C1D" position={[0, 0.58, 0.03]} />
        <ToonBox30 args={[1.28, 0.06, 0.06]} color="#422C1D" position={[0, -0.58, 0.03]} />
        <ToonBox30 args={[0.06, 1.2, 0.06]} color="#422C1D" position={[0, 0, 0.03]} />
      </group>

      {/* Meja kayu tempat Ayah duduk merekam dongeng (z = -0.32) */}
      <group position={[0, 0, -0.32]}>
        <ToonBox30 args={[1.65, 0.07, 0.74]} color="#6E482C" map={woodTex} position={[0, 0.74, 0]} outline />
        {[-0.74, 0.74].map((lx) =>
          [-0.3, 0.3].map((lz) => (
            <ToonBox30 key={`${lx}_${lz}`} args={[0.065, 0.72, 0.065]} color="#543620" position={[lx, 0.36, lz]} />
          )),
        )}

        {/* Buku Dongeng Anak Terbuka di depan Ayah */}
        <group position={[-0.25, 0.785, -0.02]} rotation={[0, 0.14, 0]}>
          <ToonBox30 args={[0.42, 0.03, 0.3]} color="#2E5F8A" position={[0, 0, 0]} outline />
          <ToonBox30 args={[0.38, 0.035, 0.27]} color="#F6EFE0" position={[0, 0.012, 0]} />
          <mesh position={[0, 0.032, 0]}>
            <boxGeometry args={[0.015, 0.01, 0.26]} />
            <meshBasicMaterial color="#9E8E78" />
          </mesh>
        </group>

        {/* Tape Recorder dengan LED MERAH REC berkedip! */}
        <MiniTapeRecorder3D
          position={[0.26, 0.775, 0.05]}
          rotationY={-0.38}
          scale={0.82}
          ledMode="recRed"
          frame={frame}
        />

        {/* Botol Obat + Gelas Air Minum (isyarat halus Ayah sedang sakit!) */}
        <group position={[-0.64, 0.78, 0.14]}>
          <mesh position={[0, 0.055, 0]} castShadow>
            <cylinderGeometry args={[0.032, 0.032, 0.11, 12]} />
            <meshToonMaterial color="#E6ECEF" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.115, 0]}>
            <cylinderGeometry args={[0.034, 0.034, 0.022, 12]} />
            <meshToonMaterial color="#C8463B" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0.11, 0.06, -0.02]}>
            <cylinderGeometry args={[0.038, 0.032, 0.12, 12]} />
            <meshToonMaterial color="#C8E2F2" transparent opacity={0.7} gradientMap={gradientMap} />
          </mesh>
        </group>

        {/* Lampu Meja Belajar Hangat di sisi kanan meja */}
        <group position={[0.66, 0.78, -0.14]}>
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.09, 0.1, 0.04, 14]} />
            <meshToonMaterial color="#423932" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.36, 10]} />
            <meshToonMaterial color="#423932" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[-0.04, 0.38, 0.04]} rotation={[0.2, 0, 0.35]}>
            <coneGeometry args={[0.14, 0.16, 16, 1, true]} />
            <meshToonMaterial color="#C88B44" side={THREE.DoubleSide} gradientMap={gradientMap} />
          </mesh>
          <pointLight position={[-0.12, 0.36, 0.15]} intensity={1.6} distance={5.5} color="#FFD38A" />
        </group>
      </group>

      {/* Kursi kayu di belakang meja (menghadap +Z ke kamera) */}
      <group position={[0, 0, -0.92]}>
        <ToonBox30 args={[0.5, 0.06, 0.48]} color="#68452A" position={[0, 0.44, 0]} />
        <ToonBox30 args={[0.5, 0.44, 0.06]} color="#68452A" position={[0, 0.68, -0.22]} />
      </group>
    </group>
  );
};
