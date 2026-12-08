import Image from "next/image";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

export function ParallaxBackground() {
  const t = useTranslations("hero.background");
  const backgroundRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: backgroundRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 80
  });

  const mountain3Y = useTransform(smoothProgress, [0, 0.5], ["0%", "30%"]);
  const planetsX = useTransform(smoothProgress, [0, 0.5], ["0%", "-10%"]);
  const mountain2Y = useTransform(smoothProgress, [0, 0.5], ["0%", "15%"]);
  const mountain1Y = useTransform(smoothProgress, [0, 0.5], ["0%", "5%"]);

  return (
    <div
      aria-hidden="true"
      ref={backgroundRef}
      className="absolute inset-x-0 top-0 h-screen overflow-hidden bg-black/40"
    >
      <figure className="relative h-screen overflow-hidden will-change-transform">
        {/* Background Layer - Sky */}
        <div className="absolute inset-0 -z-50 h-screen w-full">
          <Image
            src="/assets/images/sky.webp"
            alt={t("skyAlt")}
            fill
            sizes="100vw"
            preload
            className="object-cover object-bottom"
          />
        </div>

        {/* Mountain Layer 3 */}
        <motion.div
          className="absolute inset-0 -z-40"
          style={{ y: mountain3Y }}
        >
          <Image
            src="/assets/images/mountain-3.webp"
            alt={t("distantMountainsAlt")}
            fill
            sizes="100vw"
            loading="eager"
            className="object-cover object-bottom"
          />
        </motion.div>

        {/* Planets */}
        <motion.div className="absolute inset-0 -z-30" style={{ x: planetsX }}>
          <Image
            src="/assets/images/planets.webp"
            alt={t("planetsAlt")}
            fill
            sizes="100vw"
            loading="eager"
            className="object-cover object-bottom"
          />
        </motion.div>

        {/* Mountain Layer 2 */}
        <motion.div
          className="absolute inset-0 -z-20"
          style={{ y: mountain2Y }}
        >
          <Image
            src="/assets/images/mountain-2.webp"
            alt={t("middleMountainsAlt")}
            fill
            sizes="100vw"
            loading="eager"
            className="object-cover object-bottom"
          />
        </motion.div>

        {/* Mountain Layer 1 */}
        <motion.div
          className="absolute inset-0 -z-10"
          style={{ y: mountain1Y }}
        >
          <Image
            src="/assets/images/mountain-1.webp"
            alt={t("foregroundMountainsAlt")}
            fill
            sizes="100vw"
            loading="eager"
            className="object-cover object-bottom"
          />
        </motion.div>
      </figure>
    </div>
  );
}
