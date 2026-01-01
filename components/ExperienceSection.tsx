"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full overflow-hidden bg-dark">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/Experience-Precision-bg.png"
          alt="Precision laser work with gold sparks"
          fill
          className="object-cover opacity-50"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-dark/90 via-dark/80 to-dark/70" />
        {/* Grain texture */}
        <div className="absolute inset-0 opacity-[0.1] mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1600px] items-center px-8 py-20 md:px-12 lg:px-20">
        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left Column - Text Content */}
          <div className="flex flex-col justify-center space-y-8 lg:space-y-10">
            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h2 className="font-serif text-4xl font-bold leading-tight text-offwhite md:text-5xl lg:text-6xl">
                Experience Precision
                <br />
                <span className="text-offwhite">You Can Trust</span>
              </h2>
            </motion.div>

            {/* First Description Block - Glassmorphism */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="space-y-4 rounded-lg border border-offwhite/20 bg-offwhite/10 p-6 backdrop-blur-xl md:p-8"
            >
              <p className="text-sm leading-relaxed text-offwhite/90 md:text-base lg:text-lg">
                At <span className="font-bold text-gold">German Gold Center</span>, we provide accurate and reliable gold and precious metals testing using the{" "}
                <span className="font-bold text-gold">ISO 11426:2021</span> standard and the{" "}
                <span className="font-bold text-gold">Fire Assay (cupellation)</span> method, the most precise technique for determining gold purity.
              </p>
            </motion.div>

            {/* Second Description Block - Glassmorphism */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="space-y-4 rounded-lg border border-offwhite/20 bg-offwhite/10 p-6 backdrop-blur-xl md:p-8"
            >
              <p className="text-sm leading-relaxed text-offwhite/90 md:text-base lg:text-lg">
                All testing is performed within a{" "}
                <span className="font-bold text-gold">ISO/IEC 17025</span>-aligned quality management system, ensuring technical competence, traceability, and accurate results. Our team of certified chemists and quality professionals is committed to delivering trusted, high-quality results and continuously advancing toward formal accreditation.
              </p>
            </motion.div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="rounded-lg border border-offwhite/30 bg-dark/50 p-6 backdrop-blur-sm"
            >
              <p className="text-center font-serif text-lg italic leading-relaxed text-offwhite/90 md:text-xl">
                "Accurate gold testing begins with expertise, integrity, and commitment."
              </p>
            </motion.div>

            {/* Decorative Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="h-[1px] w-full bg-gradient-to-r from-gold via-gold/50 to-transparent"
            />
          </div>

          {/* Right Column - Branding & CTA */}
          <div className="flex flex-col items-center justify-center space-y-8 lg:items-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative w-full max-w-md"
            >
              {/* Large Logo */}
              <div className="relative mb-8 flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="GGC Logo"
                  width={400}
                  height={200}
                  className="h-auto w-64 object-contain md:w-80 lg:w-96"
                  priority
                />
              </div>

              {/* Company Name */}
              <div className="mb-8 space-y-2 text-center lg:text-right">
                <h3 className="font-serif text-2xl font-bold tracking-tight text-offwhite md:text-3xl lg:text-4xl">
                  German Gold Center
                </h3>
                <p className="text-sm font-medium text-offwhite/80 md:text-base">
                  Gold and Silver Testing Laboratory
                </p>
              </div>

              {/* Support Message */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="rounded-lg bg-dark/70 px-8 py-6 backdrop-blur-md"
              >
                <p className="text-center font-mono text-sm font-bold uppercase tracking-[0.15em] text-offwhite md:text-base lg:text-lg">
                  Your Trust and Support
                  <br />
                  <span className="text-gold">Help Us Grow</span>
                </p>
              </motion.div>

              {/* Decorative Elements */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-gold/20 opacity-30 lg:h-60 lg:w-60" />
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full border border-gold/10 opacity-20 lg:h-48 lg:w-48" />
            </motion.div>

            {/* Key Features Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="grid w-full max-w-md grid-cols-2 gap-4"
            >
              {[
                { label: "ISO 11426:2021", icon: "✓" },
                { label: "Fire Assay Method", icon: "✓" },
                { label: "ISO/IEC 17025", icon: "✓" },
                { label: "Certified Chemists", icon: "✓" }
              ].map((feature, i) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.8 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="flex items-center gap-2 rounded-lg border border-gold/30 bg-dark/40 p-3 backdrop-blur-sm"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-xs font-bold text-dark">
                    {feature.icon}
                  </span>
                  <p className="font-mono text-xs font-medium text-offwhite">
                    {feature.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Accent Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent"
      />
    </section>
  );
}
