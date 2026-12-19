import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = '#221814';

const ToonBox12: React.FC<{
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
 * Tirai Hujan Berlapis Deterministik + Lingkaran Riak Genangan Air di Aspal.
 */
const RainStreaksAndPuddles3D: React.FC<{
  frame: number;
  slantZ?: number;
  slantX?: number;
  zMin?: number;
  zMax?: number;
  intensity?: number;
  showRipples?: boolean;
}> = ({
  frame,
  slantZ = 0,
  slantX = -0.14,
  zMin = -1.2,
  zMax = 2.4,
  intensity = 1,
  showRipples = true,
}) => {
  const streaks = useMemo(() => {
    const arr: Array<{ x: number; z: number; phase: number; speed: number; len: number }> = [];
    for (let i = 0; i < 46; i++) {
      const fx = ((i * 37) % 100) / 100;
      const fz = ((i * 61) % 100) / 100;
      arr.push({
        x: -2.4 + fx * 4.8,
        z: zMin + fz * (zMax - zMin),
        phase: ((i * 29) % 100) / 100,
        speed: 0.085 + (i % 4) * 0.015,
        len: 0.28 + (i % 3) * 0.08,
      });
    }
    return arr;
  }, [zMin, zMax]);

  return (
    <group>
      {streaks.map((s, idx) => {
        const p = (frame * s.speed + s.phase) % 1;
        const y = 3.1 - p * 3.1;
        const x = s.x + p * slantX * 2.4;
        const z = s.z + p * slantZ * 2.4;
        return (
          <mesh
            key={idx}
            position={[x, y, z]}
            rotation={[slantZ, 0, -slantX]}
          >
            <boxGeometry args={[0.009, s.len, 0.009]} />
            <meshBasicMaterial
              color="#CFE6FA"
              transparent
              opacity={0.42 * intensity}
            />
          </mesh>
        );
      })}

      {showRipples
        ? [-1.6, -0.9, -0.2, 0.5, 1.2, 1.8].map((rx, idx) => {
            const rp = (frame * 0.045 + idx * 0.19) % 1;
            const rz = 0.65 + (idx % 3) * 0.52;
            const rad = 0.04 + rp * 0.22;
            return (
              <mesh
                key={`rip-${idx}`}
                position={[rx, 0.006, rz]}
                rotation={[-Math.PI / 2, 0, 0]}
              >
                <ringGeometry args={[rad, rad + 0.014, 18]} />
                <meshBasicMaterial
                  color="#DCEEFF"
                  transparent
                  opacity={(1 - rp) * 0.45 * intensity}
                />
              </mesh>
            );
          })
        : null}
    </group>
  );
};

/**
 * MotorBebek3D — Motor Bebek Klasik Indonesia (Arah depan lokal = +Z, selaras dengan Character3DV4!).
 * - Dudukan jok tepat Y = 0.66, stang tepat Y = 0.87, Z = +0.32 (tangan Bapak menempel presisi!).
 * - Mendukung jok dibuka (seatOpen) memperlihatkan 1 jas hujan biru di bagasi, roda berputar, & lampu depan menyala!
 */
export const MotorBebek3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  wheelSpin?: number;
  seatOpen?: boolean;
  showRaincoatInBagasi?: boolean;
  headlightOn?: boolean;
  parkedStand?: boolean;
}> = ({
  position = [0, 0, 0],
  rotationY = 0,
  wheelSpin = 0,
  seatOpen = false,
  showRaincoatInBagasi = false,
  headlightOn = false,
  parkedStand = false,
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  const renderWheel = (wz: number) => (
    <group position={[0, 0.24, wz]} rotation={[wheelSpin, 0, 0]}>
      {/* Ban karet hitam (torus di bidang YZ -> rotasi Y 90°) */}
      <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
        <torusGeometry args={[0.19, 0.052, 12, 24]} />
        <meshToonMaterial color="#24272C" gradientMap={gradientMap} />
      </mesh>
      {/* Velg perak */}
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.14, 0.016, 10, 20]} />
        <meshToonMaterial color="#CFD7DF" gradientMap={gradientMap} />
      </mesh>
      {/* Palang jari-jari roda agar putaran roda terlihat nyata! */}
      {[0, 1, 2].map((sp) => (
        <mesh key={sp} rotation={[(sp * Math.PI) / 3, 0, 0]}>
          <boxGeometry args={[0.02, 0.28, 0.022]} />
          <meshBasicMaterial color="#BCC6D0" />
        </mesh>
      ))}
    </group>
  );

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Roda Belakang (-0.46) & Roda Depan (+0.52) */}
      {renderWheel(-0.46)}
      {renderWheel(0.52)}

      {/* Bodi belakang & tengah motor bebek (biru-tua klasik + sayap krem) */}
      <ToonBox12
        args={[0.24, 0.22, 0.72]}
        color="#2A4058"
        position={[0, 0.5, -0.22]}
        outline
      />
      {/* Garis stiker bodi klasik emas-putih */}
      <mesh position={[0.124, 0.52, -0.24]}>
        <boxGeometry args={[0.008, 0.045, 0.56]} />
        <meshBasicMaterial color="#E6B85C" />
      </mesh>
      <mesh position={[-0.124, 0.52, -0.24]}>
        <boxGeometry args={[0.008, 0.045, 0.56]} />
        <meshBasicMaterial color="#E6B85C" />
      </mesh>

      {/* Bagasi bawah jok (terlihat saat jok dibuka!) */}
      <ToonBox12
        args={[0.21, 0.08, 0.58]}
        color="#1C2026"
        position={[0, 0.6, -0.2]}
      />
      {seatOpen && showRaincoatInBagasi ? (
        /* Satu lipatan jas hujan biru di dalam bagasi motor! */
        <ToonBox12
          args={[0.17, 0.055, 0.24]}
          color="#2E82D1"
          position={[0, 0.65, -0.22]}
          outline
        />
      ) : null}

      {/* Jok Panjang Hitam (berengsel di depan Z = +0.10, top normal di Y = 0.66) */}
      <group
        position={[0, 0.625, 0.1]}
        rotation={[seatOpen ? 0.68 : 0, 0, 0]}
      >
        <ToonBox12
          args={[0.25, 0.07, 0.66]}
          color="#25282E"
          position={[0, 0.0, -0.32]}
          outline
        />
      </group>

      {/* Behel pegangan besi belakang & lampu rem merah */}
      <ToonBox12
        args={[0.22, 0.035, 0.14]}
        color="#C4CDD6"
        position={[0, 0.64, -0.6]}
      />
      <mesh position={[0, 0.53, -0.59]}>
        <boxGeometry args={[0.14, 0.07, 0.03]} />
        <meshBasicMaterial color={headlightOn ? '#FF4B3E' : '#B82E26'} />
      </mesh>

      {/* Mesin tengah, pijakan kaki & knalpot perak */}
      <ToonBox12
        args={[0.2, 0.18, 0.34]}
        color="#8F99A3"
        position={[0, 0.31, -0.02]}
      />
      {/* Footpegs depan & belakang */}
      <mesh position={[0, 0.26, 0.06]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.016, 0.016, 0.44, 8]} />
        <meshBasicMaterial color="#2C3036" />
      </mesh>
      <mesh position={[0, 0.32, -0.34]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.015, 0.015, 0.42, 8]} />
        <meshBasicMaterial color="#2C3036" />
      </mesh>
      {/* Knalpot krom di sisi kanan */}
      <mesh position={[-0.15, 0.28, -0.28]} rotation={[Math.PI / 2 - 0.08, 0, 0]}>
        <cylinderGeometry args={[0.036, 0.028, 0.58, 12]} />
        <meshToonMaterial color="#D5DCE3" gradientMap={gradientMap} />
      </mesh>

      {/* Standar samping saat parkir */}
      {parkedStand ? (
        <mesh position={[0.12, 0.13, -0.08]} rotation={[0, 0, -0.35]}>
          <cylinderGeometry args={[0.012, 0.012, 0.28, 8]} />
          <meshBasicMaterial color="#343940" />
        </mesh>
      ) : null}

      {/* Sayap pelindung kaki depan (Leg Shield krem klasik motor bebek Indonesia!) */}
      <ToonBox12
        args={[0.42, 0.46, 0.1]}
        color="#EFE7D6"
        position={[0, 0.52, 0.34]}
        rotation={[-0.22, 0, 0]}
        outline
      />
      {/* Spakbor depan & garpu teleskopik */}
      <ToonBox12
        args={[0.16, 0.07, 0.28]}
        color="#2A4058"
        position={[0, 0.45, 0.48]}
        rotation={[0.2, 0, 0]}
      />
      {[-0.07, 0.07].map((fx, i) => (
        <mesh key={i} position={[fx, 0.54, 0.42]} rotation={[-0.26, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.62, 10]} />
          <meshToonMaterial color="#C8D1DA" gradientMap={gradientMap} />
        </mesh>
      ))}

      {/* Batok Kepala, Lampu Depan & Stang (Y = 0.87, Z = +0.32 tepat di telapak tangan Bapak!) */}
      <ToonBox12
        args={[0.3, 0.14, 0.18]}
        color="#2A4058"
        position={[0, 0.88, 0.34]}
        outline
      />
      {/* Genggaman stang kiri & kanan */}
      <mesh position={[0, 0.87, 0.32]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 0.56, 10]} />
        <meshToonMaterial color="#23272D" gradientMap={gradientMap} />
      </mesh>
      {/* Spion kiri & kanan */}
      {[-0.22, 0.22].map((mx, idx) => (
        <group key={idx} position={[mx, 0.96, 0.31]}>
          <mesh rotation={[0, 0, idx === 0 ? 0.3 : -0.3]}>
            <cylinderGeometry args={[0.007, 0.007, 0.14, 6]} />
            <meshBasicMaterial color="#B8C2CC" />
          </mesh>
          <mesh position={[idx === 0 ? -0.04 : 0.04, 0.07, 0]}>
            <boxGeometry args={[0.08, 0.05, 0.02]} />
            <meshToonMaterial color="#23272D" gradientMap={gradientMap} />
          </mesh>
        </group>
      ))}

      {/* Kaca Lampu Depan + Sorot Cahaya Kuning Keemasan Membelah Hujan! */}
      <mesh position={[0, 0.88, 0.435]}>
        <boxGeometry args={[0.16, 0.095, 0.02]} />
        <meshBasicMaterial color={headlightOn ? '#FFF4BD' : '#DCE6EE'} />
      </mesh>
      {headlightOn ? (
        <>
          <pointLight
            position={[0, 0.88, 0.62]}
            intensity={2.1}
            distance={5.5}
            color="#FFD578"
          />
          <mesh
            position={[0, 0.56, 1.75]}
            rotation={[-Math.PI / 2 + 0.22, 0, 0]}
          >
            <coneGeometry args={[0.78, 2.65, 20, 1, true]} />
            <meshBasicMaterial
              color="#FFD87D"
              transparent
              opacity={0.17}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        </>
      ) : null}
    </group>
  );
};

/**
 * 1. RUKO PINGGIR JALAN SAAT HUJAN DERAS (Babak 1)
 */
export const RukoHujanSoreSet3D: React.FC<{
  frame: number;
  seatOpen?: boolean;
  showBagasiRaincoat?: boolean;
}> = ({ frame, seatOpen = false, showBagasiRaincoat = false }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  return (
    <group>
      {/* Langit mendung biru-kelabu sore */}
      <mesh position={[0, 2.5, -3.5]}>
        <planeGeometry args={[12, 6]} />
        <meshBasicMaterial color="#42586E" />
      </mesh>

      {/* Jalan aspal basah gelap di depan teras ruko */}
      <mesh position={[0, 0, 1.35]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 3.8]} />
        <meshToonMaterial color="#313B47" gradientMap={gradientMap} />
      </mesh>

      {/* Lantai teras ruko beton kering sedikit lebih tinggi */}
      <ToonBox12
        args={[7.5, 0.08, 2.3]}
        color="#B8B2A6"
        position={[0, -0.02, -1.15]}
        castShadow={false}
      />
      {/* Garis tepi kanopi teras */}
      <ToonBox12
        args={[7.5, 0.09, 0.12]}
        color="#8E877C"
        position={[0, -0.01, 0.02]}
      />

      {/* Dinding Ruko & Rolling Door Besi Abu-Abu Tutup */}
      <ToonBox12
        args={[7.5, 3.6, 0.18]}
        color="#D8D0C2"
        position={[0, 1.8, -2.2]}
        castShadow={false}
      />
      {/* Rolling door bergaris horizontal */}
      <ToonBox12
        args={[2.35, 2.35, 0.08]}
        color="#6E7B88"
        position={[-0.15, 1.18, -2.08]}
        outline
      />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((r) => (
        <mesh key={r} position={[-0.15, 0.25 + r * 0.27, -2.03]}>
          <boxGeometry args={[2.28, 0.025, 0.02]} />
          <meshBasicMaterial color="#4D5863" />
        </mesh>
      ))}
      {/* Pilar ruko kiri & kanan */}
      <ToonBox12 args={[0.36, 3.6, 0.36]} color="#C88B5C" position={[-1.65, 1.8, -2.02]} />
      <ToonBox12 args={[0.36, 3.6, 0.36]} color="#C88B5C" position={[1.45, 1.8, -2.02]} />

      {/* Plang toko & kanopi seng ruko di atas */}
      <ToonBox12
        args={[3.4, 0.44, 0.12]}
        color="#335C67"
        position={[-0.1, 2.68, -1.98]}
        outline
      />
      <ToonBox12
        args={[7.5, 0.12, 2.45]}
        color="#566370"
        position={[0, 2.95, -1.05]}
        rotation={[0.08, 0, 0]}
      />
      {/* Bohlam kuning kecil di langit-langit teras ruko */}
      <mesh position={[-0.1, 2.76, -0.95]}>
        <sphereGeometry args={[0.06, 12, 10]} />
        <meshBasicMaterial color="#FFE8A3" />
      </mesh>
      <pointLight position={[-0.1, 2.6, -0.95]} intensity={1.1} distance={4.5} color="#FFD584" />

      {/* Motor Bebek Bapak terparkir miring di tepi teras ruko */}
      <MotorBebek3D
        position={[-0.58, 0.02, -0.78]}
        rotationY={1.18}
        seatOpen={seatOpen}
        showRaincoatInBagasi={showBagasiRaincoat}
        parkedStand
      />

      {/* Tirai Hujan Deras & Riak Genangan Air di Luar Kanopi Ruko (Z > 0.15) */}
      <RainStreaksAndPuddles3D
        frame={frame}
        slantX={-0.16}
        zMin={0.22}
        zMax={2.55}
        intensity={1.0}
        showRipples
      />
    </group>
  );
};

/**
 * 2. JALAN RAYA HUJAN SORE — MOTOR MELAJU NYATA (Babak 2 Dynamic Scrolling Stage!)
 */
export const JalanHujanMotorMelajuSet3D: React.FC<{
  frame: number;
  children?: React.ReactNode;
}> = ({ frame, children }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);

  const wheelSpin = frame * 0.56;
  const roadBounceY = Math.sin(frame * 0.42) * 0.01;
  const roadPitch = Math.sin(frame * 0.28) * 0.008;

  // Offset gulir jalanan ke kiri (-X) karena motor menghadap ke kanan (+X, rotationY = +PI/2)
  const scrollFast = (frame * 0.14) % 1.6;
  const scrollMid = (frame * 0.075) % 4.4;
  const scrollSlow = (frame * 0.035) % 5.2;

  return (
    <group>
      {/* Langit badai hujan sore biru-kelabu gelap */}
      <mesh position={[0, 2.6, -4.8]}>
        <planeGeometry args={[18, 6.5]} />
        <meshBasicMaterial color="#26394F" />
      </mesh>
      <mesh position={[0, 0.85, -4.75]}>
        <planeGeometry args={[18, 1.8]} />
        <meshBasicMaterial color="#3E566E" />
      </mesh>

      {/* Jalan Raya Aspal Basah Mengilap */}
      <mesh position={[0, 0, 0.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 5.2]} />
        <meshToonMaterial color="#27313D" gradientMap={gradientMap} />
      </mesh>
      {/* Pantulan cahaya lampu depan kuning memanjang di aspal basah! */}
      <mesh position={[1.35, 0.005, 0.02]} rotation={[-Math.PI / 2, 0, 0]} scale={[2.2, 0.55, 1]}>
        <circleGeometry args={[0.55, 20]} />
        <meshBasicMaterial color="#FFD678" transparent opacity={0.26} />
      </mesh>

      {/* Marka Garis Putus-Putus Putih Mengalir Cepat ke Belakang (-X) */}
      {[-3, -2, -1, 0, 1, 2, 3, 4].map((m) => (
        <mesh
          key={m}
          position={[m * 1.6 - scrollFast, 0.006, 0.55]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.78, 0.09]} />
          <meshBasicMaterial color="#CFD9E2" />
        </mesh>
      ))}

      {/* Trotoar, Pohon & Tiang Lampu Jalan Mengalir Parallax di Belakang! */}
      <ToonBox12 args={[18, 0.1, 1.2]} color="#49535E" position={[0, 0.02, -1.45]} castShadow={false} />

      {[-1, 0, 1, 2].map((idx) => {
        const px = idx * 4.4 - scrollMid - 1.2;
        return (
          <group key={`lamp-${idx}`} position={[px, 0, -1.15]}>
            <mesh position={[0, 1.45, 0]}>
              <cylinderGeometry args={[0.04, 0.05, 2.9, 8]} />
              <meshToonMaterial color="#37424F" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[0, 2.8, 0.32]}>
              <sphereGeometry args={[0.09, 12, 10]} />
              <meshBasicMaterial color="#FFE6A3" />
            </mesh>
            <mesh position={[0, 1.5, 0.32]}>
              <coneGeometry args={[0.95, 2.5, 16, 1, true]} />
              <meshBasicMaterial
                color="#FFD278"
                transparent
                opacity={0.11}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </group>
        );
      })}

      {[-1, 0, 1, 2].map((idx) => {
        const bx = idx * 5.2 - scrollSlow - 0.8;
        return (
          <group key={`bg-${idx}`} position={[bx, 0, -2.85]}>
            <ToonBox12 args={[1.9, 2.1, 1.1]} color="#1E2C3D" position={[0, 1.05, 0]} castShadow={false} />
            <mesh position={[-0.38, 1.1, 0.57]}>
              <planeGeometry args={[0.42, 0.44]} />
              <meshBasicMaterial color="#FFCF75" />
            </mesh>
            <group position={[1.55, 0, 0.45]}>
              <mesh position={[0, 0.85, 0]}>
                <cylinderGeometry args={[0.08, 0.11, 1.7, 8]} />
                <meshBasicMaterial color="#2D231E" />
              </mesh>
              <mesh position={[0, 1.9, 0]}>
                <sphereGeometry args={[0.62, 12, 10]} />
                <meshToonMaterial color="#234238" gradientMap={gradientMap} />
              </mesh>
            </group>
          </group>
        );
      })}

      {/* Grup Motor + Penumpang Memantul Halus Bersama Suspensi */}
      <group position={[-0.12, roadBounceY, 0.0]} rotation={[0, 0, roadPitch]}>
        <MotorBebek3D
          position={[0, 0, 0]}
          rotationY={Math.PI / 2}
          wheelSpin={wheelSpin}
          headlightOn
        />
        {children}
      </group>

      {/* Cipratan Air Roda Belakang & Depan */}
      {[0, 1, 2].map((sp) => {
        const p = (frame * 0.14 + sp * 0.33) % 1;
        return (
          <mesh
            key={sp}
            position={[-0.65 - p * 0.45, 0.08 + Math.sin(p * Math.PI) * 0.12, (sp - 1) * 0.06]}
          >
            <sphereGeometry args={[0.028 * (1 - p * 0.5), 8, 8]} />
            <meshBasicMaterial color="#CFE8FC" transparent opacity={(1 - p) * 0.55} />
          </mesh>
        );
      })}

      {/* Hujan Deras Miring ke Belakang Saat Motor Menerobos Hujan! */}
      <RainStreaksAndPuddles3D
        frame={frame}
        slantX={-0.38}
        zMin={-1.0}
        zMax={2.1}
        intensity={1.15}
        showRipples
      />
    </group>
  );
};

/**
 * 3. TERAS RUMAH LAMPU KUNING HANGAT (Babak 3 — Silence Drop Sanctuary!)
 */
export const TerasRumahHangatHujanSet3D: React.FC<{
  frame: number;
  puddleGrowStartFrame?: number;
}> = ({ frame, puddleGrowStartFrame = 0 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  const puddleScale = Math.min(1, Math.max(0.25, (frame - puddleGrowStartFrame) / 140));

  return (
    <group>
      {/* Langit petang hujan tenang di luar halaman */}
      <mesh position={[0, 2.5, -3.5]}>
        <planeGeometry args={[12, 6]} />
        <meshBasicMaterial color="#1B2A3E" />
      </mesh>

      {/* Halaman luar rumah basah */}
      <mesh position={[0, -0.06, 2.1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 3.2]} />
        <meshToonMaterial color="#273545" gradientMap={gradientMap} />
      </mesh>

      {/* Lantai Keramik Teras Rumah Krem Hangat */}
      <ToonBox12
        args={[6.8, 0.1, 2.6]}
        color="#E8D6BC"
        position={[0, -0.05, -0.6]}
        castShadow={false}
      />
      {[-3, -2, -1, 0, 1, 2, 3].map((gx) =>
        [-2, -1, 0].map((gz) =>
          (gx + gz) % 2 === 0 ? (
            <mesh
              key={`${gx}-${gz}`}
              position={[gx * 0.65, 0.002, gz * 0.65 - 0.35]}
              rotation={[-Math.PI / 2, 0, 0]}
              receiveShadow
            >
              <planeGeometry args={[0.63, 0.63]} />
              <meshToonMaterial color="#DAC2A3" gradientMap={gradientMap} />
            </mesh>
          ) : null,
        ),
      )}

      {/* GENANGAN AIR MENGILAP DI LANTAI KERAMIK TEPAT DI BAWAH KAKI BAPAK (-0.42, 0, -0.12)! */}
      <group position={[-0.42, 0.005, -0.1]}>
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[puddleScale * 1.25, puddleScale * 0.92, 1]}
        >
          <circleGeometry args={[0.34, 24]} />
          <meshBasicMaterial color="#7FB3D9" transparent opacity={0.55} />
        </mesh>
        {/* Riak kecil saat tetesan air jaket Bapak jatuh ke genangan lantai! */}
        {[0, 1].map((r) => {
          const rp = (frame * 0.055 + r * 0.5) % 1;
          return (
            <mesh
              key={r}
              position={[(r - 0.5) * 0.12, 0.002, 0.04]}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <ringGeometry args={[0.02 + rp * 0.16, 0.032 + rp * 0.16, 18]} />
              <meshBasicMaterial
                color="#DDF2FF"
                transparent
                opacity={(1 - rp) * 0.65}
              />
            </mesh>
          );
        })}
      </group>

      {/* Dinding Depan Rumah Krem Hangat + Pintu Kayu Jati + Jendela Menyala */}
      <ToonBox12
        args={[6.8, 3.5, 0.16]}
        color="#F0DEC4"
        position={[0, 1.75, -1.85]}
        castShadow={false}
      />
      <ToonBox12
        args={[6.8, 0.78, 0.04]}
        color="#B57E54"
        position={[0, 0.39, -1.76]}
        castShadow={false}
      />
      {/* Pintu Kayu Jati di tengah-kiri */}
      <group position={[-0.08, 0, -1.74]}>
        <ToonBox12 args={[0.98, 2.18, 0.08]} color="#6E4226" position={[0, 1.09, 0]} outline />
        <mesh position={[0, 1.09, 0.045]}>
          <boxGeometry args={[0.82, 1.98, 0.015]} />
          <meshToonMaterial map={woodTex} color="#8D5936" gradientMap={gradientMap} />
        </mesh>
        {/* Gagang pintu kuningan */}
        <mesh position={[0.34, 1.02, 0.065]}>
          <sphereGeometry args={[0.028, 10, 10]} />
          <meshBasicMaterial color="#E6BA5A" />
        </mesh>
      </group>

      {/* Jendela Kaca Ruang Tamu Hangat di Kanan */}
      <group position={[1.08, 1.32, -1.74]}>
        <ToonBox12 args={[0.96, 1.12, 0.08]} color="#6E4226" outline />
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[0.8, 0.96]} />
          <meshBasicMaterial color="#FFE29E" />
        </mesh>
        <ToonBox12 args={[0.04, 1.0, 0.06]} color="#6E4226" position={[0, 0, 0.05]} />
      </group>

      {/* Bangku Kayu Teras di Kanan dengan Lipatan Jas Hujan Biru di Atasnya */}
      <group position={[1.05, 0, -0.88]}>
        <ToonBox12 args={[0.82, 0.05, 0.38]} color="#7D4C2D" position={[0, 0.42, 0]} outline />
        <ToonBox12 args={[0.06, 0.42, 0.34]} color="#7D4C2D" position={[-0.34, 0.21, 0]} />
        <ToonBox12 args={[0.06, 0.42, 0.34]} color="#7D4C2D" position={[0.34, 0.21, 0]} />
        {/* Jas hujan biru anak yang sudah dilepas diletakkan di bangku */}
        <ToonBox12 args={[0.3, 0.07, 0.24]} color="#2E82D1" position={[-0.12, 0.48, 0]} outline />
        {/* Helm hitam Bapak diletakkan di bangku */}
        <mesh position={[0.2, 0.54, 0]} castShadow>
          <sphereGeometry args={[0.13, 16, 12]} />
          <meshToonMaterial color="#242930" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Pot Tanaman Teras Bergoyang Pelan */}
      <group position={[-1.25, 0, -1.25]}>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.16, 0.12, 0.36, 12]} />
          <meshToonMaterial color="#B56442" gradientMap={gradientMap} />
        </mesh>
        {[0, 1, 2].map((l) => (
          <mesh
            key={l}
            position={[Math.sin(l * 2) * 0.1, 0.48 + l * 0.12, 0]}
            rotation={[0, 0, Math.sin(frame * 0.04 + l) * 0.04]}
          >
            <sphereGeometry args={[0.16, 10, 8]} />
            <meshToonMaterial color="#4D8742" gradientMap={gradientMap} />
          </mesh>
        ))}
      </group>

      {/* LAMPU TERAS KUNING KEEMASAN HANGAT DI ATAS PINTU */}
      <group position={[0, 2.52, -0.45]}>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.08, 0.14, 0.14, 14]} />
          <meshToonMaterial color="#4A382B" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.02, 0]}>
          <sphereGeometry args={[0.075, 14, 12]} />
          <meshBasicMaterial color="#FFF4BE" />
        </mesh>
        <pointLight
          position={[0, -0.1, 0.1]}
          intensity={2.15}
          distance={5.5}
          color="#FFCF70"
          castShadow
        />
        <mesh position={[0, -1.18, 0]}>
          <coneGeometry args={[1.35, 2.35, 22, 1, true]} />
          <meshBasicMaterial
            color="#FFD478"
            transparent
            opacity={0.13 + Math.sin(frame * 0.04) * 0.015}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Rintik Hujan Lembut Masih Turun di Luar Atap Teras (Z > 0.85) */}
      <RainStreaksAndPuddles3D
        frame={frame}
        slantX={-0.08}
        zMin={0.95}
        zMax={2.75}
        intensity={0.65}
        showRipples
      />
    </group>
  );
};
