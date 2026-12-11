import { Canvas } from "@react-three/fiber";
import { Planet } from "../components/Planet";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  const text = `I help growing brands and startups gain an
unfair advantage through premium
results driven webs/apps`;

  return (
    <section
      id="home"
      className="relative flex flex-col justify-end min-h-[100dvh] bg-[#e5e5e0] overflow-hidden text-black"
    >
      {/* 3D Model Canvas centered in background */}
      <figure
        className="absolute inset-0 z-0 w-full h-full pointer-events-none"
      >
        <Canvas
          shadows
          camera={{ position: [0, 0, -10], fov: 17.5, near: 1, far: 20 }}
        >
          <ambientLight intensity={0.5} />
          <Float speed={0.65} floatIntensity={0.28}>
            <Planet scale={isMobile ? 0.62 : 0.82} position={[0, 0.05, 0]} />
          </Float>
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 4, 1]}>
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[0, 5, -9]}
                scale={10}
              />
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[0, 3, 1]}
                scale={10}
              />
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[-5, -1, -1]}
                scale={10}
              />
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[10, 1, 0]}
                scale={16}
              />
            </group>
          </Environment>
        </Canvas>
      </figure>

      {/* Header and Tagline in front - Compact so 3D Planet & Orbit stand out clearly */}
      <div className="relative z-10 w-full pointer-events-none text-black">
        <AnimatedHeaderSection
          subTitle={"SDE · Fullstack · AI & Forward Deployed Engineer"}
          title={"Hey, I'm Unnati Gaur"}
          text={text}
          textColor={"text-black"}
          compactTitle={true}
        />
      </div>
    </section>
  );
};

export default Hero;
