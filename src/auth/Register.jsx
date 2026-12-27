import { Tabs } from "@heroui/react";
import { useEffect, useState } from "react";

import Signup from "./Signup";
import Login from "./Login";

const SLIDES = [
    {
        src: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200&auto=format&fit=crop",
        alt: "Season 01 Drop - Look 1",
        tag: "SEASON 01 — DROP",
        titleLine1: "Wear the",
        titleLine2: "next thing.",
        position: "object-[50%_12%]", // Yuz to'liq ko'rinishi uchun tepaga fokus
    },
    {
        src: "https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1200&auto=format&fit=crop",
        alt: "Season 02 Drop - Look 2",
        tag: "SEASON 02 — EDITION",
        titleLine1: "Move with",
        titleLine2: "bold style.",
        position: "object-[50%_8%]",
    },
    {
        src: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&auto=format&fit=crop",
        alt: "Season 03 Drop - Look 3",
        tag: "SEASON 03 — ARCHIVE",
        titleLine1: "Built for",
        titleLine2: "the street.",
        position: "object-top",
    },
];

function Register() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [activeTab, setActiveTab] = useState("login");

    const handleSkip = () => {
        console.log("Skip bosildi");
    };
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % SLIDES.length);
        }, 25000000);

        return () => clearInterval(interval);
    }, []);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const normX = (e.clientX - rect.left) / rect.width - 0.5;
        const normY = (e.clientY - rect.top) / rect.height - 0.5;
        setOffset({
            x: -normX * 16,
            y: -normY * 12,
        });
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
        setOffset({ x: 0, y: 0 });
    };
    const currentSlide = SLIDES[activeIndex];


    return (
        <div>
            <div className="grid grid-cols-12 h-screen">
                <div onMouseEnter={() => setIsHovering(true)} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="relative col-span-6 w-full h-full overflow-hidden bg-black text-white flex flex-col justify-between p-10 select-none">
                    <div className="absolute inset-0 pointer-events-none">
                        {SLIDES.map((slide, index) => {
                            const isActive = index === activeIndex;
                            return (<img key={slide.src} src={slide.src} alt={slide.alt} style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${isHovering ? 1.07 : 1.04})`, }} className={`absolute inset-0 w-full h-full object-cover ${slide.position} transition-all duration-700 ease-out ${isActive ? "opacity-100" : "opacity-0"}`} />);
                        })}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25 pointer-events-none" />
                    <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-end">
                            <a href="/" className="text-2xl font-extrabold tracking-tight uppercase text-white font-mono">DRIPT</a>
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mb-2"></div>
                        </div>
                        <button onClick={handleSkip} className="px-4 py-1.5 text-sm font-medium text-white/90 hover:text-white bg-black/20 hover:bg-black/40 border border-white/30 rounded-full backdrop-blur-sm transition-all duration-200 cursor-pointer">Skip</button>
                    </div>

                    <div className="relative z-10 flex items-end justify-between gap-4">
                        <div className="max-w-md">
                            <p className="text-xs font-medium tracking-[0.2em] uppercase text-white/75 mb-3">{currentSlide.tag}</p>
                            <h1 className="text-6xl font-bold leading-[1.08] tracking-tight text-white">{currentSlide.titleLine1}<br />{currentSlide.titleLine2}</h1>
                        </div>
                        <div className="flex items-center gap-2 pb-2">
                            {SLIDES.map((slide, index) => (
                                <button key={slide.alt} type="button" onClick={() => setActiveIndex(index)} aria-label={`Slide ${index + 1}`} className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${index === activeIndex ? "w-6 bg-white" : "w-2 bg-white/45 hover:bg-white/75"}`} />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="col-span-6 w-full min-h-screen bg-[#f8f8f8] flex items-center justify-center px-4 py-10">
                    <div className="w-full max-w-[520px]">
                        <Tabs selectedKey={activeTab} onSelectionChange={(key) => setActiveTab(String(key))} className="w-full">
                            <div className="relative rounded-full bg-neutral-100 p-1 select-none">
                                <span aria-hidden="true" className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-[#111111] transition-transform duration-400 ease-in-out ${activeTab === "signup" ? "translate-x-full" : "translate-x-0"}`} />
                                <Tabs.ListContainer className="w-full relative z-10">
                                    <Tabs.List aria-label="Options" className="grid grid-cols-2 w-full bg-transparent p-0">
                                        <Tabs.Tab id="login" className={`py-2 text-sm font-medium rounded-full transition-colors duration-1000 ease-in-out cursor-pointer ${activeTab === "login" ? "!text-white" : "text-neutral-500"}`}>Login</Tabs.Tab>
                                        <Tabs.Tab id="signup" className={`py-2 text-sm font-medium rounded-full transition-colors duration-1000 ease-in-out cursor-pointer ${activeTab === "signup" ? "!text-white" : "text-neutral-500"}`}>Signup</Tabs.Tab>
                                    </Tabs.List>
                                </Tabs.ListContainer>
                            </div>
                            <div className="relative pt-6">
                                <div className={`transition-all duration-500 ease-in-out ${activeTab === "login" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none h-0 overflow-hidden"}`}><Login /></div>
                                <div className={`transition-all duration-500 ease-in-out ${activeTab === "signup" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none h-0 overflow-hidden"}`}><Signup /></div>
                            </div>
                        </Tabs>
                    </div>
                </div>


            </div>
        </div>
    );
}

export default Register;
