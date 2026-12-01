"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
  product: Product;
  scrollYProgress: MotionValue<number>;
}

export default function ProductTextOverlays({ product, scrollYProgress }: ProductTextOverlaysProps) {
  const op1 = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  const op2 = useTransform(scrollYProgress, [0.15, 0.25, 0.35, 0.4], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.15, 0.25, 0.4], [50, 0, -50]);

  const op3 = useTransform(scrollYProgress, [0.4, 0.5, 0.6, 0.65], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.4, 0.5, 0.65], [50, 0, -50]);

  const op4 = useTransform(scrollYProgress, [0.65, 0.75, 0.9, 1], [0, 1, 1, 0]);
  const y4 = useTransform(scrollYProgress, [0.65, 0.75, 1], [50, 0, -50]);

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pointer-events-none flex flex-col justify-center h-full">
      {/* Section 1 */}
      <motion.div style={{ opacity: op1, y: y1 }} className="absolute left-6 md:left-12 top-[30%] max-w-xl">
        <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter drop-shadow-2xl" style={{ color: product.themeColor }}>
          {product.section1.title}
        </h1>
        <p className="text-2xl md:text-3xl font-medium text-white drop-shadow-lg">
          {product.section1.subtitle}
        </p>
      </motion.div>

      {/* Section 2 */}
      <motion.div style={{ opacity: op2, y: y2 }} className="absolute right-6 md:right-12 top-[40%] max-w-xl text-right">
        <h2 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight drop-shadow-2xl" style={{ color: product.themeColor }}>
          {product.section2.title}
        </h2>
        <p className="text-xl md:text-2xl text-white drop-shadow-lg">
          {product.section2.subtitle}
        </p>
      </motion.div>

      {/* Section 3 */}
      <motion.div style={{ opacity: op3, y: y3 }} className="absolute left-6 md:left-12 top-[30%] max-w-xl">
        <h2 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight drop-shadow-2xl" style={{ color: product.themeColor }}>
          {product.section3.title}
        </h2>
        <p className="text-xl md:text-2xl text-white drop-shadow-lg">
          {product.section3.subtitle}
        </p>
      </motion.div>

      {/* Section 4 */}
      <motion.div style={{ opacity: op4, y: y4 }} className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter drop-shadow-2xl" style={{ color: product.themeColor }}>
          {product.section4.title}
        </h2>
      </motion.div>
    </div>
  );
}
