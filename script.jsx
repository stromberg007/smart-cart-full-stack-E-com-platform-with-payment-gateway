    const { useState, useEffect, useRef } = React;
    const { motion, AnimatePresence, useScroll, useTransform } = window.Motion;

    // --- DATA ---
    const products = [
      {
        id: "chocolate",
        name: "Cream Chocolate",
        subName: "Protein that you can spread.",
        price: "₹149",
        description: "8g Protein - Zero Guilt - 100% Indulgence",
        folderPath: "public/images/chocolate",
        themeColor: "#C4521A",
        gradient: "linear-gradient(135deg, #3E1F0A 0%, #C4521A 100%)",
        features: ["8g Protein", "No Preservatives", "100% Natural"],
        stats: [{ label: "Sugar", val: "3g" }, { label: "Protein", val: "8g" }, { label: "Pulp", val: "100%" }],
        section1: { title: "Cream Chocolate.", subtitle: "Protein that you can spread." },
        section2: { title: "Indulgence, upgraded.", subtitle: "Rich cashew nut butter blended with premium cocoa and coconut sugar for a spread that works as hard as you do." },
        section3: { title: "8 grams of protein.", subtitle: "A natural energy hit that fuels your body without the chalky shakes or cardboard bars." },
        section4: { title: "Made from nuts, not compromises.", subtitle: "" },
        detailsSection: {
          title: "The Spread Revolution",
          description: "Cool Stuff uses only hand-picked cashew nuts, rolled oats, and coconut sugar — cold-blended to preserve every enzyme and nutrient. No heat treatment. No fillers. No guilt. Each jar is a liquid gold experience in spreadable form.",
          imageAlt: "Cool Stuff Chocolate Spread Jar"
        },
        freshnessSection: {
          title: "Farm to Jar",
          description: "We believe in absolute transparency. Our cashews are sourced direct from Goa, our cocoa from sustainable farms. Cold-blending ensures zero oxidation and maximum flavor. HPP treatment keeps it safe and fresh without destroying the vital nutrients your body craves."
        },
        buyNowSection: {
          price: "₹149",
          unit: "per 300g jar",
          processingParams: ["Cold Blended", "Never Heated", "HPP Treated"],
          deliveryPromise: "Next-day delivery in metro cities. Insulated packaging keeps it perfect in transit.",
          returnPolicy: "100% Satisfaction Guarantee. Not happy? We'll replace it, no questions asked."
        }
      },
      {
        id: "dark",
        name: "Dark Chocolate",
        subName: "Velvety smooth. Deeply rich.",
        price: "₹159",
        description: "72% Cocoa - Almond Base - Plant Protein",
        folderPath: "public/images/dark",
        themeColor: "#5D4037",
        gradient: "linear-gradient(135deg, #1A0A05 0%, #5D4037 100%)",
        features: ["72% Cocoa", "Almond Base", "Plant Protein"],
        stats: [{ label: "Dairy", val: "0%" }, { label: "Protein", val: "10g" }, { label: "Cocoa", val: "72%" }],
        section1: { title: "Dark Chocolate.", subtitle: "Velvety smooth. Deeply rich." },
        section2: { title: "Decadence redefined.", subtitle: "72% ethically sourced cocoa blended with almond butter for a spread that feels sinful but isn't." },
        section3: { title: "Plant-powered fuel.", subtitle: "10g of plant protein packed into every spoonful. Your 2 AM craving just got an upgrade." },
        section4: { title: "Indulgence without compromise.", subtitle: "" },
        detailsSection: {
          title: "Ethically Sourced Cocoa",
          description: "Our dark cocoa comes from fair-trade farms in Ghana. Blended cold with house-made almond butter, this spread delivers a silky texture that rivals any European chocolate — but with zero cholesterol and 100% plant-based ingredients. This is what guilt-free actually tastes like.",
          imageAlt: "Cool Stuff Dark Chocolate Spread Jar"
        },
        freshnessSection: {
          title: "Cold-Crafted Perfection",
          description: "Heat destroys cocoa's precious flavonoids. That's why we blend our Dark Chocolate cold, every single batch. Our almond butter is pressed fresh daily, never stored. The result is a clean, intense chocolate hit that's heavy on flavor but light on your conscience."
        },
        buyNowSection: {
          price: "₹159",
          unit: "per 300g jar",
          processingParams: ["Plant Based", "Cold Blended", "Dairy Free"],
          deliveryPromise: "Shipped in insulated eco-friendly coolers. Stays perfect for 48 hours in transit.",
          returnPolicy: "Taste the difference or get your money back."
        }
      },
      {
        id: "hazelnut",
        name: "Hazelnut Cocoa",
        subName: "Your midnight bestie.",
        price: "₹169",
        description: "Heart Healthy - Cold Pressed - Immunity Booster",
        folderPath: "public/images/hazelnut",
        themeColor: "#C8A84B",
        gradient: "linear-gradient(135deg, #3E2A00 0%, #C8A84B 100%)",
        features: ["Real Hazelnuts", "Cold Pressed", "No Palm Oil"],
        stats: [{ label: "Palm Oil", val: "0%" }, { label: "Protein", val: "9g" }, { label: "Nuts", val: "100%" }],
        section1: { title: "Hazelnut Cocoa.", subtitle: "Your midnight bestie." },
        section2: { title: "The spread you grew up wanting.", subtitle: "Real roasted hazelnuts and premium cocoa — the childhood dream, reinvented for grown-up macros." },
        section3: { title: "Zero palm oil. All heart.", subtitle: "Packed with healthy fats and antioxidants. Spread it wide, spread it guilt-free." },
        section4: { title: "Pure nuts, pure love.", subtitle: "" },
        detailsSection: {
          title: "The Gold Standard",
          description: "Each jar contains over 40% real roasted hazelnuts — nothing else comes close. We cold-press our hazelnuts to extract maximum flavor without destroying their natural oils. No palm oil, no artificial stabilizers, no compromise. Just the spread you always wished Nutella was.",
          imageAlt: "Cool Stuff Hazelnut Cocoa Spread Jar"
        },
        freshnessSection: {
          title: "Roasted Fresh, Pressed Cold",
          description: "Our hazelnuts are roasted in small batches and pressed within hours. The cold-press process preserves the delicate hazelnut oils that give this spread its signature golden richness. We bottle immediately after blending to lock in the aroma and flavor that makes this truly special."
        },
        buyNowSection: {
          price: "₹169",
          unit: "per 300g jar",
          processingParams: ["Cold Pressed", "No Palm Oil", "Small Batch"],
          deliveryPromise: "Direct from our kitchen to your door. Guaranteed fresh on arrival.",
          returnPolicy: "Damaged in transit? Instant replacement, no questions asked."
        }
      }
    ];

    // --- COMPONENTS ---
    
    function Navbar({ cartItems = [], setIsCartOpen }) {
      const [scrolled, setScrolled] = useState(false);

      useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
      }, []);

      const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

      return (
        <motion.nav
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between ${
            scrolled ? "bg-black/30 backdrop-blur-xl border-b border-white/10" : "bg-transparent border-b border-transparent"
          }`}
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="url(#gradient)" />
              <path d="M15.5 10C14.7 10 14 10.7 14 11.5C14 12.3 14.7 13 15.5 13C16.3 13 17 12.3 17 11.5C17 10.7 16.3 10 15.5 10Z" fill="url(#gradient)" />
              <path d="M8.5 10C7.7 10 7 10.7 7 11.5C7 12.3 7.7 13 8.5 13C9.3 13 10 12.3 10 11.5C10 10.7 9.3 10 8.5 10Z" fill="url(#gradient)" />
              <path d="M12 16C10.5 16 9.2 15.2 8.5 14L9.8 13C10.3 13.8 11.1 14.5 12 14.5C12.9 14.5 13.7 13.8 14.2 13L15.5 14C14.8 15.2 13.5 16 12 16Z" fill="url(#gradient)" />
              <defs>
                <linearGradient id="gradient" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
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
            <button onClick={() => setIsCartOpen && setIsCartOpen(true)} className="relative p-2 hover:bg-white/10 rounded-full transition-colors flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C4521A] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button onClick={() => setIsCartOpen && setIsCartOpen(true)} className="px-6 py-2 rounded-full font-semibold text-[#FDF6EC] bg-[#3E1F0A] hover:bg-[#5D2E0F] hover:shadow-[0_0_15px_rgba(196,82,26,0.6)] transition-all duration-300">
              View Cart
            </button>
          </div>
        </motion.nav>
      );
    }

    function Footer() {
      return (
        <footer className="bg-[#0D0805] text-[#FDF6EC] pt-16 pb-8 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-[#C4521A] to-[#C8A84B] bg-clip-text text-transparent mb-4">Cool Stuff</h2>
              <p className="text-[#FDF6EC]/70 text-lg">Protein That You Can Spread.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-6 text-[#C8A84B]">Shop</h3>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-[#C4521A] transition-colors">Cream Chocolate</a></li>
                <li><a href="#" className="hover:text-[#C4521A] transition-colors">Dark Chocolate</a></li>
                <li><a href="#" className="hover:text-[#C4521A] transition-colors">Hazelnut Cocoa</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-6 text-[#C8A84B]">Support</h3>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-[#C4521A] transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-[#C4521A] transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-[#C4521A] transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-6 text-[#C8A84B]">Stay Updated</h3>
              <p className="text-[#FDF6EC]/70 mb-4">Join the revolution. Get early access to new flavors.</p>
              <div className="flex">
                <input type="email" placeholder="Your email" className="bg-[#3E1F0A] text-[#FDF6EC] px-4 py-2 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-[#C4521A] w-full" />
                <button className="bg-[#C4521A] hover:bg-[#A54113] text-white px-4 py-2 rounded-r-lg font-semibold transition-colors">Subscribe</button>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-[#FDF6EC]/50 text-sm mb-4 md:mb-0">© {new Date().getFullYear()} Cool Stuff. All rights reserved.</p>
            <p className="text-[#C8A84B] font-bold tracking-widest uppercase text-sm">Maaad Tasty. Zero Guilt.</p>
          </div>
        </footer>
      );
    }

    function ProductTextOverlays({ product, scrollYProgress }) {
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
          <motion.div style={{ opacity: op1, y: y1 }} className="absolute left-6 md:left-12 top-[30%] max-w-xl">
            <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter drop-shadow-2xl" style={{ color: product.themeColor }}>
              {product.section1.title}
            </h1>
            <p className="text-2xl md:text-3xl font-medium text-white drop-shadow-lg">{product.section1.subtitle}</p>
          </motion.div>

          <motion.div style={{ opacity: op2, y: y2 }} className="absolute right-6 md:right-12 top-[40%] max-w-xl text-right">
            <h2 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight drop-shadow-2xl" style={{ color: product.themeColor }}>
              {product.section2.title}
            </h2>
            <p className="text-xl md:text-2xl text-white drop-shadow-lg">{product.section2.subtitle}</p>
          </motion.div>

          <motion.div style={{ opacity: op3, y: y3 }} className="absolute left-6 md:left-12 top-[30%] max-w-xl">
            <h2 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight drop-shadow-2xl" style={{ color: product.themeColor }}>
              {product.section3.title}
            </h2>
            <p className="text-xl md:text-2xl text-white drop-shadow-lg">{product.section3.subtitle}</p>
          </motion.div>

          <motion.div style={{ opacity: op4, y: y4 }} className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter drop-shadow-2xl" style={{ color: product.themeColor }}>
              {product.section4.title}
            </h2>
          </motion.div>
        </div>
      );
    }

    function ProductJarScroll({ product }) {
      const canvasRef = useRef(null);
      const containerRef = useRef(null);
      const [images, setImages] = useState([]);
      const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
      });

      const frameCount = 200;

      useEffect(() => {
        const loadedImages = [];
        let loadedCount = 0;

        for (let i = 1; i <= frameCount; i++) {
          const img = new Image();
          img.src = `${product.folderPath}/${i}.jpg`;
          img.onload = () => {
            loadedCount++;
            if (loadedCount === frameCount) {
              setImages(loadedImages);
            }
          };
          loadedImages.push(img);
        }
        setImages(loadedImages);
      }, [product.folderPath]);

      useEffect(() => {
        if (!images.length || !canvasRef.current) return;
        
        const renderFrame = () => {
          const canvas = canvasRef.current;
          if (!canvas) return;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;

          const progress = scrollYProgress.get();
          const frameIndex = Math.min(frameCount - 1, Math.floor(progress * frameCount));
          const img = images[frameIndex];
          
          if (!img || !img.complete) return;

          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;

          const hRatio = canvas.width / img.width;
          const vRatio = canvas.height / img.height;
          const ratio = Math.min(hRatio, vRatio) * 1.1; 
          
          const centerShift_x = (canvas.width - img.width * ratio) / 2;
          const centerShift_y = (canvas.height - img.height * ratio) / 2;

          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
        };

        const unsubscribe = scrollYProgress.on("change", () => requestAnimationFrame(renderFrame));
        requestAnimationFrame(renderFrame);
        window.addEventListener("resize", renderFrame);
        
        return () => {
          unsubscribe();
          window.removeEventListener("resize", renderFrame);
        };
      }, [images, scrollYProgress]);

      return (
        <div ref={containerRef} className="h-[500vh] w-full relative">
          <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 mix-blend-screen opacity-90" />
            <ProductTextOverlays product={product} scrollYProgress={scrollYProgress} />
          </div>
        </div>
      );
    }

    function CartSidebar({ isCartOpen, setIsCartOpen, cartItems, updateQuantity, cartTotal, handleCheckout }) {
      return (
        <AnimatePresence>
          {isCartOpen && (
            <React.Fragment>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCartOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />
              <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", bounce: 0, duration: 0.4 }} className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0D0805] border-l border-white/10 z-50 flex flex-col shadow-2xl">
                {/* header */}
                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                    Cart
                  </h2>
                  <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                  </button>
                </div>
                {/* items */}
                <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                  {cartItems.length === 0 ? (
                    <div className="text-center text-white/50 mt-10">
                      <svg className="w-12 h-12 mx-auto mb-4 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                      <p>Your cart is empty.</p>
                    </div>
                  ) : cartItems.map(item => (
                    <div key={item.product.id} className="flex gap-4 items-center bg-white/5 p-4 rounded-2xl border border-white/5">
                      <div className="w-20 h-20 bg-black/20 rounded-xl overflow-hidden relative border border-white/10 flex items-center justify-center">
                        <img src={`${item.product.folderPath}/1.jpg`} alt={item.product.name} className="w-full h-full object-cover opacity-80" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg" style={{ color: item.product.themeColor }}>{item.product.name}</h3>
                        <p className="text-sm text-white/60 mb-2">{item.product.price}</p>
                        <div className="flex items-center gap-3 bg-black/40 w-fit px-3 py-1.5 rounded-full border border-white/10">
                          <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="hover:text-white transition-colors text-white/60">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                          </button>
                          <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="hover:text-white transition-colors text-white/60">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* footer */}
                <div className="p-6 border-t border-white/10 bg-black/20">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-white/60">Subtotal</span>
                    <span className="text-2xl font-bold">₹{cartTotal}</span>
                  </div>
                  <button id="checkout-btn" onClick={handleCheckout} disabled={cartItems.length === 0} className="w-full py-4 rounded-full font-bold text-xl flex items-center justify-center gap-3 transition-transform hover:scale-105 bg-white text-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
                    Checkout Securely
                  </button>
                </div>
              </motion.div>
            </React.Fragment>
          )}
        </AnimatePresence>
      );
    function CheckoutPage({ cartItems, cartTotal, onBack, onComplete }) {
      const [step, setStep] = useState(1);
      const [isProcessing, setIsProcessing] = useState(false);

      const handlePay = (e) => {
        e.preventDefault();
        setIsProcessing(true);
        setTimeout(() => {
          setIsProcessing(false);
          onComplete();
        }, 2000);
      };

      return (
        <div className="min-h-screen bg-[#0D0805] text-white pt-24 px-6 pb-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
            {/* Form Section */}
            <div className="flex-1">
              <button onClick={onBack} className="flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                Back to Home
              </button>
              
              <h1 className="text-4xl font-bold mb-8">Checkout</h1>

              <form onSubmit={handlePay} className="space-y-8">
                {/* Shipping Address */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                  <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3"><span className="bg-[#C4521A] w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span> Shipping Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input required type="text" placeholder="First Name" className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#C8A84B] w-full" />
                    <input required type="text" placeholder="Last Name" className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#C8A84B] w-full" />
                    <input required type="email" placeholder="Email Address" className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#C8A84B] w-full md:col-span-2" />
                    <input required type="text" placeholder="Street Address" className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#C8A84B] w-full md:col-span-2" />
                    <input required type="text" placeholder="City" className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#C8A84B] w-full" />
                    <input required type="text" placeholder="PIN Code" className="bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#C8A84B] w-full" />
                  </div>
                </div>

                {/* Payment Options */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                  <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3"><span className="bg-[#C4521A] w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span> Payment Method</h2>
                  <div className="space-y-4">
                    <label className="flex items-center gap-4 p-4 border border-[#C8A84B] bg-[#C8A84B]/10 rounded-xl cursor-pointer">
                      <input type="radio" name="payment" defaultChecked className="w-5 h-5 accent-[#C4521A]" />
                      <span className="font-medium text-lg">Razorpay (Cards, UPI, NetBanking)</span>
                    </label>
                    <label className="flex items-center gap-4 p-4 border border-white/10 bg-black/50 rounded-xl cursor-pointer hover:border-white/30 transition-colors">
                      <input type="radio" name="payment" className="w-5 h-5 accent-[#C4521A]" />
                      <span className="font-medium text-lg">Cash on Delivery</span>
                    </label>
                  </div>
                </div>

                <button type="submit" disabled={isProcessing} className="w-full py-5 rounded-full font-bold text-xl flex items-center justify-center gap-3 transition-transform hover:scale-105 bg-gradient-to-r from-[#C4521A] to-[#C8A84B] text-black disabled:opacity-70 disabled:hover:scale-100 shadow-[0_0_20px_rgba(196,82,26,0.4)]">
                  {isProcessing ? (
                    <><svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Processing Payment...</>
                  ) : `Pay ₹${cartTotal}`}
                </button>
              </form>
            </div>

            {/* Order Summary */}
            <div className="w-full md:w-[400px]">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 sticky top-32">
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
                <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2">
                  {cartItems.map(item => (
                    <div key={item.product.id} className="flex gap-4 items-center">
                      <div className="w-16 h-16 bg-black/40 rounded-xl border border-white/10 overflow-hidden">
                        <img src={`${item.product.folderPath}/1.jpg`} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{item.product.name}</h4>
                        <p className="text-white/50 text-sm">Qty: {item.quantity}</p>
                      </div>
                      <div className="font-bold text-[#C8A84B]">₹{parseInt(item.product.price.replace(/[^0-9]/g, "")) * item.quantity}</div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-white/10 pt-6 space-y-4">
                  <div className="flex justify-between text-white/60">
                    <span>Subtotal</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Shipping</span>
                    <span className="text-green-400">FREE</span>
                  </div>
                  <div className="flex justify-between text-2xl font-bold pt-4 border-t border-white/10">
                    <span>Total</span>
                    <span className="text-[#C4521A]">₹{cartTotal}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    function SuccessPage({ onBackToHome }) {
      return (
        <div className="min-h-screen bg-[#0D0805] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white/5 border border-white/10 rounded-3xl p-10 text-center shadow-2xl">
            <div className="w-24 h-24 bg-gradient-to-tr from-[#C4521A] to-[#C8A84B] rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(200,168,75,0.3)]">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </div>
            <h1 className="text-4xl font-black mb-4">Payment Successful!</h1>
            <p className="text-white/60 text-lg mb-8">Thank you for your order. We've received your payment and your delicious spreads will be on their way soon.</p>
            <div className="bg-black/30 p-4 rounded-xl border border-white/5 mb-8">
              <p className="text-sm text-white/50 mb-1">Order ID</p>
              <p className="font-mono text-lg text-[#C8A84B]">#ORD-{Math.random().toString(36).substring(2, 10).toUpperCase()}</p>
            </div>
            <button onClick={onBackToHome} className="w-full py-4 rounded-full font-bold text-lg bg-white text-black hover:scale-105 transition-transform">
              Continue Shopping
            </button>
          </div>
        </div>
      );
    }

    function App() {
      const [currentIndex, setCurrentIndex] = useState(0);
      const [cartItems, setCartItems] = useState([]);
      const [isCartOpen, setIsCartOpen] = useState(false);
      const [view, setView] = useState("home");

      useEffect(() => {
        window.scrollTo(0, 0);
        if (new Date().getHours() >= 22 || new Date().getHours() < 5) {
          document.body.classList.add("midnight-mode");
        } else {
          document.body.classList.remove("midnight-mode");
        }
        document.documentElement.style.setProperty('--product-gradient', products[currentIndex].gradient);
        
        // Initialize Lucide icons
        if (window.lucide) {
          window.lucide.createIcons();
        }
      }, [currentIndex]);

      const product = products[currentIndex];
      const nextProduct = () => setCurrentIndex((prev) => (prev + 1) % products.length);
      const prevProduct = () => setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);

      const addToCart = (prod, quantity = 1) => {
        setCartItems(prev => {
          const existing = prev.find(item => item.product.id === prod.id);
          if (existing) {
            return prev.map(item => item.product.id === prod.id ? { ...item, quantity: item.quantity + quantity } : item);
          }
          return [...prev, { product: prod, quantity }];
        });
      };

      const updateQuantity = (productId, quantity) => {
        if (quantity < 1) {
          setCartItems(prev => prev.filter(item => item.product.id !== productId));
          return;
        }
        setCartItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
      };

      const cartTotal = cartItems.reduce((total, item) => total + parseInt(item.product.price.replace(/[^0-9]/g, "")) * item.quantity, 0);

      const handleCheckout = () => {
        if (cartTotal === 0) return;
        setIsCartOpen(false);
        setView("checkout");
      };

      const handlePaymentComplete = () => {
        setCartItems([]);
        setView("success");
      };

      const handleBackToHome = () => {
        setView("home");
      };

      const handleAddToCart = () => {
        addToCart(product, 1);
      };

      const handleDirectBuy = () => {
        addToCart(product, 1);
        setIsCartOpen(true);
      };

      if (view === "success") {
        return <SuccessPage onBackToHome={handleBackToHome} />;
      }

      if (view === "checkout") {
        return <CheckoutPage cartItems={cartItems} cartTotal={cartTotal} onBack={handleBackToHome} onComplete={handlePaymentComplete} />;
      }

      return (
        <main className="min-h-screen">
          <CartSidebar 
            isCartOpen={isCartOpen} 
            setIsCartOpen={setIsCartOpen} 
            cartItems={cartItems} 
            updateQuantity={updateQuantity} 
            cartTotal={cartTotal} 
            handleCheckout={handleCheckout} 
          />
          <Navbar cartItems={cartItems} setIsCartOpen={setIsCartOpen} />

          <button onClick={prevProduct} className="fixed left-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/50 transition-all border border-white/10 hidden md:block">
            <i data-lucide="chevron-left" className="w-8 h-8"></i>
          </button>
          
          <button onClick={nextProduct} className="fixed right-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/50 transition-all border border-white/10 hidden md:block">
            <i data-lucide="chevron-right" className="w-8 h-8"></i>
          </button>

          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
            <div className="bg-black/40 backdrop-blur-xl border border-white/20 p-2 rounded-full flex gap-2 shadow-2xl">
              {products.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    idx === currentIndex ? "bg-white text-black shadow-lg" : "text-white/70 hover:text-white hover:bg-white/10"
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
              <ProductJarScroll product={product} />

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

                  <div className="bg-black/20 backdrop-blur-3xl border border-white/10 p-12 rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-20">
                      <i data-lucide="heart" className="w-32 h-32" style={{ color: product.themeColor }}></i>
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

              <section className="py-24 px-6 relative z-10 bg-black/30 border-y border-white/5">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
                  <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex-1">
                    <h2 className="text-5xl font-black mb-4">Secure your jar.</h2>
                    <p className="text-2xl text-white/80 mb-8">{product.buyNowSection.deliveryPromise}</p>
                    <div className="flex flex-wrap gap-4 mb-8">
                      {product.buyNowSection.processingParams.map((param, i) => (
                        <span key={i} className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-sm font-medium border border-white/10">
                          <i data-lucide="leaf" className="w-4 h-4" style={{ color: product.themeColor }}></i>
                          {param}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-white/50 italic">{product.buyNowSection.returnPolicy}</p>
                  </motion.div>

                  <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="bg-[#0D0805] p-10 rounded-[2rem] border border-white/10 shadow-2xl w-full md:w-auto min-w-[350px]">
                    <div className="flex items-end gap-2 mb-2">
                      <span className="text-6xl font-black" style={{ color: product.themeColor }}>{product.buyNowSection.price}</span>
                      <span className="text-white/50 pb-2">{product.buyNowSection.unit}</span>
                    </div>
                    <hr className="border-white/10 my-6" />
                    <button onClick={handleAddToCart} className="w-full py-5 rounded-full font-bold text-xl flex items-center justify-center gap-3 transition-transform hover:scale-105" style={{ backgroundColor: product.themeColor, color: '#0D0805' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                      Add to Cart
                    </button>
                    <button onClick={handleDirectBuy} className="w-full py-4 mt-4 rounded-full font-bold text-white border border-white/20 hover:bg-white/5 transition-colors">
                      Buy Now
                    </button>
                  </motion.div>
                </div>
              </section>

              <section className="py-32 px-6 text-center">
                <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  <p className="text-xl text-white/60 mb-6 font-medium tracking-widest uppercase">Up Next</p>
                  <button onClick={nextProduct} className="text-5xl md:text-8xl font-black group flex items-center justify-center gap-6 mx-auto hover:gap-12 transition-all duration-500">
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

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<App />);
