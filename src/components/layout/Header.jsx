import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SunSnow, Menu, X, ChevronRight, User, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { LoginModal } from "@/components/sections/LoginModal";

const navLinks = [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Cotizador", href: "#cotizador" },
    { label: "Granjas", href: "#granjas" },
    { label: "Paneles Caseros", href: "#paneles-caseros" },
    { label: "Catálogo", href: "#catalogo" },
    { label: "Contacto", href: "#contacto" },
];

const mobileMenuVariants = {
    closed: {
        opacity: 0,
        height: 0,
        transition: { duration: 0.3, ease: "easeInOut" },
    },
    open: {
        opacity: 1,
        height: "auto",
        transition: { duration: 0.3, ease: "easeInOut" },
    },
};

const mobileItemVariants = {
    closed: { opacity: 0, x: -16 },
    open: (i) => ({
        opacity: 1,
        x: 0,
        transition: { delay: 0.05 * i, duration: 0.25 },
    }),
};

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const { user, logout } = useAuth()
    const [modalOpen, setModalOpen] = useState(false)
    const [userMenuOpen, setUserMenuOpen] = useState(false)
    const userMenuRef = useRef(null)

    useEffect(() => {
        const handleClick = (e) => {
            if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false)
        }
        document.addEventListener("mousedown", handleClick)
        return () => document.removeEventListener("mousedown", handleClick)
    }, [])

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMenuOpen(false);
        const id = href.replace("#", "");
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <header
            id="header"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? "bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/20"
                    : "bg-transparent"
            }`}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <a
                        href="#inicio"
                        onClick={(e) => handleNavClick(e, "#inicio")}
                        className="flex items-center gap-3 group"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-amber-400/30">
                            <SunSnow className="h-5 w-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-black tracking-tight text-white">
                                Fersol
                            </span>
                            <span className="-mt-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-400/80">
                                Solar
                            </span>
                        </div>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className="px-3 py-2 text-sm font-medium text-slate-300 rounded-lg transition-all duration-200 hover:text-white hover:bg-white/5"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Desktop CTA + Auth */}
                    <div className="hidden md:flex items-center gap-3">
                        {user ? (
                            <div className="relative" ref={userMenuRef}>
                                <button
                                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-white/10 active:scale-[0.98]"
                                >
                                    <User className="h-4 w-4" />
                                    <span className="max-w-[120px] truncate">{user.first_name || user.email}</span>
                                </button>
                                {userMenuOpen && (
                                    <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-white/10 bg-slate-900 p-1 shadow-xl">
                                        <button
                                            onClick={() => { logout(); setUserMenuOpen(false) }}
                                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                                        >
                                            <LogOut className="h-4 w-4" />
                                            Cerrar Sesión
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button
                                onClick={() => setModalOpen(true)}
                                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all hover:bg-white/5 hover:text-white active:scale-[0.98]"
                            >
                                <User className="h-4 w-4" />
                                Ingresar
                            </button>
                        )}
                        <a
                            href="#cotizador"
                            onClick={(e) => handleNavClick(e, "#cotizador")}
                            className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition-all duration-200 hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-400/25 active:scale-[0.98]"
                        >
                            Cotizar ahora
                            <ChevronRight className="h-4 w-4" />
                        </a>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="md:hidden flex items-center justify-center h-10 w-10 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                    >
                        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        variants={mobileMenuVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="overflow-hidden md:hidden border-b border-white/10 bg-slate-950/95 backdrop-blur-xl"
                    >
                        <nav className="mx-auto max-w-7xl px-4 sm:px-6 py-4 space-y-1">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.href}
                                    href={link.href}
                                    custom={i}
                                    variants={mobileItemVariants}
                                    initial="closed"
                                    animate="open"
                                    exit="closed"
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:text-white hover:bg-white/5"
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                            {user ? (
                                <motion.div
                                    custom={navLinks.length}
                                    variants={mobileItemVariants}
                                    initial="closed"
                                    animate="open"
                                    exit="closed"
                                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white"
                                >
                                    <User className="h-4 w-4" />
                                    <span className="truncate">{user.first_name || user.email}</span>
                                </motion.div>
                            ) : (
                                <motion.button
                                    custom={navLinks.length}
                                    variants={mobileItemVariants}
                                    initial="closed"
                                    animate="open"
                                    exit="closed"
                                    onClick={() => { setMenuOpen(false); setModalOpen(true) }}
                                    className="flex w-full items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                                >
                                    <User className="h-4 w-4" />
                                    Ingresar
                                </motion.button>
                            )}
                            <motion.a
                                href="#cotizador"
                                custom={navLinks.length + 1}
                                variants={mobileItemVariants}
                                initial="closed"
                                animate="open"
                                exit="closed"
                                onClick={(e) => handleNavClick(e, "#cotizador")}
                                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 transition-all hover:bg-amber-300"
                            >
                                Cotizar ahora
                                <ChevronRight className="h-4 w-4" />
                            </motion.a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>

            <LoginModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
        </header>
    );
}
