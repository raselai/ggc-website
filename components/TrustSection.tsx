"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function TrustSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full overflow-hidden bg-dark">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/TRUST_SECTION-bg.png"
          alt="Molten gold pouring"
          fill
          className="object-cover opacity-40"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-dark/95 via-dark/85 to-dark/70" />
        {/* Grain texture */}
        <div className="absolute inset-0 opacity-[0.1] mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1600px] items-center px-8 py-20 md:px-12 lg:px-20">
        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left Column - Text Content */}
          <div className="flex flex-col justify-center space-y-8 lg:space-y-10">
            {/* Top Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-block rounded-full border border-gold/30 bg-gold/5 px-6 py-3 backdrop-blur-sm"
            >
              <p className="text-center text-sm font-medium leading-relaxed text-offwhite md:text-base">
                Where Gold Meets Trust. Purity Proven. Accuracy Assured.
              </p>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h2 className="font-serif text-4xl font-bold leading-tight text-offwhite md:text-5xl lg:text-6xl">
                Accuracy in
                <br />
                <span className="text-offwhite/90">Gold and Silver Testing</span>
              </h2>
            </motion.div>

            {/* Featured Text - PURITY & TRUST */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="space-y-2"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl font-bold text-gold md:text-4xl lg:text-5xl">
                  PURITY
                </span>
                <span className="font-serif text-2xl font-medium text-offwhite md:text-3xl lg:text-4xl">
                  Defined
                </span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl font-bold text-gold md:text-4xl lg:text-5xl">
                  TRUST
                </span>
                <span className="font-serif text-2xl font-medium text-offwhite md:text-3xl lg:text-4xl">
                  Earned
                </span>
              </div>
            </motion.div>

            {/* Detailed Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="space-y-4 rounded-lg border-l-2 border-gold/30 bg-dark/30 p-6 backdrop-blur-sm"
            >
              <p className="font-mono text-sm leading-relaxed text-offwhite/80 md:text-base">
                Accurate, Reliable, and Internationally-Recognized{" "}
                <span className="font-semibold text-gold">GOLD TESTING</span> through the{" "}
                <span className="font-semibold text-gold">FIRE ASSAY METHOD</span>, Delivering{" "}
                <span className="font-semibold text-gold">PRECISE</span> and{" "}
                <span className="font-semibold text-gold">TRUSTED</span> Results for{" "}
                <span className="font-semibold text-gold">TRUE GOLD PURITY</span>
              </p>
            </motion.div>

            {/* Decorative Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="h-[1px] w-full bg-gradient-to-r from-gold via-gold/50 to-transparent"
            />
          </div>

          {/* Right Column - Branding */}
          <div className="flex flex-col items-center justify-center space-y-8 lg:items-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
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
              <div className="space-y-2 text-center lg:text-right">
                <h3 className="font-serif text-3xl font-bold tracking-tight text-offwhite md:text-4xl lg:text-5xl">
                  German Gold Center
                </h3>
              </div>

              {/* Trust Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="mt-8 rounded-full bg-dark/50 px-8 py-4 backdrop-blur-md"
              >
                <p className="text-center font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold md:text-sm">
                  Your Trust is Most Valuable Asset
                </p>
              </motion.div>

              {/* Decorative Elements */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-gold/20 opacity-30 lg:h-60 lg:w-60" />
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full border border-gold/10 opacity-20 lg:h-48 lg:w-48" />
            </motion.div>

            {/* Stats Grid */}
            <div className="grid w-full grid-cols-3 gap-4 lg:gap-6">
              {[
                { label: "Accuracy", value: "99.99%" },
                { label: "ISO Certified", value: "11426" },
                { label: "Global Trust", value: "100%" }
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: -50, scale: 0.9 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: 0.7 + i * 0.2,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="rounded-lg border border-gold/20 bg-dark/40 p-4 text-center backdrop-blur-sm"
                >
                  <p className="font-serif text-2xl font-bold text-gold md:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-offwhite/60 md:text-xs">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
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
