import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const ServiceSummary = () => {
  useGSAP(() => {
    gsap.to("#title-service-1", {
      xPercent: 18,
      scrollTrigger: {
        trigger: "#title-service-1",
        scrub: true,
      },
    });
    gsap.to("#title-service-2", {
      xPercent: -24,
      scrollTrigger: {
        trigger: "#title-service-2",
        scrub: true,
      },
    });
    gsap.to("#title-service-3", {
      xPercent: 45,
      scrollTrigger: {
        trigger: "#title-service-3",
        scrub: true,
      },
    });
    gsap.to("#title-service-4", {
      xPercent: -45,
      scrollTrigger: {
        trigger: "#title-service-4",
        scrub: true,
      },
    });
  }, []);

  return (
    <section className="mt-16 md:mt-20 overflow-hidden font-light leading-snug text-center mb-24 md:mb-36 px-4 contact-text-responsive">
      <div id="title-service-1">
        <p>Architecture</p>
      </div>
      <div
        id="title-service-2"
        className="flex items-center justify-center gap-2 sm:gap-3 translate-x-6 md:translate-x-16"
      >
        <p className="font-normal">Development</p>
        <div className="w-8 h-1 md:w-32 bg-gold" />
        <p>Deployment</p>
      </div>
      <div
        id="title-service-3"
        className="flex items-center justify-center gap-2 sm:gap-3 -translate-x-10 md:-translate-x-48"
      >
        <p>APIs</p>
        <div className="w-8 h-1 md:w-32 bg-gold" />
        <p className="italic">Frontends</p>
        <div className="w-8 h-1 md:w-32 bg-gold" />
        <p>Scalability</p>
      </div>
      <div id="title-service-4" className="translate-x-10 md:translate-x-48">
        <p>Databases</p>
      </div>
    </section>
  );
};

export default ServiceSummary;
