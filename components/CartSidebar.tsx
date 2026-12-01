"use client";

import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";

export default function CartSidebar() {
  const { cartItems, isCartOpen, setIsCartOpen, updateQuantity, cartTotal } = useCart();

  const handleCheckout = async () => {
    if (cartTotal === 0) return;

    // Dynamically load Razorpay script
    const loadScript = () => {
      return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });
    };

    const res = await loadScript();
    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    const options = {
      key: "rzp_test_dummy_key", // Dummy test key for frontend mockup
      amount: cartTotal * 100, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
      currency: "INR",
      name: "Cool Stuff",
      description: "Test Transaction for Premium Protein Spread",
      handler: function (response: any) {
        alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
        setIsCartOpen(false);
      },
      prefill: {
        name: "Test User",
        email: "test.user@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#C4521A",
      },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0D0805] border-l border-white/10 z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <ShoppingBag size={24} /> Cart
              </h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {cartItems.length === 0 ? (
                <div className="text-center text-white/50 mt-10">
                  <ShoppingBag size={48} className="mx-auto mb-4 opacity-50" />
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.product.id} className="flex gap-4 items-center bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="w-20 h-20 bg-black/20 rounded-xl overflow-hidden relative border border-white/10 flex items-center justify-center text-xs">
                      <img src={`${item.product.folderPath}/1.jpg`} alt={item.product.name} className="w-full h-full object-cover opacity-80" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg" style={{ color: item.product.themeColor }}>
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-white/60 mb-2">{item.product.price}</p>
                      
                      <div className="flex items-center gap-3 bg-black/40 w-fit px-3 py-1.5 rounded-full border border-white/10">
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="hover:text-white transition-colors text-white/60"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="hover:text-white transition-colors text-white/60"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/10 bg-black/20">
              <div className="flex justify-between items-center mb-6">
                <span className="text-white/60">Subtotal</span>
                <span className="text-2xl font-bold">₹{cartTotal}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={cartItems.length === 0}
                className="w-full py-4 rounded-full font-bold text-xl flex items-center justify-center gap-3 transition-transform hover:scale-105 bg-white text-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                Checkout Securely
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
