
"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import Services from '@/components/Services';
import Reviews from '@/components/Reviews';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import AnimatedBackground from '@/components/AnimatedBackground';

export default function Home() {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <main className="relative bg-[#0a0a0a] min-h-screen selection:bg-[#C5FF55] selection:text-black">
            <AnimatedBackground />
            <Navbar scrolled={scrollY > 100} />

            <div className="relative z-10">
                <Hero />
                <TrustBar />
                <Services />
                <Reviews />
                <Projects />
                <Contact />
                <Footer />
            </div>
        </main>
    );
}
