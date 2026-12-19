import React, { useMemo } from 'react';
import * as THREE from 'three';
import { DESIGN_TOKENS } from '../design/tokens';
import {
  createCalendarTexture,
  createDoctorNoteTexture,
  getGinghamTexture,
  getToonGradientMap,
  getWoodTexture,
} from './toonMaterials';

const OUTLINE = DESIGN_TOKENS.colors.atmosphere.toonOutline;

/**
 * Cangkir kopi keramik 3D lengkap dengan handle, permukaan kopi gelap, sendok opsional,
 * dan kepulan uap 3D yang bergerak naik lembut tiap frame.
 */
export const CoffeeMug3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  frame: number;
  steamStrength?: number; // 0..1
  showSpoon?: boolean;
  stirring?: boolean;
  coffeeColor?: string;
}> = ({
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
  frame,
  steamStrength = 1,
  showSpoon = false,
  stirring = false,
  coffeeColor = '#210D04',
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const stirAngle = stirring ? frame * 0.24 : 0.4;

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Badan cangkir */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.19, 0.16, 0.4, 28]} />
        <meshToonMaterial color={DESIGN_TOKENS.colors.props.ceramicCream} gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 0.2, 0]} scale={[1.07, 1.03, 1.07]}>
        <cylinderGeometry args={[0.19, 0.16, 0.4, 28]} />
        <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
      </mesh>

      {/* Handle cangkir */}
      <mesh position={[0.2, 0.21, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
        <torusGeometry args={[0.11, 0.03, 12, 24, Math.PI]} />
        <meshToonMaterial color={DESIGN_TOKENS.colors.props.ceramicCream} gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0.2, 0.21, 0]} rotation={[0, 0, -Math.PI / 2]} scale={1.18}>
        <torusGeometry args={[0.11, 0.03, 12, 24, Math.PI]} />
        <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
      </mesh>

      {/* Permukaan kopi gelap di atas mulut cangkir (y=0.404 > top cylinder 0.40) + bibir cangkir 3D */}
      <mesh position={[0, 0.404, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.168, 32]} />
        <meshToonMaterial color={coffeeColor} gradientMap={gradientMap} />
      </mesh>
      {/* Pantulan cahaya halus di permukaan kopi */}
      <mesh position={[-0.045, 0.406, -0.04]} rotation={[-Math.PI / 2, 0, 0.4]} scale={[1.4, 0.55, 1]}>
        <circleGeometry args={[0.045, 18]} />
        <meshBasicMaterial color="#593524" transparent opacity={0.45} />
      </mesh>
      {/* Bibir cangkir keramik */}
      <mesh position={[0, 0.402, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.178, 0.018, 12, 32]} />
        <meshToonMaterial color={DESIGN_TOKENS.colors.props.ceramicCream} gradientMap={gradientMap} />
      </mesh>

      {/* Riak aduk kopi konsentris saat diaduk */}
      {stirring ? (
        <mesh position={[0, 0.409, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry
            args={[
              0.035 + ((frame % 24) / 24) * 0.1,
              0.05 + ((frame % 24) / 24) * 0.1,
              28,
            ]}
          />
          <meshBasicMaterial
            color="#E8D8C2"
            transparent
            opacity={0.6 * (1 - (frame % 24) / 24)}
          />
        </mesh>
      ) : null}

      {/* Sendok teh metal */}
      {showSpoon ? (
        <group
          position={[Math.cos(stirAngle) * 0.045, 0.36, Math.sin(stirAngle) * 0.045]}
          rotation={[0.28, -stirAngle, -0.25]}
        >
          <mesh position={[0, 0.14, 0]} castShadow>
            <cylinderGeometry args={[0.015, 0.018, 0.44, 10]} />
            <meshToonMaterial color="#CFD4DB" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.14, 0]} scale={[1.45, 1.02, 1.45]}>
            <cylinderGeometry args={[0.015, 0.018, 0.44, 10]} />
            <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
          </mesh>
        </group>
      ) : null}

      {/* Kepulan Uap Kopi 3D (6 partikel halus naik berkala) */}
      {steamStrength > 0.05 ? (
        <group position={[0, 0.42, 0]}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const cycle = ((frame * 0.014 + i * 0.17) % 1);
            const y = cycle * 0.85;
            const x = Math.sin(cycle * Math.PI * 2.2 + i * 1.4) * 0.09;
            const z = Math.cos(cycle * Math.PI * 1.8 + i) * 0.04;
            const s = 0.055 + cycle * 0.14;
            const op = Math.sin(cycle * Math.PI) * 0.26 * steamStrength;
            return (
              <mesh key={i} position={[x, y, z]} scale={[s, s * 1.15, s]}>
                <sphereGeometry args={[1, 12, 12]} />
                <meshBasicMaterial
                  color="#F5EFE6"
                  transparent
                  opacity={op}
                  depthWrite={false}
                />
              </mesh>
            );
          })}
        </group>
      ) : null}
    </group>
  );
};

/**
 * Toples gula kaca dengan label & sendok kecil di samping cangkir.
 */
export const SugarJar3D: React.FC<{ position?: [number, number, number] }> = ({
  position = [0.65, 0, -0.15],
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position}>
      {/* Isi gula kristal putih krem */}
      <mesh position={[0, 0.18, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.17, 0.34, 24]} />
        <meshToonMaterial color="#EFE7D8" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 0.18, 0]} scale={[1.07, 1.03, 1.07]}>
        <cylinderGeometry args={[0.17, 0.17, 0.34, 24]} />
        <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
      </mesh>
      {/* Tutup merah rumah tangga */}
      <mesh position={[0, 0.39, 0]} castShadow>
        <cylinderGeometry args={[0.185, 0.185, 0.08, 24]} />
        <meshToonMaterial color="#A83A32" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 0.39, 0]} scale={[1.06, 1.12, 1.06]}>
        <cylinderGeometry args={[0.185, 0.185, 0.08, 24]} />
        <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

/**
 * Kursi kayu ruang makan (juga menjadi simbol emosional saat kosong di Act 2 & Act 4!).
 */
export const WoodenChair3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
}> = ({ position = [0, 0, 0], rotationY = 0 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Dudukan */}
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.09, 0.88]} />
        <meshToonMaterial map={woodTex} gradientMap={gradientMap} />
      </mesh>
      {/* Sandaran */}
      <mesh position={[0, 1.18, -0.4]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 1.18, 0.09]} />
        <meshToonMaterial map={woodTex} gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 1.18, -0.4]} scale={[1.03, 1.02, 1.3]}>
        <boxGeometry args={[0.92, 1.18, 0.09]} />
        <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
      </mesh>
      {/* 4 kaki kursi */}
      {[
        [-0.38, 0.27, -0.36],
        [0.38, 0.27, -0.36],
        [-0.38, 0.27, 0.36],
        [0.38, 0.27, 0.36],
      ].map((p, idx) => (
        <mesh key={idx} position={p as [number, number, number]} castShadow>
          <boxGeometry args={[0.08, 0.55, 0.08]} />
          <meshToonMaterial map={woodTex} gradientMap={gradientMap} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Set Ruang Makan 3D Indonesia: dinding sudut, jendela siang/hujan + rintik hujan animasi,
 * rak latar, meja makan taplak kotak-kotak merah-krem.
 */
export const DiningRoomSet3D: React.FC<{
  frame: number;
  weather?: 'morning' | 'rain' | 'night';
  showEmptyChair?: boolean;
  showTable?: boolean;
}> = ({ frame, weather = 'morning', showEmptyChair = false, showTable = true }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const gingham = useMemo(() => getGinghamTexture(), []);
  const wood = useMemo(() => getWoodTexture(), []);

  const wallColor =
    weather === 'night'
      ? '#494B57'
      : weather === 'rain'
        ? '#6D6C74'
        : '#847F7C';

  const skyColor =
    weather === 'night'
      ? '#1D233D'
      : weather === 'rain'
        ? '#738594'
        : '#A6C7D6';

  return (
    <group>
      {/* Lantai */}
      <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshToonMaterial color="#7B6B5C" gradientMap={gradientMap} />
      </mesh>

      {/* Dinding belakang */}
      <mesh position={[0, 3.0, -3.2]} receiveShadow>
        <planeGeometry args={[14, 8]} />
        <meshToonMaterial color={wallColor} gradientMap={gradientMap} />
      </mesh>

      {/* Dinding samping kiri untuk efek sudut ruang 3D */}
      <mesh position={[-3.4, 3.0, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshToonMaterial color="#6A656B" gradientMap={gradientMap} />
      </mesh>

      {/* List dinding bawah */}
      <mesh position={[0, 0.15, -3.14]}>
        <boxGeometry args={[14, 0.25, 0.08]} />
        <meshToonMaterial color="#584C46" gradientMap={gradientMap} />
      </mesh>

      {/* JENDELA 3D DI DINDING BELAKANG */}
      <group position={[0.1, 2.55, -3.12]}>
        {/* Langit luar */}
        <mesh position={[0, 0, -0.04]}>
          <planeGeometry args={[3.3, 2.2]} />
          <meshBasicMaterial color={skyColor} />
        </mesh>

        {/* Siluet pepohonan rapi di dalam batas kaca jendela (tidak tembus ke bawah kusen) */}
        <mesh position={[-0.88, -1.06, -0.02]}>
          <circleGeometry args={[0.82, 24, 0, Math.PI]} />
          <meshBasicMaterial color={weather === 'night' ? '#1E3321' : '#537D36'} />
        </mesh>
        <mesh position={[0.72, -1.06, -0.02]}>
          <circleGeometry args={[0.92, 24, 0, Math.PI]} />
          <meshBasicMaterial color={weather === 'night' ? '#192B1C' : '#65943B'} />
        </mesh>

        {/* Tetes hujan diagonal animasi saat cuaca hujan */}
        {weather === 'rain' ? (
          <group position={[0, 0, 0.01]}>
            {Array.from({ length: 24 }).map((_, i) => {
              const rx = -1.45 + ((i * 0.37) % 2.9);
              const speed = 0.065 + (i % 4) * 0.015;
              const ry = 1.0 - (((frame * speed + i * 0.23) % 1) * 2.0);
              return (
                <mesh key={i} position={[rx, ry, 0]} rotation={[0, 0, -0.18]}>
                  <planeGeometry args={[0.024, 0.26]} />
                  <meshBasicMaterial color="#DCE8F2" transparent opacity={0.55} />
                </mesh>
              );
            })}
          </group>
        ) : null}

        {/* Bingkai jendela krem 3D (#D6CDAC) */}
        {[
          { pos: [0, 1.12, 0.04], size: [3.55, 0.16, 0.16] },
          { pos: [0, -1.12, 0.04], size: [3.55, 0.18, 0.22] },
          { pos: [-1.7, 0, 0.04], size: [0.16, 2.36, 0.16] },
          { pos: [1.7, 0, 0.04], size: [0.16, 2.36, 0.16] },
          { pos: [0, 0, 0.04], size: [0.1, 2.24, 0.12] },
          { pos: [0, 0.05, 0.04], size: [3.35, 0.1, 0.12] },
        ].map((b, idx) => (
          <group key={idx} position={b.pos as [number, number, number]}>
            <mesh castShadow receiveShadow>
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

      {/* Rak kecil di dinding kiri untuk memperkaya latar belakang */}
      <group position={[-2.1, 2.15, -3.02]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.1, 0.09, 0.34]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[-0.25, 0.24, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.13, 0.38, 18]} />
          <meshToonMaterial color="#A83A32" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.18, 0.19, 0]} castShadow>
          <boxGeometry args={[0.24, 0.28, 0.2]} />
          <meshToonMaterial color="#D9B768" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* MEJA MAKAN + TAPLAK KOTAK MERAH-KREM + KAKI KAYU */}
      {showTable ? (
        <group position={[0, 0.56, 0.72]}>
          <mesh receiveShadow castShadow>
            <boxGeometry args={[3.4, 0.14, 1.85]} />
            <meshToonMaterial map={gingham} gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, -0.22, 0.91]} receiveShadow>
            <boxGeometry args={[3.4, 0.44, 0.05]} />
            <meshToonMaterial map={gingham} gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.075, 0.925]}>
            <boxGeometry args={[3.42, 0.025, 0.025]} />
            <meshBasicMaterial color={OUTLINE} />
          </mesh>
          {[
            [-1.55, -0.58, -0.8],
            [1.55, -0.58, -0.8],
            [-1.55, -0.58, 0.8],
            [1.55, -0.58, 0.8],
          ].map((lp, idx) => (
            <mesh key={idx} position={lp as [number, number, number]} castShadow>
              <boxGeometry args={[0.12, 1.16, 0.12]} />
              <meshToonMaterial map={wood} gradientMap={gradientMap} />
            </mesh>
          ))}
        </group>
      ) : null}

      {/* Kursi Ayah (terlihat kosong penuh makna saat showEmptyChair=true) */}
      {showEmptyChair ? (
        <WoodenChair3D position={[0, -0.52, -0.45]} rotationY={0.08} />
      ) : null}
    </group>
  );
};

/**
 * Set Dinding Kalender 3D dengan tangan stickman menggambar lingkaran merah.
 */
export const CalendarWallSet3D: React.FC<{
  monthLabel: string;
  circledDays: number[];
  activeDay?: number;
  circleProgress: number;
}> = ({ monthLabel, circledDays, activeDay, circleProgress }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const calTex = useMemo(
    () => createCalendarTexture(monthLabel, circledDays, circleProgress, activeDay),
    [monthLabel, circledDays, circleProgress, activeDay],
  );

  // Hitung koordinat tepat di posisi tanggal activeDay pada papan 2.35 x 3.15
  const startOffset = monthLabel.includes('2026') ? 6 : 2;
  const daySlot = activeDay ? startOffset + activeDay - 1 : 14;
  const dayCol = daySlot % 7;
  const dayRow = Math.floor(daySlot / 7);
  const cxPx = 56 + dayCol * 66;
  const cyPx = 310 + dayRow * 72 - 11;
  const baseX = (cxPx / 512 - 0.5) * 2.35;
  const baseY = (0.5 - cyPx / 680) * 3.15;

  const angle = -Math.PI * 0.5 + Math.PI * 2.08 * Math.min(1, Math.max(0, circleProgress));
  const penTipX = baseX + Math.cos(angle) * 0.13;
  const penTipY = baseY - Math.sin(angle) * 0.11;

  return (
    <group>
      {/* Dinding latar */}
      <mesh position={[0, 0, -0.6]} receiveShadow>
        <planeGeometry args={[10, 12]} />
        <meshToonMaterial color="#5E585E" gradientMap={gradientMap} />
      </mesh>

      {/* Papan Kalender 3D */}
      <group position={[0, 0.05, 0]} rotation={[0.04, -0.06, 0.015]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.35, 3.15, 0.05]} />
          <meshToonMaterial map={calTex} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.02, 1.015, 1.4]}>
          <boxGeometry args={[2.35, 3.15, 0.05]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>

        {/* Paku & pengait kalender di atas */}
        <mesh position={[0, 1.62, 0.04]}>
          <sphereGeometry args={[0.055, 14, 14]} />
          <meshBasicMaterial color={OUTLINE} />
        </mesh>

        {/* Spidol merah + tangan stickman tepat menelusuri lingkaran tanggal */}
        {activeDay && circleProgress > 0.02 && circleProgress < 0.99 ? (
          <group position={[penTipX + 0.36, penTipY - 0.25, 0.14]} rotation={[0.12, -0.16, -0.58]}>
            {/* Badan spidol putih */}
            <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.045, 0.045, 0.72, 14]} />
              <meshToonMaterial color="#EAEAEA" gradientMap={gradientMap} />
            </mesh>
            {/* Ujung spidol merah */}
            <mesh position={[-0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.022, 0.045, 0.12, 14]} />
              <meshBasicMaterial color="#C30819" />
            </mesh>
            {/* Tangan stickman */}
            <mesh position={[0.25, 0, 0]}>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshBasicMaterial color={OUTLINE} />
            </mesh>
            <mesh position={[0.78, -0.1, 0]} rotation={[0, 0, Math.PI / 2 - 0.15]}>
              <cylinderGeometry args={[0.055, 0.055, 1.0, 12]} />
              <meshBasicMaterial color={OUTLINE} />
            </mesh>
          </group>
        ) : null}
      </group>
    </group>
  );
};

/**
 * Set Meja Kamar & Catatan Dokter 3D (momen penemuan Act 3).
 */
export const DoctorDeskSet3D: React.FC<{ highlightProgress: number }> = ({
  highlightProgress,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);
  const noteTex = useMemo(
    () => createDoctorNoteTexture(highlightProgress),
    [highlightProgress],
  );

  return (
    <group>
      {/* Meja kayu hangat */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshToonMaterial map={wood} gradientMap={gradientMap} />
      </mesh>

      {/* Kertas Catatan Medis 3D terbuka di meja */}
      <group position={[-0.08, 0.03, 0.05]} rotation={[-Math.PI / 2, 0, -0.07]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.1, 2.7, 0.025]} />
          <meshToonMaterial map={noteTex} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.02, 1.015, 1.5]}>
          <boxGeometry args={[2.1, 2.7, 0.025]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
      </group>

      {/* Botol obat amber di sudut meja */}
      <group position={[1.38, 0.28, -0.68]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.2, 0.2, 0.56, 20]} />
          <meshToonMaterial color="#7D3E12" gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.08, 1.04, 1.08]}>
          <cylinderGeometry args={[0.2, 0.2, 0.56, 20]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
        {/* Label obat putih */}
        <mesh position={[0, -0.02, 0]}>
          <cylinderGeometry args={[0.206, 0.206, 0.26, 20]} />
          <meshToonMaterial color="#EFE7D8" gradientMap={gradientMap} />
        </mesh>
        {/* Tutup botol putih */}
        <mesh position={[0, 0.34, 0]} castShadow>
          <cylinderGeometry args={[0.17, 0.17, 0.14, 20]} />
          <meshToonMaterial color="#E6E4DF" gradientMap={gradientMap} />
        </mesh>
      </group>
    </group>
  );
};
