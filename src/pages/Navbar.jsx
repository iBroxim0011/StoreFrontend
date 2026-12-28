import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { Input, Button } from "@heroui/react";
import { Search, ShoppingBag, Home, User } from "lucide-react";
import { motion } from "framer-motion";

const CATEGORIES = ["All", "Apparel", "Pants", "Trousers", "Sneakers", "Caps"];
const BRANDS = ["NORDLIGHT", "VANTA", "OKU STUDIO", "HALDEN", "KŌRI"];


function Navbar({ children }) {
    const [activeCategory, setActiveCategory] = useState("All");
    const [activeBrand, setActiveBrand] = useState(null);
    const [activeDock, setActiveDock] = useState("shop");
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="w-full bg-[#FFFFFF] text-[#0A0A0A] font-sans antialiased selection:bg-[#2F3FF5] selection:text-white">
            <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md border-b border-black/[0.06] py-3 shadow-[0_4px_30px_rgba(0,0,0,0.03)]" : "bg-white py-5 border-b border-transparent"}`}>
                <div className="mx-auto  max-w-[1200px] mx-15 sm:px-6 flex items-center gap-4 sm:gap-8">
                    <a href="/" className="text-xl sm:text-2xl font-black tracking-tighter text-black shrink-0">DRIPT<span className="text-black">.</span></a>
                    <div className="flex-1 min-w-0">
                        <Input fullWidth aria-label="Search brands, pieces" placeholder="Search brands, pieces" radius="full" variant="bordered" startContent={<Search className="w-4 h-4 text-neutral-400 pointer-events-none shrink-0 mr-1" />} classNames={{ base: "w-full max-w-full", mainWrapper: "w-full", inputWrapper: "w-full h-11 bg-[#F9F9F9] hover:bg-[#F3F3F3] border-neutral-200/80 shadow-none data-[hover=true]:border-neutral-300 group-data-[focus=true]:border-black transition-colors", input: "w-full text-sm placeholder:text-neutral-400 text-black", }} />
                    </div>
                    <Button isIconOnly radius="full" aria-label="Shopping bag" className="w-11 h-11 min-w-11 bg-[#0A0A0A] text-white hover:bg-neutral-800 shadow-[0_4px_14px_rgba(0,0,0,0.18)] transition-transform active:scale-95 shrink-0"><ShoppingBag className="w-[18px] h-[18px]" strokeWidth={2} /></Button>
                </div>
            </header>

            <main className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-8 sm:pt-12 ">
                <section className="mb-8 sm:mb-10">
                    <p className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-neutral-400 uppercase mb-3">NEW SEASON</p>
                    <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0A0A]">Street, <span className="text-[#2E42F5]">refined.</span></h1>
                </section>
                {/* categories */}
                <section className="flex flex-col gap-3.5 ">
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                        {CATEGORIES.map((category) => {
                            const path = category === "All" ? "/" : `/${category.toLowerCase()}`;
                            return (
                                <NavLink key={category} to={path} end={path === "/"} className={({ isActive }) => `relative px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-300 border ${isActive ? "text-white border-transparent" : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-black"}`}>
                                    {({ isActive }) => (<>{isActive && (<motion.span layoutId="activeCategoryPill" transition={{ type: "spring", stiffness: 380, damping: 30, mass: 0.8 }} className="absolute inset-0 bg-[#0A0A0A] rounded-full shadow-sm" />)}<span className="relative z-10">{category}</span></>)}
                                </NavLink>
                            );
                        })}
                    </div>


                    {/* Brands Row */}
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                        {BRANDS.map((brand) => {
                            const isActive = activeBrand === brand;
                            return (
                                <button key={brand} onClick={() => setActiveBrand(isActive ? null : brand)} className={`px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap transition-all duration-200 border ${isActive ? "bg-neutral-100 text-black border-black" : "bg-white text-neutral-500 border-neutral-200/80 hover:border-neutral-400 hover:text-black"}`}>{brand}</button>
                            );
                        })}
                    </div>
                </section>
            </main>


        </div>
    );
}

export default Navbar;  