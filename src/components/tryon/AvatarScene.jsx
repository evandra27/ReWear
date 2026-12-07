import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { getFit, getGarment, num } from '../../data/garments';
import { HAIR_COLOR, SKIN_TONES } from '../../data/avatarOptions';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
// Torso dibuat elips (lebar 1.15, dalam 0.78). Keliling elips ≈ 2π·r·0.9825.
const TORSO_SCALE = [1.15, 1, 0.78];
const circToR = (cm) => cm / 100 / TAU / 0.9825;

function radiusAt(keys, y) {
  if (y <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (y <= keys[i][0]) {
      const [y0, r0] = keys[i - 1];
      const [y1, r1] = keys[i];
      const t = (y - y0) / (y1 - y0);
      return lerp(r0, r1, t * t * (3 - 2 * t));
    }
  }
  return keys[keys.length - 1][1];
}

function makeLathe(keys, y0, y1, { steps = 30, offset = 0, gap = 0 } = {}) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const y = lerp(y0, y1, i / steps);
    pts.push(new THREE.Vector2(Math.max(radiusAt(keys, y) + offset, 0.001), y));
  }
  // avatar menghadap +z (phi = 0); gap membuka bagian depan (jaket/cardigan terbuka)
  return new THREE.LatheGeometry(pts, 48, gap / 2, TAU - gap);
}

function dimsOf(p) {
  const H = p.height / 100;
  const bmi = p.weight / (H * H);
  const f = clamp(bmi / 21.7, 0.8, 1.5);
  return {
    H,
    f,
    sh: p.shoulder / 100,
    y: {
      ankle: 0.04 * H,
      knee: 0.285 * H,
      crotch: 0.47 * H,
      hip: 0.52 * H,
      waist: 0.62 * H,
      chest: 0.72 * H,
      armpit: 0.775 * H,
      shoulder: 0.82 * H,
      neck: 0.835 * H,
      head: 0.935 * H,
    },
  };
}

const bodyKeys = (p, d) => [
  [d.y.crotch + 0.02 * d.H, circToR(p.hips * 0.9)],
  [d.y.hip, circToR(p.hips)],
  [d.y.waist, circToR(p.waist)],
  [d.y.chest, circToR(p.chest)],
  [d.y.shoulder - 0.03 * d.H, circToR(p.chest * 0.93)],
  [d.y.shoulder, circToR(p.chest * 0.6)],
  [d.y.neck, 0.055],
];

// Silinder meruncing dengan ujung bulat dari titik A (atas) ke B (bawah).
function Limb({ a, b, ra, rb = ra, color, rough = 0.85 }) {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const dir = va.clone().sub(vb);
  const len = dir.length();
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return (
    <group>
      <mesh position={mid} quaternion={quat}>
        <cylinderGeometry args={[ra, rb, len, 20]} />
        <meshStandardMaterial color={color} roughness={rough} />
      </mesh>
      <mesh position={va}>
        <sphereGeometry args={[ra, 20, 14]} />
        <meshStandardMaterial color={color} roughness={rough} />
      </mesh>
      <mesh position={vb}>
        <sphereGeometry args={[rb, 20, 14]} />
        <meshStandardMaterial color={color} roughness={rough} />
      </mesh>
    </group>
  );
}

function Hair({ style, center, r }) {
  const cap = (
    <mesh position={center} rotation={[-0.4, 0, 0]} scale={[0.87, 1.12, 1]}>
      <sphereGeometry args={[r * 1.06, 32, 20, 0, TAU, 0, Math.PI * (style === 'cropped' ? 0.45 : 0.52)]} />
      <meshStandardMaterial color={HAIR_COLOR} roughness={0.7} side={THREE.DoubleSide} />
    </mesh>
  );
  const [cx, cy, cz] = center;
  return (
    <group>
      {cap}
      {style === 'bun' && (
        <mesh position={[cx, cy + r * 1.05, cz - r * 0.35]}>
          <sphereGeometry args={[r * 0.45, 20, 14]} />
          <meshStandardMaterial color={HAIR_COLOR} roughness={0.7} />
        </mesh>
      )}
      {style === 'bob' && (
        <mesh position={[cx, cy - r * 0.35, cz - r * 0.08]} scale={[0.9, 1, 1]}>
          <cylinderGeometry args={[r * 1.12, r * 1.02, r * 1.1, 28, 1, true, 1.0, TAU - 2.0]} />
          <meshStandardMaterial color={HAIR_COLOR} roughness={0.7} side={THREE.DoubleSide} />
        </mesh>
      )}
      {style === 'waves' && (
        <>
          <mesh position={[cx, cy - r * 0.95, cz - r * 0.35]} scale={[0.95, 1.6, 0.8]}>
            <sphereGeometry args={[r * 0.95, 24, 16]} />
            <meshStandardMaterial color={HAIR_COLOR} roughness={0.7} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[cx + s * r * 0.85, cy - r * 0.8, cz - r * 0.1]} scale={[0.55, 1.5, 0.7]}>
              <sphereGeometry args={[r * 0.5, 16, 12]} />
              <meshStandardMaterial color={HAIR_COLOR} roughness={0.7} />
            </mesh>
          ))}
        </>
      )}
    </group>
  );
}

function Body({ p, d }) {
  const skin = SKIN_TONES[p.skin] ?? SKIN_TONES[1];
  const { H, f, sh, y } = d;
  const torso = useMemo(() => makeLathe(bodyKeys(p, d), y.crotch + 0.02 * H, y.neck, { steps: 36 }), [p, d, y, H]);
  const thighR = ((p.hips * 0.58) / 100 / TAU) * 0.95 * f ** 0.7;
  const legX = circToR(p.hips) * TORSO_SCALE[0] * 0.5;
  const upperArmR = 0.027 * H * f ** 0.6;
  const foreR = 0.021 * H * f ** 0.6;
  const headR = 0.058 * H;

  return (
    <group>
      <mesh geometry={torso} scale={TORSO_SCALE}>
        <meshStandardMaterial color={skin} roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      {/* bahu */}
      <mesh position={[0, y.shoulder - 0.02 * H, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.03 * H, Math.max(sh - 0.06 * H, 0.1), 8, 16]} />
        <meshStandardMaterial color={skin} roughness={0.8} />
      </mesh>
      {/* leher & kepala */}
      <Limb a={[0, y.neck + 0.035 * H, 0]} b={[0, y.neck - 0.005, 0]} ra={0.042 * H * 0.9} rb={0.05 * H * 0.9} color={skin} />
      <mesh position={[0, y.head, 0]} scale={[0.87, 1.12, 1]}>
        <sphereGeometry args={[headR, 32, 24]} />
        <meshStandardMaterial color={skin} roughness={0.8} />
      </mesh>
      <Hair style={p.hair} center={[0, y.head, 0]} r={headR} />
      {/* lengan & kaki (kiri-kanan) */}
      {[-1, 1].map((s) => {
        const shoulder = [s * (sh / 2 - 0.005), y.shoulder - 0.02 * H, 0];
        const elbow = [s * (sh / 2 + 0.03), 0.63 * H, 0];
        const wrist = [s * (sh / 2 + 0.05), 0.47 * H, 0.02];
        return (
          <group key={s}>
            <Limb a={shoulder} b={elbow} ra={upperArmR} rb={upperArmR * 0.82} color={skin} />
            <Limb a={elbow} b={wrist} ra={upperArmR * 0.82} rb={foreR * 0.85} color={skin} />
            <mesh position={[wrist[0], wrist[1] - 0.03 * H, wrist[2]]} scale={[0.8, 1.3, 0.6]}>
              <sphereGeometry args={[0.028 * H, 14, 10]} />
              <meshStandardMaterial color={skin} roughness={0.8} />
            </mesh>
            <Limb a={[s * legX, y.crotch + 0.03 * H, 0]} b={[s * legX * 0.97, y.knee, 0.005]} ra={thighR} rb={thighR * 0.68} color={skin} />
            <Limb a={[s * legX * 0.97, y.knee, 0.005]} b={[s * legX * 0.95, y.ankle, 0]} ra={thighR * 0.68} rb={thighR * 0.42} color={skin} />
            <mesh position={[s * legX * 0.95, y.ankle * 0.45, 0.05]} scale={[0.04, 0.03, 0.11]}>
              <sphereGeometry args={[1, 16, 12]} />
              <meshStandardMaterial color={skin} roughness={0.8} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function clothColor(base, heatColor, heatOn) {
  const c = new THREE.Color(base);
  return heatOn ? c.lerp(new THREE.Color(heatColor), 0.65) : c;
}

function ClothMaterial({ color }) {
  return <meshStandardMaterial color={color} roughness={0.92} side={THREE.DoubleSide} />;
}

function TopGarment({ p, d, product, heatOn }) {
  const g = getGarment(product);
  const fit = getFit(p, product);
  const m = product.measurements || {};
  const { H, f, y } = d;
  const color = clothColor(g.color, fit.heatColor, heatOn);

  const geo = useMemo(() => {
    if (g.type === 'dress') {
      const gChest = Math.max(num(m.chest) ?? p.chest, p.chest + 1);
      const gWaist = Math.max(num(m.waist) ?? p.waist, p.waist + 1);
      const gHips = p.hips + 6;
      const hemY = Math.max(y.neck - (num(m.length) ?? 110) / 100, 0.18 * H);
      const keys = [
        [hemY, circToR(gHips) * 1.5],
        [y.hip, circToR(gHips)],
        [y.waist, circToR(gWaist)],
        [y.chest, circToR(gChest)],
        [y.armpit + 0.01 * H, circToR(gChest * 0.95)],
      ];
      return makeLathe(keys, hemY, y.armpit + 0.01 * H, { steps: 40, offset: 0.004 });
    }
    const gChest = Math.max(num(m.chest) ?? p.chest + 8, p.chest + 2);
    const gWaist = gChest * 0.97;
    const gHips = gChest * 0.99;
    const hemY = Math.max(y.neck - (num(m.length) ?? 70) / 100, 0.3 * H);
    const keys = [
      [y.crotch, circToR(gHips)],
      [y.hip, circToR(gHips)],
      [y.waist, circToR(gWaist)],
      [y.chest, circToR(gChest)],
      [y.shoulder - 0.03 * H, circToR(gChest * 0.96)],
      [y.shoulder, circToR(gChest * 0.62)],
      [y.neck, 0.075],
    ];
    const gap = g.type === 'outer' ? 0.75 : 0.4;
    return makeLathe(keys, hemY, y.neck, { steps: 36, offset: 0.004, gap });
  }, [g.type, m.chest, m.waist, m.length, p, y, H]);

  if (g.type === 'dress') {
    return (
      <group>
        <mesh geometry={geo} scale={TORSO_SCALE}>
          <ClothMaterial color={color} />
        </mesh>
        {[-1, 1].map((s) => (
          <Limb key={s} a={[s * 0.06, y.armpit + 0.01 * H, 0.02]} b={[s * 0.055, y.shoulder - 0.005 * H, 0]} ra={0.009} color={color} />
        ))}
      </group>
    );
  }

  const gShoulder = (num(m.shoulder) ?? p.shoulder + 2) / 100;
  const armR = 0.027 * H * f ** 0.6 + 0.014;
  const foreR = 0.021 * H * f ** 0.6 + 0.012;
  return (
    <group>
      {/* kaos dalam, terlihat di bagian depan yang terbuka */}
      <mesh
        geometry={makeLathe(bodyKeys(p, d), y.hip, y.shoulder - 0.01 * H, { steps: 24, offset: 0.002 })}
        scale={TORSO_SCALE}
      >
        <meshStandardMaterial color="#EDE7DC" roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={geo} scale={TORSO_SCALE}>
        <ClothMaterial color={color} />
      </mesh>
      <mesh position={[0, y.shoulder - 0.02 * H, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.03 * H + 0.012, Math.max(gShoulder - 2 * (0.03 * H + 0.012), 0.1), 8, 16]} />
        <ClothMaterial color={color} />
      </mesh>
      {[-1, 1].map((s) => {
        const shoulder = [s * (gShoulder / 2 - 0.005), y.shoulder - 0.02 * H, 0];
        const elbow = [s * (gShoulder / 2 + 0.03), 0.63 * H, 0];
        const wrist = [s * (gShoulder / 2 + 0.05), 0.5 * H, 0.02];
        return (
          <group key={s}>
            <Limb a={shoulder} b={elbow} ra={armR} rb={armR * 0.85} color={color} rough={0.92} />
            <Limb a={elbow} b={wrist} ra={armR * 0.85} rb={foreR} color={color} rough={0.92} />
          </group>
        );
      })}
    </group>
  );
}

function BottomGarment({ p, d, product, heatOn }) {
  const g = getGarment(product);
  const fit = getFit(p, product);
  const m = product.measurements || {};
  const { H, f, y } = d;
  const color = clothColor(g.color, fit.heatColor, heatOn);

  const gWaist = Math.max(num(m.waist) ?? p.waist + 4, p.waist + 1);
  const gHips = Math.max(p.hips + 3, gWaist + 14);
  const bodyThigh = ((p.hips * 0.58) / 100 / TAU) * 0.95 * f ** 0.7;
  const thighR = Math.max((num(m.thigh) ?? p.hips * 0.58) / 100 / TAU, bodyThigh + 0.008);
  const hemY = Math.max(y.waist - (num(m.length) ?? 100) / 100, 0.035 * H);
  const legX = circToR(p.hips) * TORSO_SCALE[0] * 0.5;

  const geo = useMemo(
    () =>
      makeLathe(
        [
          [y.crotch, circToR(gHips * 0.95)],
          [y.hip, circToR(gHips)],
          [y.waist - 0.01 * H, circToR(gWaist)],
        ],
        y.crotch,
        y.waist + 0.005 * H,
        { steps: 16, offset: 0.004 }
      ),
    [y, H, gHips, gWaist]
  );

  return (
    <group>
      <mesh geometry={geo} scale={TORSO_SCALE}>
        <ClothMaterial color={color} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <Limb a={[s * legX, y.crotch + 0.03 * H, 0]} b={[s * legX * 0.97, y.knee, 0.005]} ra={thighR} rb={thighR * 0.72} color={color} rough={0.95} />
          <Limb a={[s * legX * 0.97, y.knee, 0.005]} b={[s * legX * 0.95, hemY, 0]} ra={thighR * 0.72} rb={thighR * 0.62} color={color} rough={0.95} />
        </group>
      ))}
    </group>
  );
}

function Avatar({ profile, topItem, bottomItem, heatOn }) {
  const d = useMemo(() => dimsOf(profile), [profile]);
  const topIsDress = topItem && getGarment(topItem).type === 'dress';
  return (
    <group>
      <Body p={profile} d={d} />
      {topItem && <TopGarment p={profile} d={d} product={topItem} heatOn={heatOn} />}
      {bottomItem && !topIsDress && <BottomGarment p={profile} d={d} product={bottomItem} heatOn={heatOn} />}
    </group>
  );
}

function Rig({ onReady, onAngle, zoom }) {
  const controls = useRef(null);

  useFrame(({ camera }) => {
    const next = camera.zoom + (zoom - camera.zoom) * 0.15;
    if (Math.abs(next - camera.zoom) > 0.001) {
      camera.zoom = next;
      camera.updateProjectionMatrix();
    }
  });

  useEffect(() => {
    const orbit = (mutate) => {
      const c = controls.current;
      if (!c) return;
      const offset = c.object.position.clone().sub(c.target);
      const sph = new THREE.Spherical().setFromVector3(offset);
      mutate(sph);
      offset.setFromSpherical(sph);
      c.object.position.copy(c.target).add(offset);
      c.update();
    };
    onReady({
      setAngle: (deg) => orbit((s) => (s.theta = THREE.MathUtils.degToRad(deg))),
      rotateBy: (deg) => orbit((s) => (s.theta += THREE.MathUtils.degToRad(deg))),
    });
    return () => onReady(null);
  }, [onReady]);

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      minDistance={2.6}
      maxDistance={7}
      minPolarAngle={1.0}
      maxPolarAngle={1.95}
      target={[0, 1.0, 0]}
      onChange={() => {
        const c = controls.current;
        if (!c) return;
        const deg = THREE.MathUtils.radToDeg(c.getAzimuthalAngle());
        onAngle(Math.round(((deg % 360) + 360) % 360));
      }}
    />
  );
}

export default function AvatarScene({ profile, topItem, bottomItem, heatOn, zoom, onReady, onAngle }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 1.15, 4.6], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: 'none' }}
    >
      <hemisphereLight args={['#ffffff', '#d8cfc4', 1.0]} />
      <directionalLight position={[2.5, 4, 3]} intensity={1.7} />
      <directionalLight position={[-3, 2, -2]} intensity={0.5} />
      <Avatar profile={profile} topItem={topItem} bottomItem={bottomItem} heatOn={heatOn} />
      <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={6} blur={2.4} far={2.5} />
      <Rig onReady={onReady} onAngle={onAngle} zoom={zoom} />
    </Canvas>
  );
}
