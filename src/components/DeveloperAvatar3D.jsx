import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function StylizedDeveloper({ excited }) {
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);
  const ringRef = useRef(null);
  const badgeRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { pointer } = state;

    if (rootRef.current) {
      rootRef.current.position.y = Math.sin(t * 1.6) * 0.045;
      const targetRotY = excited ? Math.sin(t * 8) * 0.14 : pointer.x * 0.18;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 4)
      );
    }

    if (headRef.current) {
      const lookY = pointer.x * 0.28;
      const lookX = excited ? Math.sin(t * 10) * 0.12 : -pointer.y * 0.16;
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        lookY,
        Math.min(1, delta * 5)
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        lookX,
        Math.min(1, delta * 5)
      );
    }

    const blinkCycle = t % 3.6;
    const blinkScale = blinkCycle > 3.42 && blinkCycle < 3.56 ? 0.12 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = blinkScale;
      rightEyeRef.current.scale.y = blinkScale;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.45;
      ringRef.current.rotation.x = Math.sin(t * 0.9) * 0.25 + 1.15;
    }

    if (badgeRef.current) {
      badgeRef.current.position.y = 0.25 + Math.sin(t * 2.4) * 0.07;
      badgeRef.current.rotation.y = t * 0.9;
    }
  });

  const hairColor = "#1b1615";
  const skinColor = "#eac0a2";
  const blazerColor = "#1c1c21";
  const lapelColor = "#27272e";

  return (
    <group ref={rootRef} position={[0, -0.35, 0]}>
      {/* Tailored Charcoal Blazer Torso */}
      <RoundedBox args={[0.92, 0.98, 0.48]} radius={0.14} smoothness={4} position={[0, -0.18, 0]} castShadow>
        <meshStandardMaterial color={blazerColor} roughness={0.55} metalness={0.12} />
      </RoundedBox>

      {/* Crisp White Inner Shirt V */}
      <mesh position={[0, -0.02, 0.22]} rotation={[0, 0, Math.PI]} castShadow>
        <coneGeometry args={[0.24, 0.56, 3]} />
        <meshStandardMaterial color="#f5f5f2" roughness={0.4} />
      </mesh>

      {/* Left & Right Blazer Lapels */}
      <RoundedBox args={[0.14, 0.54, 0.06]} radius={0.02} position={[-0.14, -0.02, 0.23]} rotation={[0, 0, -0.25]}>
        <meshStandardMaterial color={lapelColor} roughness={0.48} />
      </RoundedBox>
      <RoundedBox args={[0.14, 0.54, 0.06]} radius={0.02} position={[0.14, -0.02, 0.23]} rotation={[0, 0, 0.25]}>
        <meshStandardMaterial color={lapelColor} roughness={0.48} />
      </RoundedBox>

      {/* Gold Lapel Accent Pin */}
      <mesh position={[0.21, 0.06, 0.27]}>
        <sphereGeometry args={[0.032, 16, 16]} />
        <meshStandardMaterial color="#cfa355" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Folded Confident Arms Pose */}
      <RoundedBox args={[0.22, 0.58, 0.22]} radius={0.09} position={[-0.48, -0.14, 0.05]} rotation={[0.2, 0, -0.22]}>
        <meshStandardMaterial color={blazerColor} roughness={0.55} />
      </RoundedBox>
      <RoundedBox args={[0.22, 0.58, 0.22]} radius={0.09} position={[0.48, -0.14, 0.05]} rotation={[0.2, 0, 0.22]}>
        <meshStandardMaterial color={blazerColor} roughness={0.55} />
      </RoundedBox>
      <RoundedBox args={[0.72, 0.19, 0.2]} radius={0.08} position={[-0.02, -0.34, 0.29]} rotation={[0, 0, 0.07]}>
        <meshStandardMaterial color="#202026" roughness={0.5} />
      </RoundedBox>
      <RoundedBox args={[0.68, 0.18, 0.2]} radius={0.08} position={[0.04, -0.44, 0.27]} rotation={[0, 0, -0.08]}>
        <meshStandardMaterial color="#19191e" roughness={0.52} />
      </RoundedBox>

      {/* Neck */}
      <mesh position={[0, 0.4, 0.02]}>
        <cylinderGeometry args={[0.12, 0.14, 0.24, 24]} />
        <meshStandardMaterial color={skinColor} roughness={0.48} />
      </mesh>

      {/* Animated Tracking Head */}
      <group ref={headRef} position={[0, 0.72, 0.04]}>
        {/* Face */}
        <mesh castShadow>
          <sphereGeometry args={[0.31, 32, 32]} />
          <meshStandardMaterial color={skinColor} roughness={0.45} />
        </mesh>

        {/* Half-Pinned Flowing Dark Hair (matching reference portrait) */}
        <mesh position={[0, 0.07, -0.04]} castShadow>
          <sphereGeometry args={[0.325, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
          <meshStandardMaterial color={hairColor} roughness={0.62} />
        </mesh>
        {/* Top Crown Lift */}
        <mesh position={[0, 0.29, -0.02]}>
          <sphereGeometry args={[0.17, 24, 24]} />
          <meshStandardMaterial color={hairColor} roughness={0.6} />
        </mesh>
        {/* Back & Side Draping Hair Strands */}
        <RoundedBox args={[0.64, 0.72, 0.26]} radius={0.12} position={[0, -0.24, -0.18]}>
          <meshStandardMaterial color={hairColor} roughness={0.64} />
        </RoundedBox>
        <RoundedBox args={[0.13, 0.56, 0.15]} radius={0.06} position={[-0.29, -0.22, -0.02]} rotation={[0, 0, -0.08]}>
          <meshStandardMaterial color={hairColor} roughness={0.64} />
        </RoundedBox>
        <RoundedBox args={[0.13, 0.56, 0.15]} radius={0.06} position={[0.29, -0.22, -0.02]} rotation={[0, 0, 0.08]}>
          <meshStandardMaterial color={hairColor} roughness={0.64} />
        </RoundedBox>

        {/* Eyebrows */}
        <mesh position={[-0.1, 0.09, 0.285]} rotation={[0, 0, 0.06]}>
          <boxGeometry args={[0.09, 0.018, 0.018]} />
          <meshStandardMaterial color={hairColor} />
        </mesh>
        <mesh position={[0.1, 0.09, 0.285]} rotation={[0, 0, -0.06]}>
          <boxGeometry args={[0.09, 0.018, 0.018]} />
          <meshStandardMaterial color={hairColor} />
        </mesh>

        {/* Blinking Eyes */}
        <mesh ref={leftEyeRef} position={[-0.1, 0.02, 0.285]}>
          <sphereGeometry args={[0.032, 16, 16]} />
          <meshStandardMaterial color="#181210" roughness={0.2} />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.1, 0.02, 0.285]}>
          <sphereGeometry args={[0.032, 16, 16]} />
          <meshStandardMaterial color="#181210" roughness={0.2} />
        </mesh>

        {/* Subtle Cheek Warmth & Gentle Smile */}
        <mesh position={[-0.17, -0.05, 0.255]}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshStandardMaterial color="#e09a84" transparent opacity={0.45} />
        </mesh>
        <mesh position={[0.17, -0.05, 0.255]}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshStandardMaterial color="#e09a84" transparent opacity={0.45} />
        </mesh>
        <mesh position={[0, -0.1, 0.285]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.055, 0.012, 12, 24, Math.PI * 0.8]} />
          <meshStandardMaterial color="#8c443c" roughness={0.4} />
        </mesh>

        {/* Small Gold Stud Earrings */}
        <mesh position={[-0.31, -0.02, 0.03]}>
          <sphereGeometry args={[0.024, 12, 12]} />
          <meshStandardMaterial color="#cfa355" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0.31, -0.02, 0.03]}>
          <sphereGeometry args={[0.024, 12, 12]} />
          <meshStandardMaterial color="#cfa355" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      {/* Orbital Gold Halo & Floating Code Gem */}
      <mesh ref={ringRef} position={[0, 0.25, 0]}>
        <torusGeometry args={[1.08, 0.018, 16, 64]} />
        <meshStandardMaterial color="#cfa355" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh ref={badgeRef} position={[0.92, 0.25, 0.35]}>
        <octahedronGeometry args={[0.12, 0]} />
        <meshStandardMaterial color="#cfa355" metalness={0.7} roughness={0.2} emissive="#7d5b1f" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

const DeveloperAvatar3D = () => {
  const [excited, setExcited] = useState(false);

  const triggerNod = () => {
    setExcited(true);
    setTimeout(() => setExcited(false), 950);
  };

  return (
    <div
      onClick={triggerNod}
      title="Interactive 3D Character — drag to rotate or click"
      className="relative w-full max-w-sm h-[360px] sm:h-[420px] rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-b from-[#1a1815] via-[#11100e] to-black cursor-grab active:cursor-grabbing shrink-0"
    >
      <Canvas shadows camera={{ position: [0, 0.25, 3.3], fov: 36 }}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[3, 4, 4]} intensity={1.8} color="#fff7e8" castShadow />
        <pointLight position={[-2.5, 1.5, 2]} intensity={1.1} color="#cfa355" />
        <pointLight position={[0, -1, 2.5]} intensity={0.6} color="#9ec5ff" />
        <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.22}>
          <StylizedDeveloper excited={excited} />
        </Float>
        <ContactShadows position={[0, -1.05, 0]} opacity={0.45} scale={5} blur={2.4} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2.6}
          maxPolarAngle={Math.PI / 1.85}
        />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 inset-x-0 flex justify-center">
        <span className="rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[11px] tracking-wider uppercase text-white/75 backdrop-blur-sm">
          3D Character · Hover or Drag
        </span>
      </div>
    </div>
  );
};

export default DeveloperAvatar3D;
