'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

import { twMerge } from 'tailwind-merge';

const koreanSubLinks = [
    { name: '학원 소개', href: '/korean' },
    { name: '오스틴 교육 가이드', href: '/guide' },
];

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isKoreanDropdownOpen, setIsKoreanDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    });

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsKoreanDropdownOpen(false);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsKoreanDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Programs', href: '/programs' },
        { name: 'Current Classes', href: '/current-classes' },
        { name: 'About Us', href: '/about' },
        { name: 'Investment', href: '/investment' },
    ];

    return (
        <motion.nav
            className={twMerge(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="relative w-8 h-8 md:w-10 md:h-10">
                        {/* Placeholder for the user's logo. User needs to add 'logo.png' to public folder or update src */}
                        <img src="/logo.png" alt="PRISMMath Logo" className="object-contain w-full h-full" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-2xl font-serif text-primary tracking-tight leading-none">
                            <span className="font-bold">PRISM</span>
                            <span className="font-normal">Math</span>
                        </span>
                        <span className="text-[0.6rem] uppercase tracking-[1.23em] text-primary/60 font-sans font-medium pl-0.5">
                            Academy
                        </span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-primary/80 hover:text-accent-text transition-colors font-medium"
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* 한국어 Dropdown Menu */}
                    <div
                        ref={dropdownRef}
                        className="relative"
                        onMouseEnter={() => setIsKoreanDropdownOpen(true)}
                        onMouseLeave={() => setIsKoreanDropdownOpen(false)}
                    >
                        <button
                            type="button"
                            onClick={() => setIsKoreanDropdownOpen((prev) => !prev)}
                            aria-expanded={isKoreanDropdownOpen}
                            aria-haspopup="menu"
                            className="inline-flex items-center gap-1 text-primary/80 hover:text-accent-text transition-colors font-medium py-1 cursor-pointer"
                        >
                            <span>한국어</span>
                            <ChevronDown
                                size={16}
                                className={twMerge(
                                    'transition-transform duration-200',
                                    isKoreanDropdownOpen && 'rotate-180 text-accent-text'
                                )}
                            />
                        </button>

                        <AnimatePresence>
                            {isKoreanDropdownOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 6 }}
                                    transition={{ duration: 0.16 }}
                                    role="menu"
                                    className="absolute right-0 top-full pt-2 w-48 z-50"
                                >
                                    <div className="bg-white rounded-xl shadow-lg border border-slate-200/90 py-2 overflow-hidden">
                                        {koreanSubLinks.map((sub) => (
                                            <Link
                                                key={sub.href}
                                                href={sub.href}
                                                role="menuitem"
                                                onClick={() => setIsKoreanDropdownOpen(false)}
                                                className="block px-4 py-2.5 text-sm font-medium text-primary/85 hover:text-accent-text hover:bg-blue-50/70 transition-colors"
                                            >
                                                {sub.name}
                                            </Link>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <Link
                        href="/contact"
                        className="px-6 py-2.5 bg-accent text-primary font-bold rounded-full shadow-[0_4px_14px_0_rgba(0,229,255,0.39)] hover:shadow-[0_6px_20px_rgba(0,229,255,0.23)] hover:scale-105 transition-all duration-200"
                    >
                        Get Started
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-primary"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle Menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-white border-t border-gray-100 shadow-lg"
                >
                    <div className="px-6 py-4 flex flex-col space-y-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-primary font-medium py-2"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}

                        {/* Mobile 한국어 Submenu */}
                        <div className="py-1">
                            <div className="text-primary font-semibold py-1.5 flex items-center gap-1.5">
                                <span>한국어</span>
                                <ChevronDown size={15} className="text-primary/60" />
                            </div>
                            <div className="ml-2 pl-4 border-l-2 border-blue-100 flex flex-col space-y-1 mt-1">
                                {koreanSubLinks.map((sub) => (
                                    <Link
                                        key={sub.href}
                                        href={sub.href}
                                        className="text-primary/80 hover:text-accent-text text-sm font-medium py-2 transition-colors"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {sub.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <Link
                            href="/contact"
                            className="w-full text-center px-6 py-3 bg-accent text-primary font-bold rounded-full mt-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Get Started
                        </Link>
                    </div>
                </motion.div>
            )}
        </motion.nav>
    );
}
