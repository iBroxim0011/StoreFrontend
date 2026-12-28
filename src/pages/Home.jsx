import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Button } from "@heroui/react";
import { useAuth } from "../auth/useAuth";
import Navbar from "./Navbar";
import { Search, ShoppingBag, Home as HomeIcon, User } from "lucide-react";

const DOCK_ITEMS = [
    { id: "shop", label: "Shop", icon: HomeIcon },
    { id: "cart", label: "Bag", icon: ShoppingBag },
    { id: "profile", label: "Profile", icon: User },
];

function Home() {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const [activeDock, setActiveDock] = useState("shop");

    return (
        <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
            <Navbar />

            <main className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-6 pb-1">
                <Outlet />
            </main>

            <nav
                aria-label="Bottom Navigation"
                className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
            >
                <div className="flex items-center gap-1 p-1.5 rounded-full bg-white/85 backdrop-blur-xl border border-black/[0.06] shadow-[0_12px_40px_rgba(0,0,0,0.12)]">
                    {DOCK_ITEMS.map(({ id, label, icon: Icon }) => {
                        const isActive = activeDock === id;
                        return (
                            <button
                                key={id}
                                type="button"
                                onClick={() => {
                                    setActiveDock(id);
                                    if (id === "shop") navigate("/");
                                    if (id === "profile" && !user) navigate("/register");
                                }}
                                className={`flex items-center gap-2 rounded-full transition-all duration-300 ease-out ${isActive
                                        ? "bg-[#0A0A0A] text-white px-5 py-2.5 shadow-md"
                                        : "text-neutral-500 hover:text-black hover:bg-neutral-100/80 p-2.5"
                                    }`}
                                aria-label={label}
                            >
                                <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2 : 1.75} />
                                {isActive && (
                                    <span className="text-sm font-medium leading-none">
                                        {label}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
}

export default Home;
