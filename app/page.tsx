"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductJarScroll from "@/components/ProductJarScroll";
import { ChevronLeft, ChevronRight, ShoppingBag, Leaf, Zap, Heart } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { addToCart, setIsCartOpen } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Midnight mode check
    if (new Date().getHours() >= 22 || new Date().getHours() < 5) {
      document.body.classList.add("midnight-mode");
    } else {
      document.body.classList.remove("midnight-mode");
    }
    
    // Set dynamic body gradient based on product
    const product = products[currentIndex];
    document.documentElement.style.setProperty('--product-gradient', product.gradient);
  }, [currentIndex]);

  const product = products[currentIndex];
  
  const nextProduct = () => setCurrentIndex((prev) => (prev + 1) % products.length);
  const prevProduct = () => setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);

  const handleBuy = () => {
    addToCart(product, 1);
  };

  const handleDirectBuy = () => {
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Fixed Navigation Arrows */}
      <button 
        onClick={prevProduct}
        className="fixed left-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/50 transition-all border border-white/10 hidden md:block"
      >
        <ChevronLeft size={32} />
      </button>
      <button 
        onClick={nextProduct}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/50 transition-all border border-white/10 hidden md:block"
      >
        <ChevronRight size={32} />
      </button>

      {/* Fixed Bottom Menu */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-black/40 backdrop-blur-xl border border-white/20 p-2 rounded-full flex gap-2 shadow-2xl">
          {products.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setCurrentIndex(idx)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                idx === currentIndex 
                  ? "bg-white text-black shadow-lg" 
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, filter: "blur(20px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(20px)" }}
          transition={{ duration: 0.8 }}
        >
          {/* 1. Scroll Experience */}
          <ProductJarScroll product={product} />

          {/* 2. Product Details & Stats Section */}
          <section className="py-32 px-6 relative z-10 max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
            >
              <div>
                <h3 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: product.themeColor }}>
                  {product.detailsSection.title}
                </h3>
                <p className="text-xl leading-relaxed text-white/90 mb-12 font-light">
                  {product.detailsSection.description}
                </p>
                
                <div className="grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
                  {product.stats.map((stat, i) => (
                    <div key={i}>
                      <p className="text-4xl font-black mb-2" style={{ color: product.themeColor }}>{stat.val}</p>
                      <p className="text-sm text-white/60 uppercase tracking-widest">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tagline Box */}
              <div className="bg-black/20 backdrop-blur-3xl border border-white/10 p-12 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-20">
                  <Heart size={120} color={product.themeColor} />
                </div>
                <h4 className="text-3xl font-bold mb-4" style={{ color: product.themeColor }}>
                  {product.freshnessSection.title}
                </h4>
                <p className="text-lg text-white/80 relative z-10 leading-relaxed mb-8">
                  {product.freshnessSection.description}
                </p>
                
                <div className="inline-block px-6 py-3 rounded-full border border-white/20 text-sm tracking-widest font-bold uppercase" style={{ color: product.themeColor }}>
                  Maaad Tasty. Zero Guilt.
                </div>
              </div>
            </motion.div>
          </section>

          {/* 3. Buy Now Section */}
          <section className="py-24 px-6 relative z-10 bg-black/30 border-y border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1"
              >
                <h2 className="text-5xl font-black mb-4">Secure your jar.</h2>
                <p className="text-2xl text-white/80 mb-8">{product.buyNowSection.deliveryPromise}</p>
                
                <div className="flex flex-wrap gap-4 mb-8">
                  {product.buyNowSection.processingParams.map((param, i) => (
                    <span key={i} className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-sm font-medium border border-white/10">
                      <Leaf size={16} style={{ color: product.themeColor }} />
                      {param}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-white/50 italic">{product.buyNowSection.returnPolicy}</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-[#0D0805] p-10 rounded-[2rem] border border-white/10 shadow-2xl w-full md:w-auto min-w-[350px]"
              >
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-6xl font-black" style={{ color: product.themeColor }}>{product.buyNowSection.price}</span>
                  <span className="text-white/50 pb-2">{product.buyNowSection.unit}</span>
                </div>
                <hr className="border-white/10 my-6" />
                <button 
                  onClick={handleBuy}
                  className="w-full py-5 rounded-full font-bold text-xl flex items-center justify-center gap-3 transition-transform hover:scale-105"
                  style={{ backgroundColor: product.themeColor, color: '#0D0805' }}
                >
                  <ShoppingBag size={24} />
                  Add to Cart
                </button>
                <button 
                  onClick={handleDirectBuy}
                  className="w-full py-4 mt-4 rounded-full font-bold text-white border border-white/20 hover:bg-white/5 transition-colors"
                >
                  Buy Now
                </button>
              </motion.div>
            </div>
          </section>

          {/* 4. Next Flavor CTA */}
          <section className="py-32 px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xl text-white/60 mb-6 font-medium tracking-widest uppercase">Up Next</p>
              <button 
                onClick={nextProduct}
                className="text-5xl md:text-8xl font-black group flex items-center justify-center gap-6 mx-auto hover:gap-12 transition-all duration-500"
              >
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
                  Try {products[(currentIndex + 1) % products.length].name}
                </span>
                <span className="text-white group-hover:translate-x-4 transition-transform duration-500">→</span>
              </button>
            </motion.div>
          </section>

        </motion.div>
      </AnimatePresence>
      
      <Footer />
    </main>
  );
}
