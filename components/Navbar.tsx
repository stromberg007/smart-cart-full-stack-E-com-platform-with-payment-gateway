"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { ShoppingBag } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { cartItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between ${
        scrolled
          ? "bg-black/30 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-3">
        {/* Custom SVG Icon */}
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z"
            fill="url(#gradient)"
          />
          <path
            d="M15.5 10C14.7 10 14 10.7 14 11.5C14 12.3 14.7 13 15.5 13C16.3 13 17 12.3 17 11.5C17 10.7 16.3 10 15.5 10Z"
            fill="url(#gradient)"
          />
          <path
            d="M8.5 10C7.7 10 7 10.7 7 11.5C7 12.3 7.7 13 8.5 13C9.3 13 10 12.3 10 11.5C10 10.7 9.3 10 8.5 10Z"
            fill="url(#gradient)"
          />
          <path
            d="M12 16C10.5 16 9.2 15.2 8.5 14L9.8 13C10.3 13.8 11.1 14.5 12 14.5C12.9 14.5 13.7 13.8 14.2 13L15.5 14C14.8 15.2 13.5 16 12 16Z"
            fill="url(#gradient)"
          />
          <defs>
            <linearGradient
              id="gradient"
              x1="2"
              y1="2"
              x2="22"
              y2="22"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#C4521A" />
              <stop offset="1" stopColor="#C8A84B" />
            </linearGradient>
          </defs>
        </svg>
        <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-[#C4521A] to-[#C8A84B] bg-clip-text text-transparent">
          Cool Stuff
        </span>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative p-2 hover:bg-white/10 rounded-full transition-colors flex items-center justify-center"
        >
          <ShoppingBag size={24} />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#C4521A] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
        <button 
          onClick={() => setIsCartOpen(true)}
          className="px-6 py-2 rounded-full font-semibold text-[#FDF6EC] bg-[#3E1F0A] hover:bg-[#5D2E0F] hover:shadow-[0_0_15px_rgba(196,82,26,0.6)] transition-all duration-300"
        >
          View Cart
        </button>
      </div>
    </motion.nav>
  );
}
