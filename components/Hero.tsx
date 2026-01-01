"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useRef, useState, MouseEvent } from "react";

// Split text into characters for animation
const SplitText = ({
  text,
  className,
  delay = 0
}: {
  text: string;
  className?: string;
  delay?: number;
}) => {
  const letters = text.split("");

  return (
    <span className={className}>
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, rotateX: -90, y: 50 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{
            duration: 0.6,
            delay: delay + i * 0.05,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
          style={{ transformOrigin: "bottom" }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </span>
  );
};

// Gradient sweep text animation - sweeps left to right with visible bar, text transitions to gold
const GradientSweepText = ({
  text,
  className,
  delay = 0
}: {
  text: string;
  className?: string;
  delay?: number;
}) => {
  return (
    <motion.span
      className={`${className} relative block overflow-hidden`}
    >
      {/* Base text layer - starts visible, clips away as gold reveals */}
      <motion.span
        initial={{ clipPath: "inset(0 0% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 100%)" }}
        transition={{
          duration: 1.2,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative block text-offwhite/40"
      >
        {text}
      </motion.span>

      {/* Gold text layer - reveals left to right */}
      <motion.span
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{
          duration: 1.2,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 text-gold"
      >
        {text}
      </motion.span>

      {/* Gradient bar sweep effect */}
      <motion.span
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{
          duration: 1.2,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 w-full"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(201, 162, 39, 0.6) 30%, rgba(201, 162, 39, 0.8) 50%, rgba(201, 162, 39, 0.6) 70%, transparent 100%)",
          pointerEvents: "none",
        }}
      />
    </motion.span>
  );
};

// Magnetic button with mouse tracking
const MagneticButton = ({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) => {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 300 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * 0.3;
    const deltaY = (e.clientY - centerY) * 0.3;

    x.set(deltaX);
    y.set(deltaY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  if (variant === "primary") {
    return (
      <motion.a
        ref={buttonRef}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ x: xSpring, y: ySpring }}
        className="group relative overflow-hidden bg-gold px-6 py-3 text-sm font-medium uppercase tracking-[0.15em] text-dark transition-all md:px-10 md:py-4 md:text-base"
      >
        <span className="relative z-10">{children}</span>

        {/* Sliding overlay */}
        <motion.div
          className="absolute inset-0 bg-dark/10"
          initial={{ x: "-100%" }}
          animate={{ x: isHovered ? "0%" : "-100%" }}
          transition={{ duration: 0.3 }}
        />

        {/* Glow effect */}
        <motion.div
          className="pointer-events-none absolute -inset-2 rounded-sm bg-gold/50 blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-offwhite/20 to-transparent"
          initial={{ x: "-100%", skewX: -20 }}
          animate={{ x: isHovered ? "200%" : "-100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </motion.a>
    );
  }

  return (
    <motion.a
      ref={buttonRef}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ x: xSpring, y: ySpring }}
      className="group relative overflow-hidden border-2 border-offwhite/30 bg-transparent px-6 py-3 text-sm font-medium uppercase tracking-[0.15em] text-offwhite transition-colors md:px-10 md:py-4 md:text-base"
    >
      <span className="relative z-10">{children}</span>

      {/* Animated gradient border */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "conic-gradient(from 0deg, transparent 0%, #C9A227 50%, transparent 100%)",
          padding: "2px",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
        animate={{
          rotate: isHovered ? 360 : 0,
        }}
        transition={{
          duration: 2,
          ease: "linear",
          repeat: isHovered ? Infinity : 0,
        }}
      />

      {/* Fill animation */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-gold/20 to-gold/10"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{ transformOrigin: "left" }}
      />
    </motion.a>
  );
};

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={heroRef} className="relative h-screen w-full overflow-hidden bg-dark">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Gold testing laboratory samples"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-dark/95 via-dark/80 to-dark/60" />
        {/* Grain texture overlay */}
        <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />
      </motion.div>

      {/* Decorative Geometric Elements */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {/* Large Circle - Top Right */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full border-[3px] border-gold"
        />

        {/* Medium Circle - Bottom Left */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.08 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full border-[2px] border-gold"
        />

        {/* Diagonal Slash Accent */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 0.15 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-0 top-1/3 h-[2px] w-[600px] origin-right rotate-[135deg] bg-gradient-to-r from-transparent via-gold to-transparent"
        />
      </div>

      {/* Navigation */}
      <motion.nav
        style={{ opacity }}
        className="relative z-30 flex items-start justify-between px-8 py-8 md:px-12 lg:px-20"
      >
        <motion.div
          initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-4"
        >
          <div className="relative h-14 w-auto md:h-16 lg:h-20">
            <Image
              src="/logo.png"
              alt="GGC"
              width={160}
              height={80}
              className="h-full w-auto object-contain brightness-0 invert"
              priority
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:flex items-center gap-10"
        >
          {["Home", "About GGC", "Services", "Standards", "Mission & Vision", "Contact"].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
              className="group relative text-xs font-medium uppercase tracking-[0.2em] text-offwhite/70 transition-colors hover:text-offwhite"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
            >
              {item}
              <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </motion.div>
      </motion.nav>

      {/* Main Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 flex h-full items-center px-8 pb-32 pt-16 md:px-12 md:pt-20 lg:px-20 lg:pt-0"
      >
        <div className="grid w-full max-w-[1600px] grid-cols-1 gap-8 md:gap-12 lg:grid-cols-12 lg:gap-20">

          {/* Left Column - Main Headline */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 lg:space-y-12">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -30, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center gap-4"
            >
              <motion.div
                className="h-[1px] bg-gold"
                initial={{ width: 0 }}
                animate={{ width: 48 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              />
              <span className="font-mono text-xs tracking-[0.3em] text-gold">EST. 2024</span>
            </motion.div>

            {/* Main Headline with Character Animation */}
            <div className="space-y-1 md:space-y-2">
              <h1 className="font-serif text-5xl font-bold leading-[0.95] tracking-tight md:text-6xl lg:text-8xl xl:text-9xl">
                <SplitText
                  text="PURITY"
                  className="block text-offwhite"
                  delay={0.7}
                />
                <GradientSweepText
                  text="Defined"
                  className="block"
                  delay={1.1}
                />
              </h1>

              <h1 className="font-serif text-5xl font-bold leading-[0.95] tracking-tight md:text-6xl lg:text-8xl xl:text-9xl">
                <SplitText
                  text="TRUST"
                  className="block text-offwhite"
                  delay={1.4}
                />
                <GradientSweepText
                  text="Earned"
                  className="block"
                  delay={1.8}
                />
              </h1>
            </div>

            {/* Subheadline with Blur Animation */}
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 2.1 }}
              className="max-w-xl text-base leading-relaxed text-offwhite/80 md:text-lg lg:text-xl"
            >
              Gold & Silver Testing Laboratory
              <br />
              <motion.span
                className="text-base text-offwhite/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 2.3 }}
              >
                Fire Assay & XRF Analysis
              </motion.span>
            </motion.p>

            {/* CTAs with Enhanced Hover Effects */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 2.4 }}
              className="flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <MagneticButton href="#contact" variant="primary">
                Contact Us
              </MagneticButton>

              <MagneticButton href="#services" variant="secondary">
                Our Services
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column - Technical Details */}
          <div className="lg:col-span-5 flex items-end lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 2.5 }}
              className="w-full space-y-4 border-l-[1px] border-gold/30 pl-4 md:space-y-6 md:pl-6 lg:space-y-8 lg:pl-8"
            >
              {/* Certification Badge */}
              <motion.div
                className="space-y-2 md:space-y-3 lg:space-y-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 2.6 }}
              >
                <div className="inline-block border border-gold/50 bg-gold/5 px-4 py-2 backdrop-blur-sm">
                  <span className="font-mono text-xs tracking-[0.2em] text-gold">CERTIFIED</span>
                </div>

                <h3 className="text-lg font-semibold text-offwhite md:text-xl">
                  ISO 11426 Standard
                </h3>
                <p className="font-mono text-xs leading-relaxed text-offwhite/60 md:text-sm">
                  Certified Fire Assay Gold Testing
                  <br />
                  Delivering precise, reliable, trusted results
                </p>
              </motion.div>

              {/* Specifications */}
              <div className="space-y-2 border-t border-offwhite/10 pt-4 md:space-y-3 md:pt-6">
                {[
                  { label: "Accuracy", value: "99.99%" },
                  { label: "Standards", value: "ISO Certified" },
                  { label: "Recognition", value: "International" }
                ].map((spec, i) => (
                  <motion.div
                    key={spec.label}
                    className="flex justify-between"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 2.7 + i * 0.1 }}
                  >
                    <span className="font-mono text-xs uppercase tracking-wider text-offwhite/50">
                      {spec.label}
                    </span>
                    <span className="font-mono text-xs text-gold">{spec.value}</span>
                  </motion.div>
                ))}
              </div>

              {/* Location Badge */}
              <motion.div
                className="flex items-center gap-3 pt-2 md:pt-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 3.0 }}
              >
                <motion.div
                  className="h-2 w-2 rounded-full bg-gold"
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(201, 162, 39, 0.7)",
                      "0 0 0 8px rgba(201, 162, 39, 0)",
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                />
                <span className="font-mono text-xs tracking-wider text-offwhite/60">GERMAN GOLD CENTER</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 3.1 }}
        className="absolute bottom-12 left-1/2 z-20 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-3">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-12 w-6 items-start justify-center border border-offwhite/30 p-1"
          >
            <div className="h-2 w-1 bg-gold" />
          </motion.div>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-offwhite/40">Scroll</span>
        </div>
      </motion.div>
    </section>
  );
}
