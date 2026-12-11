import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import DeveloperAvatar3D from "../components/DeveloperAvatar3D";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const text = `Passionate about clean architecture
    I build scalable, high-performance solutions
    from prototype to production`;

  const aboutText = `I am an SDE, Full-Stack Developer, AI Engineer, and Forward Deployed Engineer (FDE) who cares about building software that holds up under real-world pressure.

After graduating with a B.Tech in Computer Science and completing my Full-Stack Internship at Moutups, I focus on clean architecture, measurable outcomes, and shipping resilient products from prototype to production.

My background spans full-stack applications (React, Next.js, Node.js, Express, Python, SQL/MongoDB), browser computer-vision & LLM workflows, and interactive 3D web experiences.

Currently seeking full-time SDE, Fullstack Developer, AI Engineer, or Forward Deployed Engineer (FDE) roles where I can contribute from day one.`;

  const imgRef = useRef(null);

  useGSAP(() => {
    gsap.to("#about", {
      scale: 0.95,
      scrollTrigger: {
        trigger: "#about",
        start: "bottom 80%",
        end: "bottom 20%",
        scrub: true,
        markers: false,
      },
      ease: "power1.inOut",
    });

    gsap.set(imgRef.current, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
    });
    gsap.to(imgRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 2,
      ease: "power4.out",
      scrollTrigger: { trigger: imgRef.current },
    });
  }, []);

  return (
    <section id="about" className="min-h-screen bg-black rounded-b-4xl">
      <AnimatedHeaderSection
        subTitle={"Code with purpose, Built to scale"}
        title={"About"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      <div className="flex flex-col items-center justify-between gap-10 lg:gap-14 px-5 sm:px-10 pb-16 text-base sm:text-lg font-light tracking-wide lg:flex-row lg:text-xl text-white/85">
        <div
          ref={imgRef}
          className="w-full max-w-sm flex justify-center shrink-0"
        >
          <DeveloperAvatar3D />
        </div>
        <AnimatedTextLines text={aboutText} className={"w-full leading-relaxed"} />
      </div>
    </section>
  );
};

export default About;
