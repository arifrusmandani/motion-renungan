import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getGinghamTexture, getToonGradientMap, getWoodTexture } from './toonMaterials';

export type Ep10ActEra = 'act1Afternoon' | 'act2BrightNoon' | 'act3NightLamp';

export type TableFoodState =
  | 'waitingEmptyCenter'
  | 'wholeFishOnCenter'
  | 'servingMiddleToChild'
  | 'headOnMomMiddleOnChild'
  | 'threeBigGurameFull'
  | 'threeGurameMomStillTakesHead'
  | 'nightLeftoverPlate';

export interface RuangMakanDapurIbuV4Props {
  frame: number;
  actEra: Ep10ActEra;
  foodState: TableFoodState;
  /** Frame lokal saat piring saji muncul di tengah meja (ketika Ibu meletakkannya). */
  platterAppearAtFrame?: number;
  /** Frame lokal saat potongan daging tengah hilang dari piring tengah / mendarat di piring anak. */
  stateTransitionFrame?: number;
  /** Tampilkan kusen pintu koridor di foreground kiri-depan (untuk shot anak berhenti di ambang pintu malam). */
  showDoorwayFrame?: boolean;
}

const OUTLINE = '#281912';

const ToonBox: React.FC<{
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

/**
 * Kursi makan kayu jati hangat (tinggi dudukan tepat Y = 0.44 agar menyatu presisi dengan Character3DV4 sitChair).
 */
const DiningChair3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  woodColor: string;
  cushionColor: string;
}> = ({ position, rotationY = 0, woodColor, cushionColor }) => {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Dudukan kursi (top tepat di Y = 0.44) */}
      <ToonBox
        args={[0.46, 0.05, 0.46]}
        color={woodColor}
        position={[0, 0.405, 0]}
        outline
      />
      <ToonBox
        args={[0.41, 0.024, 0.41]}
        color={cushionColor}
        position={[0, 0.432, 0]}
      />
      {/* 4 Kaki kursi */}
      {[
        [-0.19, 0.2, -0.19],
        [0.19, 0.2, -0.19],
        [-0.19, 0.2, 0.19],
        [0.19, 0.2, 0.19],
      ].map(([lx, ly, lz], i) => (
        <ToonBox
          key={i}
          args={[0.045, 0.4, 0.045]}
          color={woodColor}
          position={[lx, ly, lz]}
        />
      ))}
      {/* Sandaran punggung kursi (di sisi -Z lokal, tepat di belakang punggung karakter yang menghadap +Z) */}
      <ToonBox
        args={[0.045, 0.48, 0.045]}
        color={woodColor}
        position={[-0.19, 0.66, -0.19]}
      />
      <ToonBox
        args={[0.045, 0.48, 0.045]}
        color={woodColor}
        position={[0.19, 0.66, -0.19]}
      />
      <ToonBox
        args={[0.42, 0.09, 0.036]}
        color={woodColor}
        position={[0, 0.84, -0.19]}
        outline
      />
      <ToonBox
        args={[0.38, 0.06, 0.032]}
        color={woodColor}
        position={[0, 0.68, -0.19]}
      />
    </group>
  );
};

/**
 * Komponen Bagian Ikan Modular (Kepala, Daging Tengah Tebal, Ekor) agar perpindahan antar-piring terlihat nyata!
 */
const FishHeadPiece3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position = [0, 0, 0], rotationY = 0, scale = 1 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Bentuk segitiga kepala ikan goreng kecokelatan + tulang insang */}
      <mesh rotation={[0, 0, -Math.PI / 2]} scale={[1, 1, 0.52]} castShadow>
        <coneGeometry args={[0.068, 0.115, 12]} />
        <meshToonMaterial color="#A35A1A" gradientMap={gradientMap} />
      </mesh>
      {/* Mata ikan kecil putih-gelap agar langsung terbaca sebagai KEPALA IKAN */}
      <mesh position={[0.018, 0.022, 0.022]}>
        <sphereGeometry args={[0.013, 8, 8]} />
        <meshBasicMaterial color="#F5EBD6" />
      </mesh>
      <mesh position={[0.02, 0.022, 0.031]}>
        <sphereGeometry args={[0.007, 8, 8]} />
        <meshBasicMaterial color="#21150F" />
      </mesh>
      {/* Garis tulang/insang */}
      <mesh position={[-0.036, 0.014, 0.02]} rotation={[0, 0, 0.25]}>
        <boxGeometry args={[0.008, 0.065, 0.018]} />
        <meshBasicMaterial color="#6D390E" />
      </mesh>
    </group>
  );
};

const FishMiddleFillet3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position = [0, 0, 0], rotationY = 0, scale = 1 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Potongan daging tengah yang gemuk keemasan dengan penampang daging putih lembut */}
      <mesh scale={[1.15, 0.56, 0.92]} castShadow>
        <cylinderGeometry args={[0.075, 0.078, 0.075, 16]} />
        <meshToonMaterial color="#CB7B26" gradientMap={gradientMap} />
      </mesh>
      {/* Garis sayatan bumbu kuning-emas di punggung daging */}
      {[-0.025, 0.022].map((ox, idx) => (
        <mesh key={idx} position={[ox, 0.023, 0]} rotation={[0, 0.25, 0]}>
          <boxGeometry args={[0.012, 0.008, 0.095]} />
          <meshBasicMaterial color="#8E4D14" />
        </mesh>
      ))}
      {/* Sisi daging putih bersih yang tebal */}
      <mesh position={[0, 0.024, 0.02]} scale={[0.85, 0.3, 0.7]}>
        <sphereGeometry args={[0.055, 12, 10]} />
        <meshToonMaterial color="#FFF7E6" gradientMap={gradientMap} />
      </mesh>
    </group>
  );
};

const FishTailPiece3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
}> = ({ position = [0, 0, 0], rotationY = 0 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh rotation={[0, 0, -Math.PI / 2]} scale={[1, 1, 0.36]} castShadow>
        <coneGeometry args={[0.062, 0.095, 8]} />
        <meshToonMaterial color="#9E5618" gradientMap={gradientMap} />
      </mesh>
    </group>
  );
};

/**
 * Kepulan uap panas deterministik (tanpa Math.random).
 */
const RisingSteam3D: React.FC<{
  position: [number, number, number];
  frame: number;
  strength?: number;
}> = ({ position, frame, strength = 1 }) => {
  if (strength <= 0) return null;
  return (
    <group position={position}>
      {[0, 1, 2].map((i) => {
        const p = (frame * 0.026 + i * 0.33) % 1;
        const y = 0.03 + p * 0.22;
        const x = Math.sin(frame * 0.06 + i * 2.1) * 0.025;
        const op = Math.sin(p * Math.PI) * 0.46 * strength;
        const sc = 0.8 + p * 0.9;
        return (
          <mesh key={i} position={[x, y, 0]} scale={[sc, sc * 1.15, sc]}>
            <sphereGeometry args={[0.024, 8, 8]} />
            <meshBasicMaterial color="#FFFDF8" transparent opacity={op} />
          </mesh>
        );
      })}
    </group>
  );
};

/**
 * Piring makan pribadi (nasi putih hangat + lauk opsional di atasnya).
 */
const DinnerPlate3D: React.FC<{
  position: [number, number, number];
  hasRice?: boolean;
  topping?: 'none' | 'middleFillet' | 'fishHead';
}> = ({ position, hasRice = true, topping = 'none' }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position}>
      {/* Piring keramik krem-putih dengan bibir tipis hijau sage */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.155, 0.115, 0.024, 22]} />
        <meshToonMaterial color="#FCF7ED" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 0.013, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.128, 0.148, 22]} />
        <meshBasicMaterial color="#7FA07A" />
      </mesh>
      {hasRice ? (
        <mesh position={[-0.02, 0.03, 0]} scale={[1.05, 0.65, 0.98]} castShadow>
          <sphereGeometry args={[0.072, 16, 12]} />
          <meshToonMaterial color="#FFFDF9" gradientMap={gradientMap} />
        </mesh>
      ) : null}
      {topping === 'middleFillet' ? (
        <FishMiddleFillet3D position={[0.035, 0.052, 0.01]} rotationY={0.35} scale={0.95} />
      ) : null}
      {topping === 'fishHead' ? (
        <FishHeadPiece3D position={[0.035, 0.048, 0.01]} rotationY={-0.3} scale={0.98} />
      ) : null}
    </group>
  );
};

/**
 * Ikan Gurame Bakar Utuh Besar untuk Babak 2 (3 porsi melimpah).
 */
const WholeGrilledGuramePlatter3D: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  missingMiddle?: boolean;
  missingHead?: boolean;
}> = ({ position, rotationY = 0, missingMiddle = false, missingHead = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh scale={[1.32, 1, 0.9]} castShadow receiveShadow>
        <cylinderGeometry args={[0.175, 0.135, 0.024, 22]} />
        <meshToonMaterial color="#FAF4E8" gradientMap={gradientMap} />
      </mesh>
      {/* Alas daun pisang hijau segar */}
      <mesh position={[0, 0.014, 0]} scale={[1.22, 0.12, 0.78]}>
        <cylinderGeometry args={[0.15, 0.15, 0.02, 18]} />
        <meshToonMaterial color="#588B3E" gradientMap={gradientMap} />
      </mesh>
      {!missingHead ? <FishHeadPiece3D position={[0.115, 0.042, 0]} scale={1.08} /> : null}
      {!missingMiddle ? <FishMiddleFillet3D position={[0, 0.044, 0]} scale={1.12} /> : null}
      <FishTailPiece3D position={[-0.125, 0.038, 0]} />
      {/* Irisan tomat & timun lalapan */}
      <mesh position={[0.07, 0.028, 0.075]}>
        <cylinderGeometry args={[0.024, 0.024, 0.01, 12]} />
        <meshToonMaterial color="#D94A38" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0.11, 0.028, 0.068]}>
        <cylinderGeometry args={[0.022, 0.022, 0.01, 12]} />
        <meshToonMaterial color="#83BA52" gradientMap={gradientMap} />
      </mesh>
    </group>
  );
};

/**
 * RuangMakanDapurIbuV4 — Panggung 3D Hidup Penuh (≥ 11 gerak mikro deterministik):
 * 1. Kipas angin berdiri menoleh & bilahnya berputar
 * 2. Tirai jendela tipis berayun lembut
 * 3. Daun pisang & mangga di luar jendela bergoyang tertiup angin
 * 4. Jam dinding kayu berbandul berayun konstan (jam sesuai babak: 16:45, 12:30, 23:15)
 * 5. Uap panas mengepul dari bakul nasi
 * 6. Uap panas mengepul dari piring ikan di tengah meja
 * 7. Uap tipis dari panci di kompor belakang
 * 8. Partikel debu keemasan melayang di berkas sinar sore / lampu malam
 * 9. Sodet & centong gantung di dinding dapur berayun tipis
 * 10. Lampu gantung ruang makan berayun mikro
 * 11. State prop ikan di 3 piring berubah mulus mengikuti naskah!
 */
export const RuangMakanDapurIbuV4: React.FC<RuangMakanDapurIbuV4Props> = ({
  frame,
  actEra,
  foodState,
  platterAppearAtFrame = 0,
  stateTransitionFrame = 35,
  showDoorwayFrame = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const ginghamTex = useMemo(() => getGinghamTexture(), []);

  // Color Script 3 Babak (Tanpa Vignette Hitam Pekat!)
  const colors = useMemo(() => {
    if (actEra === 'act1Afternoon') {
      return {
        wallUpper: '#F5E5CA', // Krem keemasan sore hangat
        wallLower: '#CA9263', // Lis kayu terracotta hangat
        floorTileA: '#EAD8BC',
        floorTileB: '#D8BE9B',
        skyOutside: '#F8C46B', // Langit sore keemasan
        leafMain: '#639C44',
        leafDark: '#487930',
        curtain: '#FFF6E5',
        woodFurniture: '#8A5634',
        chairCushion: '#D98E54',
        counterBody: '#9F6B46',
        counterTop: '#DFCBB2',
        sunbeamColor: '#FFE08A',
        sunbeamOpacity: 0.16,
        pendantOn: false,
        clockHourAngle: -Math.PI * 0.78, // ~16:45 sore
        clockMinAngle: Math.PI * 0.5,
      };
    }
    if (actEra === 'act2BrightNoon') {
      return {
        wallUpper: '#EBF4EF', // Putih-sage segar & lega (20 tahun kemudian)
        wallLower: '#B88F6A',
        floorTileA: '#EFECE4',
        floorTileB: '#DCE2DC',
        skyOutside: '#BCE3FA', // Siang cerah segar
        leafMain: '#6BB550',
        leafDark: '#4D8E38',
        curtain: '#FFFFFF',
        woodFurniture: '#7D4E30',
        chairCushion: '#5D8C7B',
        counterBody: '#8C6245',
        counterTop: '#EAE6DF',
        sunbeamColor: '#FFFDF0',
        sunbeamOpacity: 0.08,
        pendantOn: false,
        clockHourAngle: -0.15, // ~12:30 siang akhir pekan
        clockMinAngle: Math.PI,
      };
    }
    // act3NightLamp — Biru malam tenang + sorot satu lampu gantung kuning keemasan hangat
    return {
      wallUpper: '#263952',
      wallLower: '#3B3438',
      floorTileA: '#2B3646',
      floorTileB: '#222C3A',
      skyOutside: '#0F1A2C',
      leafMain: '#234236',
      leafDark: '#193028',
      curtain: '#9EB2C8',
      woodFurniture: '#6D4329',
      chairCushion: '#7A5B47',
      counterBody: '#4B3A35',
      counterTop: '#6A6568',
      sunbeamColor: '#FFD275',
      sunbeamOpacity: 0,
      pendantOn: true,
      clockHourAngle: Math.PI * 0.18, // ~23:15 malam
      clockMinAngle: -Math.PI * 0.5,
    };
  }, [actEra]);

  const TABLE_Y = 0.65;
  const TABLE_Z = -0.15;

  // Gerak mikro deterministik
  const curtainSway = Math.sin(frame * 0.055) * 0.055;
  const fanHeadYaw = Math.sin(frame * 0.025) * 0.28;
  const fanBladeSpin = frame * 0.44;
  const pendulumSwing = Math.sin(frame * 0.105) * 0.2;
  const lampSway = Math.sin(frame * 0.032) * 0.016;
  const utensilSway = Math.sin(frame * 0.05 + 1.1) * 0.035;

  // State transisi lauk di piring
  const showCenterPlatter = frame >= platterAppearAtFrame;
  const passedTransition = frame >= stateTransitionFrame;

  return (
    <group>
      {/* === 1. LANTAI KERAMIK RUMAH INDONESIA === */}
      <mesh position={[0, 0, -0.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9.0, 8.0]} />
        <meshToonMaterial color={colors.floorTileA} gradientMap={gradientMap} />
      </mesh>
      {/* Pola ubin kotak-kotak halus agar perspektif lantai bergerak hidup saat kamera geser */}
      {[-3, -2, -1, 0, 1, 2, 3].map((gx) =>
        [-3, -2, -1, 0, 1, 2].map((gz) =>
          (gx + gz) % 2 === 0 ? (
            <mesh
              key={`${gx}-${gz}`}
              position={[gx * 0.72, 0.002, gz * 0.72 - 0.3]}
              rotation={[-Math.PI / 2, 0, 0]}
              receiveShadow
            >
              <planeGeometry args={[0.7, 0.7]} />
              <meshToonMaterial color={colors.floorTileB} gradientMap={gradientMap} />
            </mesh>
          ) : null,
        ),
      )}

      {/* === 2. DINDING BELAKANG DAPUR & JENDELA LUAR === */}
      {/* Dinding kiri & kanan jendela sehingga lubang jendela benar-benar tembus ke pemandangan luar */}
      <ToonBox
        args={[1.8, 3.6, 0.14]}
        color={colors.wallUpper}
        position={[-2.65, 1.8, -2.6]}
        castShadow={false}
      />
      <ToonBox
        args={[3.9, 3.6, 0.14]}
        color={colors.wallUpper}
        position={[1.35, 1.8, -2.6]}
        castShadow={false}
      />
      {/* Dinding bawah & atas jendela (lubang jendela: X = -1.75..-0.60, Y = 1.08..2.22) */}
      <ToonBox
        args={[1.2, 1.08, 0.14]}
        color={colors.wallUpper}
        position={[-1.18, 0.54, -2.6]}
        castShadow={false}
      />
      <ToonBox
        args={[1.2, 1.38, 0.14]}
        color={colors.wallUpper}
        position={[-1.18, 2.91, -2.6]}
        castShadow={false}
      />
      {/* Lis kayu bawah dinding (wainscoting hangat) */}
      <ToonBox
        args={[7.2, 0.92, 0.04]}
        color={colors.wallLower}
        position={[0, 0.46, -2.52]}
        castShadow={false}
      />
      <ToonBox
        args={[7.2, 0.06, 0.06]}
        color={colors.woodFurniture}
        position={[0, 0.93, -2.51]}
      />

      {/* Dinding Samping Kanan */}
      <ToonBox
        args={[0.14, 3.6, 6.2]}
        color={colors.wallUpper}
        position={[2.85, 1.8, -0.4]}
        castShadow={false}
      />

      {/* === 3. PEMANDANGAN LUAR JENDELA (LANGIT + DAUN PISANG BERGOYANG) === */}
      <group position={[-1.18, 1.65, -3.15]}>
        <mesh>
          <planeGeometry args={[2.2, 1.9]} />
          <meshBasicMaterial color={colors.skyOutside} />
        </mesh>
        {/* Matahari sore lembut / bintang malam */}
        {actEra === 'act1Afternoon' ? (
          <mesh position={[-0.32, 0.34, 0.02]}>
            <circleGeometry args={[0.24, 20]} />
            <meshBasicMaterial color="#FFF1B8" />
          </mesh>
        ) : actEra === 'act3NightLamp' ? (
          <>
            {[
              [-0.38, 0.38],
              [0.12, 0.44],
              [0.36, 0.22],
              [-0.12, 0.18],
            ].map(([sx, sy], idx) => (
              <mesh key={idx} position={[sx, sy, 0.02]}>
                <circleGeometry args={[0.016, 8]} />
                <meshBasicMaterial
                  color="#E8F2FF"
                  transparent
                  opacity={0.55 + Math.sin(frame * 0.08 + idx) * 0.3}
                />
              </mesh>
            ))}
          </>
        ) : null}

        {/* 3 Pelepah Daun Pisang / Mangga Bergoyang Pelan (Gerak Mikro #3) */}
        {[0, 1, 2].map((i) => {
          const sway = Math.sin(frame * 0.045 + i * 1.4) * 0.08;
          return (
            <group
              key={i}
              position={[-0.48 + i * 0.42, -0.45 + i * 0.14, 0.08 + i * 0.02]}
              rotation={[0, 0, -0.35 + i * 0.28 + sway]}
            >
              <mesh scale={[0.42, 1.35, 0.2]}>
                <sphereGeometry args={[0.28, 12, 10]} />
                <meshBasicMaterial color={i % 2 === 0 ? colors.leafMain : colors.leafDark} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Kusen Jendela Kayu + Tirai Berayun (Gerak Mikro #2) */}
      <group position={[-1.18, 1.65, -2.52]}>
        <ToonBox args={[1.24, 0.06, 0.08]} color={colors.woodFurniture} position={[0, 0.58, 0]} />
        <ToonBox args={[1.24, 0.06, 0.08]} color={colors.woodFurniture} position={[0, -0.58, 0]} />
        <ToonBox args={[0.06, 1.2, 0.08]} color={colors.woodFurniture} position={[-0.59, 0, 0]} />
        <ToonBox args={[0.06, 1.2, 0.08]} color={colors.woodFurniture} position={[0.59, 0, 0]} />
        <ToonBox args={[0.04, 1.14, 0.05]} color={colors.woodFurniture} position={[0, 0, 0]} />

        {/* Batang gorden */}
        <mesh position={[0, 0.65, 0.05]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.016, 0.016, 1.42, 10]} />
          <meshToonMaterial color="#5A3921" gradientMap={gradientMap} />
        </mesh>
        {/* Tirai tipis kiri & kanan berayun dari atas */}
        <group position={[-0.5, 0.64, 0.06]} rotation={[0, 0, curtainSway]}>
          <mesh position={[0, -0.56, 0]}>
            <boxGeometry args={[0.28, 1.14, 0.02]} />
            <meshBasicMaterial color={colors.curtain} transparent opacity={0.86} />
          </mesh>
        </group>
        <group position={[0.5, 0.64, 0.06]} rotation={[0, 0, curtainSway * 0.85]}>
          <mesh position={[0, -0.56, 0]}>
            <boxGeometry args={[0.28, 1.14, 0.02]} />
            <meshBasicMaterial color={colors.curtain} transparent opacity={0.86} />
          </mesh>
        </group>
      </group>

      {/* Berkas Sinar Sore Miring dari Jendela (Act 1 & 2) + Debu Keemasan Melayang (Gerak Mikro #8) */}
      {colors.sunbeamOpacity > 0 ? (
        <group position={[-0.65, 1.22, -1.45]} rotation={[0.22, 0, -0.46]}>
          <mesh>
            <coneGeometry args={[0.95, 2.6, 18, 1, true]} />
            <meshBasicMaterial
              color={colors.sunbeamColor}
              transparent
              opacity={colors.sunbeamOpacity + Math.sin(frame * 0.04) * 0.02}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        </group>
      ) : null}

      {/* === 4. MEJA DAPUR, KOMPOR, WAJAN & RAK PIRING DI LATAR BELAKANG === */}
      <group position={[0.88, 0, -2.18]}>
        {/* Kabinet dapur bawah */}
        <ToonBox args={[1.95, 0.82, 0.62]} color={colors.counterBody} position={[0, 0.41, 0]} outline />
        {/* Pintu lemari dapur bawah */}
        {[-0.62, 0, 0.62].map((dx, i) => (
          <ToonBox
            key={i}
            args={[0.54, 0.64, 0.03]}
            color={colors.woodFurniture}
            position={[dx, 0.4, 0.32]}
          />
        ))}
        {/* Meja keramik atas */}
        <ToonBox args={[2.02, 0.06, 0.68]} color={colors.counterTop} position={[0, 0.85, 0]} />

        {/* Kompor gas 2 tungku + wajan penggorengan & panci sayur */}
        <ToonBox args={[0.74, 0.08, 0.44]} color="#353B42" position={[-0.38, 0.92, 0]} />
        {/* Wajan hitam habis menggoreng ikan */}
        <group position={[-0.54, 0.98, 0.02]}>
          <mesh scale={[1, 0.42, 1]} castShadow>
            <sphereGeometry args={[0.16, 16, 10, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55]} />
            <meshToonMaterial color="#26292E" gradientMap={gradientMap} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[-0.2, 0.03, 0]} rotation={[0, 0, 0.25]}>
            <boxGeometry args={[0.14, 0.022, 0.028]} />
            <meshToonMaterial color="#5C3A21" gradientMap={gradientMap} />
          </mesh>
        </group>
        {/* Panci aluminium mengepul tipis (Gerak Mikro #7) */}
        <group position={[-0.2, 1.02, -0.02]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.13, 0.12, 0.14, 16]} />
            <meshToonMaterial color="#C8D0D8" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.135, 0.135, 0.02, 16]} />
            <meshToonMaterial color="#B5BEC8" gradientMap={gradientMap} />
          </mesh>
          {actEra !== 'act3NightLamp' ? (
            <RisingSteam3D position={[0, 0.09, 0]} frame={frame + 14} strength={0.65} />
          ) : null}
        </group>

        {/* Rak bumbu & toples kerupuk di sisi kanan meja dapur */}
        <ToonBox args={[0.52, 0.035, 0.24]} color={colors.woodFurniture} position={[0.55, 1.38, -0.16]} />
        {/* Toples kerupuk kaca tutup merah khas rumah Indonesia */}
        <group position={[0.56, 1.02, 0.02]}>
          <mesh>
            <cylinderGeometry args={[0.1, 0.1, 0.24, 14]} />
            <meshToonMaterial color="#F2DEC1" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.13, 0]}>
            <cylinderGeometry args={[0.105, 0.105, 0.04, 14]} />
            <meshToonMaterial color="#C83E31" gradientMap={gradientMap} />
          </mesh>
        </group>

        {/* Gantungan sodet & centong berayun halus (Gerak Mikro #9) */}
        <mesh position={[-0.38, 1.48, -0.26]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.75, 8]} />
          <meshBasicMaterial color="#4A3525" />
        </mesh>
        {[-0.54, -0.38, -0.22].map((ux, idx) => (
          <group
            key={idx}
            position={[ux, 1.47, -0.24]}
            rotation={[0, 0, utensilSway * (idx % 2 === 0 ? 1 : -0.8)]}
          >
            <mesh position={[0, -0.12, 0]}>
              <boxGeometry args={[0.016, 0.22, 0.01]} />
              <meshToonMaterial color="#BFC7D0" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0, -0.24, 0]}>
              <circleGeometry args={[0.036, 10]} />
              <meshToonMaterial color="#CFD6DE" gradientMap={gradientMap} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
      </group>

      {/* === 5. JAM DINDING KAYU BERBANDUL (Gerak Mikro #4) === */}
      <group position={[-0.18, 2.04, -2.51]}>
        <ToonBox args={[0.34, 0.48, 0.07]} color={colors.woodFurniture} outline />
        {/* Wajah jam bulat krem */}
        <mesh position={[0, 0.08, 0.04]}>
          <circleGeometry args={[0.125, 20]} />
          <meshBasicMaterial color="#FCF6E8" />
        </mesh>
        {/* Jarum jam & menit sesuai babak */}
        <group position={[0, 0.08, 0.045]} rotation={[0, 0, colors.clockHourAngle]}>
          <mesh position={[0, 0.032, 0]}>
            <boxGeometry args={[0.012, 0.068, 0.004]} />
            <meshBasicMaterial color="#221712" />
          </mesh>
        </group>
        <group position={[0, 0.08, 0.046]} rotation={[0, 0, colors.clockMinAngle]}>
          <mesh position={[0, 0.045, 0]}>
            <boxGeometry args={[0.009, 0.092, 0.004]} />
            <meshBasicMaterial color="#221712" />
          </mesh>
        </group>
        {/* Bandul kuningan berayun tiap detik */}
        <group position={[0, -0.04, 0.042]} rotation={[0, 0, pendulumSwing]}>
          <mesh position={[0, -0.08, 0]}>
            <boxGeometry args={[0.008, 0.15, 0.004]} />
            <meshBasicMaterial color="#D4A64A" />
          </mesh>
          <mesh position={[0, -0.155, 0.002]}>
            <circleGeometry args={[0.032, 14]} />
            <meshBasicMaterial color="#E6BA56" />
          </mesh>
        </group>
      </group>

      {/* === 6. KIPAS ANGIN BERDIRI BERPUTAR & MENOLEH (Gerak Mikro #1 — masuk jelas di bidang 9:16!) === */}
      <group position={[-1.22, 0, -1.78]}>
        <mesh position={[0, 0.03, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.22, 0.06, 18]} />
          <meshToonMaterial
            color={actEra === 'act3NightLamp' ? '#48586B' : '#DCE4E8'}
            gradientMap={gradientMap}
          />
        </mesh>
        <mesh position={[0, 0.6, 0]} castShadow>
          <cylinderGeometry args={[0.026, 0.032, 1.14, 12]} />
          <meshToonMaterial
            color={actEra === 'act3NightLamp' ? '#425163' : '#CFD8DE'}
            gradientMap={gradientMap}
          />
        </mesh>
        {/* Kepala kipas menoleh kiri-kanan halus */}
        <group position={[0, 1.18, 0]} rotation={[0.06, 0.48 + fanHeadYaw, 0]}>
          <mesh position={[0, 0, -0.06]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.075, 0.065, 0.14, 14]} />
            <meshToonMaterial color="#5F8D8B" gradientMap={gradientMap} />
          </mesh>
          {/* Keranjang kawat tipis */}
          <mesh position={[0, 0, 0.04]}>
            <torusGeometry args={[0.21, 0.01, 8, 24]} />
            <meshBasicMaterial color={actEra === 'act3NightLamp' ? '#4B5E73' : '#BCC8D0'} />
          </mesh>
          {/* 3 Baling-baling berputar konstan */}
          <group position={[0, 0, 0.03]} rotation={[0, 0, fanBladeSpin]}>
            {[0, 1, 2].map((b) => (
              <group key={b} rotation={[0, 0, (b * Math.PI * 2) / 3]}>
                <mesh position={[0, 0.095, 0]} scale={[0.55, 1.08, 0.15]}>
                  <sphereGeometry args={[0.082, 10, 8]} />
                  <meshToonMaterial color="#73A8A4" gradientMap={gradientMap} />
                </mesh>
              </group>
            ))}
          </group>
        </group>
      </group>

      {/* === 7. KURSI & MEJA MAKAN UTAMA DI MIDGROUND === */}
      {/* Kursi Kiri (Ibu) menghadap diagonal kanan-depan (+0.92 rad) */}
      <DiningChair3D
        position={[-0.58, 0, TABLE_Z]}
        rotationY={0.92}
        woodColor={colors.woodFurniture}
        cushionColor={colors.chairCushion}
      />
      {/* Kursi Kanan (Anak) menghadap diagonal kiri-depan (-0.92 rad) */}
      <DiningChair3D
        position={[0.58, 0, TABLE_Z]}
        rotationY={-0.92}
        woodColor={colors.woodFurniture}
        cushionColor={colors.chairCushion}
      />

      {/* Meja Makan Kayu Jati Hangat */}
      <group position={[0, 0, TABLE_Z]}>
        {/* Daun meja bertekstur kayu */}
        <mesh position={[0, TABLE_Y - 0.03, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.08, 0.06, 0.82]} />
          <meshToonMaterial map={woodTex} color={actEra === 'act2BrightNoon' ? '#C79B74' : '#B5835A'} gradientMap={gradientMap} />
        </mesh>
        {/* Taplak runner tengah (gingham hangat di Babak 1, linen krem bersih di Babak 2/3) */}
        <mesh position={[0, TABLE_Y + 0.003, 0]} receiveShadow>
          <boxGeometry args={[1.1, 0.008, 0.34]} />
          {actEra === 'act1Afternoon' ? (
            <meshToonMaterial map={ginghamTex} gradientMap={gradientMap} />
          ) : (
            <meshToonMaterial color="#EAE1D0" gradientMap={gradientMap} />
          )}
        </mesh>
        {/* 4 Kaki meja */}
        {[
          [-0.46, 0.31, -0.32],
          [0.46, 0.31, -0.32],
          [-0.46, 0.31, 0.32],
          [0.46, 0.31, 0.32],
        ].map(([tx, ty, tz], idx) => (
          <ToonBox
            key={idx}
            args={[0.06, 0.62, 0.06]}
            color={colors.woodFurniture}
            position={[tx, ty, tz]}
          />
        ))}

        {/* === PROPERTI HIDANGAN DI ATAS MEJA (SINKRON DENGAN NASKAH!) === */}
        {foodState === 'nightLeftoverPlate' ? (
          /* BABAK 3 MALAM: Hanya satu piring sisa ikan di tengah meja + segelas air hangat + piring kecil Ibu */
          <>
            {/* Piring saji sisa makan malam */}
            <group position={[-0.08, TABLE_Y + 0.016, 0.02]}>
              <mesh scale={[1.25, 1, 0.88]} castShadow receiveShadow>
                <cylinderGeometry args={[0.175, 0.13, 0.024, 22]} />
                <meshToonMaterial color="#FAF3E6" gradientMap={gradientMap} />
              </mesh>
              {/* Sisa separuh daging tengah ikan + ekor */}
              <FishMiddleFillet3D position={[0.02, 0.036, 0]} scale={0.78} rotationY={0.2} />
              <FishTailPiece3D position={[-0.1, 0.032, -0.01]} />
            </group>
            {/* Tudung saji anyaman diletakkan terbuka di samping kanan meja */}
            <group position={[0.38, TABLE_Y + 0.01, -0.12]} rotation={[0, 0, -0.18]}>
              <mesh scale={[1.1, 0.52, 0.95]} castShadow>
                <sphereGeometry args={[0.2, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
                <meshToonMaterial color="#C89B62" gradientMap={gradientMap} side={THREE.DoubleSide} />
              </mesh>
            </group>
            {/* Gelas kaca air putih */}
            <mesh position={[-0.34, TABLE_Y + 0.065, -0.16]} castShadow>
              <cylinderGeometry args={[0.038, 0.032, 0.11, 14]} />
              <meshToonMaterial color="#BEE0F2" gradientMap={gradientMap} transparent opacity={0.78} />
            </mesh>
          </>
        ) : foodState === 'threeBigGurameFull' ||
          foodState === 'threeGurameMomStillTakesHead' ? (
          /* BABAK 2 SIANG: 3 Ekor Ikan Gurame Besar Melimpah + Bakul Nasi + 2 Piring Makan */
          <>
            <WholeGrilledGuramePlatter3D
              position={[0, TABLE_Y + 0.016, -0.02]}
              missingMiddle={
                foodState === 'threeGurameMomStillTakesHead' && passedTransition
              }
              missingHead={
                foodState === 'threeGurameMomStillTakesHead' && passedTransition
              }
            />
            <WholeGrilledGuramePlatter3D
              position={[-0.04, TABLE_Y + 0.016, -0.26]}
              rotationY={0.22}
            />
            <WholeGrilledGuramePlatter3D
              position={[0.28, TABLE_Y + 0.016, -0.24]}
              rotationY={-0.2}
            />
            <RisingSteam3D position={[0, TABLE_Y + 0.06, -0.02]} frame={frame} strength={0.85} />

            {/* Piring Ibu (kiri) & Piring Anak Dewasa (kanan) */}
            <DinnerPlate3D
              position={[-0.31, TABLE_Y + 0.015, 0.08]}
              topping={
                foodState === 'threeGurameMomStillTakesHead' && passedTransition
                  ? 'fishHead'
                  : 'none'
              }
            />
            <DinnerPlate3D
              position={[0.31, TABLE_Y + 0.015, 0.08]}
              topping={
                foodState === 'threeGurameMomStillTakesHead' && passedTransition
                  ? 'middleFillet'
                  : 'none'
              }
            />
          </>
        ) : (
          /* BABAK 1 SORE: Satu ekor ikan goreng dibagi antara Anak (daging tengah) & Ibu (kepala ikan) */
          <>
            {/* Bakul nasi anyaman bambu beruap (Gerak Mikro #5) */}
            <group position={[-0.04, TABLE_Y + 0.075, -0.25]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.125, 0.095, 0.13, 16]} />
                <meshToonMaterial color="#BA8B50" gradientMap={gradientMap} />
              </mesh>
              <mesh position={[0, 0.065, 0]} scale={[1, 0.45, 1]}>
                <sphereGeometry args={[0.108, 14, 10]} />
                <meshToonMaterial color="#FFFDF9" gradientMap={gradientMap} />
              </mesh>
              <RisingSteam3D position={[0, 0.09, 0]} frame={frame + 7} strength={0.8} />
            </group>

            {/* Cobek sambal batu kecil + gelas minum */}
            <mesh position={[0.24, TABLE_Y + 0.022, -0.24]} castShadow>
              <cylinderGeometry args={[0.075, 0.055, 0.03, 14]} />
              <meshToonMaterial color="#595552" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0.24, TABLE_Y + 0.038, -0.24]} scale={[1, 0.35, 1]}>
              <sphereGeometry args={[0.052, 12, 8]} />
              <meshToonMaterial color="#C63D28" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0.42, TABLE_Y + 0.06, -0.18]} castShadow>
              <cylinderGeometry args={[0.036, 0.03, 0.1, 14]} />
              <meshToonMaterial color="#C8E6F5" gradientMap={gradientMap} transparent opacity={0.82} />
            </mesh>

            {/* Piring Saji Ikan Goreng di Tengah Meja */}
            {showCenterPlatter && foodState !== 'waitingEmptyCenter' ? (
              <group position={[0, TABLE_Y + 0.016, 0.01]}>
                <mesh scale={[1.25, 1, 0.88]} castShadow receiveShadow>
                  <cylinderGeometry args={[0.175, 0.13, 0.024, 22]} />
                  <meshToonMaterial color="#FAF3E6" gradientMap={gradientMap} />
                </mesh>

                {/* Kepala ikan masih di piring tengah sampai diambil Ibu */}
                {foodState === 'wholeFishOnCenter' ||
                foodState === 'servingMiddleToChild' ||
                (foodState === 'headOnMomMiddleOnChild' && !passedTransition) ? (
                  <FishHeadPiece3D position={[0.105, 0.038, 0]} />
                ) : null}

                {/* Daging tengah tebal hanya ada sebelum dipindahkan ke piring anak */}
                {foodState === 'wholeFishOnCenter' ||
                (foodState === 'servingMiddleToChild' && !passedTransition) ? (
                  <FishMiddleFillet3D position={[0, 0.04, 0]} />
                ) : null}

                {/* Ekor ikan tetap di piring tengah */}
                <FishTailPiece3D position={[-0.115, 0.035, 0]} />

                <RisingSteam3D position={[0, 0.06, 0]} frame={frame} strength={0.95} />
              </group>
            ) : null}

            {/* Piring Ibu (sisi kiri) */}
            <DinnerPlate3D
              position={[-0.31, TABLE_Y + 0.015, 0.08]}
              topping={
                foodState === 'headOnMomMiddleOnChild' && passedTransition
                  ? 'fishHead'
                  : 'none'
              }
            />

            {/* Piring Anak Kecil (sisi kanan) */}
            <DinnerPlate3D
              position={[0.31, TABLE_Y + 0.015, 0.08]}
              topping={
                (foodState === 'servingMiddleToChild' && passedTransition) ||
                foodState === 'headOnMomMiddleOnChild'
                  ? 'middleFillet'
                  : 'none'
              }
            />
          </>
        )}
      </group>

      {/* === 8. LAMPU GANTUNG RUANG MAKAN (Menyala Keemasan Kontras di Babak 3 Malam!) === */}
      <group position={[0, 2.55, TABLE_Z]} rotation={[0, 0, lampSway]}>
        {/* Kabel gantung */}
        <mesh position={[0, -0.32, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.64, 8]} />
          <meshBasicMaterial color="#2C221E" />
        </mesh>
        {/* Kap lampu retro hangat */}
        <mesh position={[0, -0.66, 0]} castShadow={false}>
          <coneGeometry args={[0.24, 0.16, 20, 1, true]} />
          <meshToonMaterial
            color={colors.pendantOn ? '#E69F45' : '#6A877B'}
            gradientMap={gradientMap}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Bohlam hangat */}
        <mesh position={[0, -0.71, 0]}>
          <sphereGeometry args={[0.055, 14, 12]} />
          <meshBasicMaterial color={colors.pendantOn ? '#FFF3B8' : '#EDE8DC'} />
        </mesh>

        {/* Kerucut cahaya volumetrik kuning hangat + pointLight saat malam */}
        {colors.pendantOn ? (
          <>
            <pointLight
              position={[0, -0.78, 0]}
              intensity={2.25}
              distance={5.6}
              decay={1.4}
              color="#FFCE6B"
              castShadow
            />
            <mesh position={[0, -1.52, 0]}>
              <coneGeometry args={[1.18, 1.75, 24, 1, true]} />
              <meshBasicMaterial
                color="#FFD275"
                transparent
                opacity={0.13 + Math.sin(frame * 0.05) * 0.015}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
            {/* 4 Butir debu hangat melayang di bawah sorot lampu */}
            {[0, 1, 2, 3].map((m) => {
              const mp = (frame * 0.015 + m * 0.25) % 1;
              return (
                <mesh
                  key={m}
                  position={[
                    Math.sin(frame * 0.03 + m * 1.9) * 0.42,
                    -0.95 - mp * 0.75,
                    Math.cos(frame * 0.025 + m) * 0.28,
                  ]}
                >
                  <sphereGeometry args={[0.011, 6, 6]} />
                  <meshBasicMaterial
                    color="#FFE8A6"
                    transparent
                    opacity={Math.sin(mp * Math.PI) * 0.55}
                  />
                </mesh>
              );
            })}
          </>
        ) : null}
      </group>

      {/* === 9. KUSEN PINTU KORIDOR FOREGROUND (Khusus Shot Ambang Pintu Malam) === */}
      {showDoorwayFrame ? (
        <group position={[0, 0, 1.32]}>
          {/* Dinding pembatas kiri koridor */}
          <ToonBox
            args={[1.15, 3.4, 0.16]}
            color="#1A2638"
            position={[-1.42, 1.7, 0]}
            castShadow={false}
          />
          {/* Kusen kayu ambang pintu */}
          <ToonBox
            args={[0.1, 2.75, 0.2]}
            color="#4C3120"
            position={[-0.82, 1.375, 0]}
            castShadow={false}
          />
          <ToonBox
            args={[2.6, 0.12, 0.2]}
            color="#4C3120"
            position={[0.42, 2.72, 0]}
            castShadow={false}
          />
        </group>
      ) : null}
    </group>
  );
};
