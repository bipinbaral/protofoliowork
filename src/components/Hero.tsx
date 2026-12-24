"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { FaArrowRight, FaEye } from "react-icons/fa";
import { AnimatedWrapper } from "./ui/AnimatedWrapper";
import Marquee from "./ui/Marquee";

const logos = [
  { src: "/images/scrolling-logos/dream-study.png", alt: "Dream Study", href: "#" },
  { src: "/images/scrolling-logos/Evani.png", alt: "Evani", href: "https://evanieducation.com/" },
  { src: "/images/scrolling-logos/future-ready-nepal.png", alt: "Future Ready Nepal", href: "#" },
  { src: "/images/scrolling-logos/Lhotse.png", alt: "Lhotse", href: "https://www.lhotse.com.au/" },
  { src: "/images/scrolling-logos/moneyto-logo.png", alt: "MoneyTO", href: "#" },
  { src: "/images/scrolling-logos/Ratomasi.png", alt: "Ratomasi", href: "https://www.ratomasi.com/" },
  { src: "/images/scrolling-logos/sagarmatha-engineering-college.png", alt: "Sagarmatha Engineering College", href: "https://sagarmatha.edu.np/" },
  { src: "/images/scrolling-logos/idyfy.png", alt: "Idyfy", href: "#" },
  { src: "/images/scrolling-logos/pinak.png", alt: "Pinak", href: "https://www.pinakinterior.com.np/" },
  { src: "/images/scrolling-logos/smart-city-international.png", alt: "Smart City International", href: "https://smartcityinternational.edu.np/" },
  { src: "/images/scrolling-logos/jhapa-supercup.png", alt: "Jhapa Supercup", href: "#" },
  { src: "/images/scrolling-logos/gauko-achar.png", alt: "Gauko Achar", href: "#" },
  { src: "/images/scrolling-logos/southern-pulse.png", alt: "Southern Pulse", href: "https://southernpulse.com.au/" },
  { src: "/images/scrolling-logos/gurkha-bazaar.png", alt: "Gurkha Bazaar", href: "#" },
  // Very wide wordmark: gets a wider slot so its text matches the others in size.
  { src: "/images/scrolling-logos/moha-ganga-foods.png", alt: "Moha Ganga Foods", href: "#", wide: true },
  { src: "/images/scrolling-logos/38-factory.png", alt: "38 Factory", href: "#" },
];

export const Hero: React.FC = () => {

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-36 pb-32 overflow-hidden bg-transparent">
      {/* Decorative gradient background glow */}
      <div className="absolute top-[-20%] left-[50%] -translate-x-[50%] w-[60%] aspect-square rounded-full bg-white/[0.02] blur-[150px] pointer-events-none" />

      <Container className="flex-1 flex flex-col justify-center items-center text-center">
        <AnimatedWrapper type="slideUp" delay={0.1} className="flex flex-col items-center w-full">
          {/* Keyword-Rich Primary H1 */}
          <h1 className="text-[10px] sm:text-xs uppercase font-mono tracking-[0.2em] sm:tracking-[0.25em] text-white/70 border border-white/10 px-3 sm:px-4 py-1.5 rounded-full bg-white/5 mb-6 sm:mb-8 select-none font-normal">
            Bipin Baral — Graphic Designer, UI/UX &amp; Web Developer in Nepal
          </h1>

          {/* Sub-Headline – fluid clamp */}
          <h2
            className="font-satoshi font-bold tracking-tight text-white leading-[1.1] max-w-5xl"
            style={{ fontSize: "clamp(2.2rem, 5vw, 8rem)" }}
          >
            Design &amp; Build <br />
            Creative Products
          </h2>

          {/* Subheading */}
          <p className="mt-5 sm:mt-8 text-sm sm:text-lg md:text-xl text-white/60 leading-relaxed max-w-3xl font-sans font-light px-2 sm:px-0">
            Hi, I&apos;m Bipin Baral. I craft high-impact brand identities, intuitive digital products, and high-performance websites for clients across Nepal and globally.
          </p>

          {/* Actions */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center w-full max-w-sm sm:max-w-none px-4 sm:px-0">
            <Button variant="accent" href="#contact" className="w-full sm:w-auto px-8">
              <span className="flex items-center gap-2"><FaArrowRight className="w-4 h-4" /> Get Started Now</span>
            </Button>
            <Button variant="secondary" href="#projects" className="w-full sm:w-auto px-8">
              <span className="flex items-center gap-2"><FaEye className="w-4 h-4" /> See Projects</span>
            </Button>
          </div>
        </AnimatedWrapper>
      </Container>

      {/* Bottom Marquee & Scroll Indicator */}
      <div className="w-full mt-10 sm:mt-12 flex flex-col items-center gap-8 sm:gap-12">
        {/* Scroll down indicator */}
        <AnimatedWrapper type="fadeIn" delay={0.5} className="flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors duration-300">
          <a href="#projects" className="flex flex-col items-center gap-1 group">
            <span className="text-[10px] uppercase font-mono tracking-widest">Scroll Down</span>
            <span className="text-[10px] font-sans text-white/60 group-hover:text-white/60 transition-colors">to see projects</span>
            <ArrowDown className="w-3.5 h-3.5 mt-1 animate-bounce text-gold" />
          </a>
        </AnimatedWrapper>

        {/* Client Marquee */}
        <div className="relative w-full py-2 sm:py-3 bg-white backdrop-blur-md">
          <Marquee pauseOnHover={true} className="[--duration:55s]" repeat={2}>
            {logos.map((logo, i) => (
              <a key={`logo-${i}`} href={logo.href} target="_blank" rel="noopener noreferrer" className={`relative shrink-0 h-8 sm:h-10 ${"wide" in logo && logo.wide ? "w-36 sm:w-44" : "w-24 sm:w-28"} mx-4 sm:mx-6 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 block`}>
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain"
                  sizes={"wide" in logo && logo.wide ? "(max-width: 768px) 144px, 176px" : "(max-width: 768px) 112px, 128px"}
                />
              </a>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};
export default Hero;

