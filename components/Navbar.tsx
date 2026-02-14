"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import clsx from "clsx";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-6 px-12 border-b",
                scrolled
                    ? "bg-pagani-black/80 backdrop-blur-md border-pagani-gold/20"
                    : "bg-transparent border-transparent"
            )}
        >
            <div className="max-w-[1920px] mx-auto flex items-center justify-between">
                <Link href="/" className="group">
                    <h1 className="font-orbitron text-2xl tracking-widest uppercase font-bold text-white group-hover:text-pagani-gold transition-colors">
                        Pagani
                    </h1>
                </Link>

                <button className="relative px-6 py-2 overflow-hidden group border border-pagani-gold/30 hover:border-pagani-gold transition-colors duration-300">
                    <span className="absolute inset-0 w-full h-full bg-pagani-gold/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    <span className="relative font-rajdhani text-lg uppercase tracking-widest text-white group-hover:text-bright-gold transition-colors">
                        Inquire
                    </span>
                </button>
            </div>
        </nav>
    );
}
