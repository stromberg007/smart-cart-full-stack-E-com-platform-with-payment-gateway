export default function Footer() {
  return (
    <footer className="bg-[#0D0805] text-[#FDF6EC] pt-16 pb-8 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-[#C4521A] to-[#C8A84B] bg-clip-text text-transparent mb-4">
            Cool Stuff
          </h2>
          <p className="text-[#FDF6EC]/70 text-lg">
            Protein That You Can Spread.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-6 text-[#C8A84B]">Shop</h3>
          <ul className="space-y-4">
            <li><a href="#" className="hover:text-[#C4521A] transition-colors">Cream Chocolate</a></li>
            <li><a href="#" className="hover:text-[#C4521A] transition-colors">Dark Chocolate</a></li>
            <li><a href="#" className="hover:text-[#C4521A] transition-colors">Hazelnut Cocoa</a></li>
            <li><a href="#" className="hover:text-[#C4521A] transition-colors">All Products</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-6 text-[#C8A84B]">Support</h3>
          <ul className="space-y-4">
            <li><a href="#" className="hover:text-[#C4521A] transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-[#C4521A] transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-[#C4521A] transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-[#C4521A] transition-colors">Wholesale</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-6 text-[#C8A84B]">Stay Updated</h3>
          <p className="text-[#FDF6EC]/70 mb-4">
            Join the revolution. Get early access to new flavors.
          </p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-[#3E1F0A] text-[#FDF6EC] px-4 py-2 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-[#C4521A] w-full"
            />
            <button className="bg-[#C4521A] hover:bg-[#A54113] text-white px-4 py-2 rounded-r-lg font-semibold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between">
        <p className="text-[#FDF6EC]/50 text-sm mb-4 md:mb-0">
          © {new Date().getFullYear()} Cool Stuff. All rights reserved.
        </p>
        <p className="text-[#C8A84B] font-bold tracking-widest uppercase text-sm">
          Maaad Tasty. Zero Guilt.
        </p>
      </div>
    </footer>
  );
}
