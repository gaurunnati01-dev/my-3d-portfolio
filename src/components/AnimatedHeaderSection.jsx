import React from "react";
import { useRef } from "react";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const AnimatedHeaderSection = ({
  subTitle,
  title,
  text,
  textColor,
  withScrollTrigger = false,
  compactTitle = false,
}) => {
  const contextRef = useRef(null);
  const headerRef = useRef(null);
  const shouldSplitTitle = typeof title === "string" && title.includes(" ");
  const titleParts = shouldSplitTitle ? title.split(" ") : [title];

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: withScrollTrigger
        ? {
            trigger: contextRef.current,
          }
        : undefined,
    });
    tl.from(contextRef.current, {
      y: 72,
      opacity: 0.15,
      duration: 0.9,
      ease: "power3.out",
    });
    tl.from(
      headerRef.current,
      {
        opacity: 0,
        y: 64,
        duration: 0.9,
        ease: "power3.out",
      },
      "<+0.15"
    );
  }, []);

  return (
    <div ref={contextRef}>
      <div
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
        className="pb-3"
      >
        <div
          ref={headerRef}
          className="flex flex-col justify-center gap-8 sm:gap-12 pt-14 pb-4"
        >
          {subTitle && (
            <p
              className={`text-xs sm:text-sm font-light tracking-[0.25rem] sm:tracking-[0.5rem] uppercase px-5 sm:px-10 ${textColor}`}
            >
              {subTitle}
            </p>
          )}
          <div className="px-5 sm:px-10 pb-2 overflow-visible">
            <h1
              className={`flex flex-col gap-3 sm:gap-5 md:block pb-1 ${
                compactTitle ? "hero-title-compact" : "uppercase banner-text-responsive"
              } ${textColor}`}
            >
              {typeof title === "string"
                ? titleParts.map((part, index) => (
                    <span key={index}>{part} </span>
                  ))
                : title}
            </h1>
          </div>
        </div>
      </div>
      <div className={`relative px-5 sm:px-10 ${textColor}`}>
        <div className="absolute inset-x-0 border-t-2" />
        <div className="py-6 sm:py-10 text-end">
          <AnimatedTextLines
            text={text}
            className={`font-light uppercase value-text-responsive ${textColor}`}
          />
        </div>
      </div>
    </div>
  );
};

export default AnimatedHeaderSection;
