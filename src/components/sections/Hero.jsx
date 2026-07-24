import { motion } from "framer-motion";
import { SunSnow, ArrowRight, ChevronDown, ShieldCheck, Calendar } from "lucide-react";

const stats = [
    { icon: SunSnow, value: "150+", label: "Proyectos" },
    { icon: ShieldCheck, value: "98%", label: "Satisfacción" },
    { icon: Calendar, value: "12+", label: "Años de experiencia" },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

const statItemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { delay: 0.5 + i * 0.12, duration: 0.5, ease: "easeOut" },
    }),
};

export function Hero() {
    return (
        <section
            id="inicio"
            role="banner"
            aria-label="Sección principal"
            className="relative min-h-screen flex items-center overflow-hidden"
        >
            {/* Background Layers */}
            <div className="absolute inset-0 bg-slate-950" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(251,191,36,0.18),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(59,130,246,0.12),transparent_45%)]" />

            {/* Subtle grid pattern */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Decorative solar panel illustration — ponytail: two-tier repeating-gradient grid replaces 180 DOM nodes; no per-panel gap variance, invisible at 6% opacity */}
            <div
                className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-3/4 opacity-[0.06] pointer-events-none hidden lg:block"
                style={{
                    backgroundImage: `
                        repeating-linear-gradient(0deg, rgba(255,255,255,0.4) 0px, rgba(255,255,255,0.4) 1px, transparent 1px, transparent 28px),
                        repeating-linear-gradient(90deg, rgba(255,255,255,0.4) 0px, rgba(255,255,255,0.4) 1px, transparent 1px, transparent 28px),
                        repeating-linear-gradient(0deg, rgba(255,255,255,0.25) 0px, rgba(255,255,255,0.25) 2px, transparent 2px, transparent 90px),
                        repeating-linear-gradient(90deg, rgba(255,255,255,0.25) 0px, rgba(255,255,255,0.25) 2px, transparent 2px, transparent 90px)
                    `,
                }}
            />

            {/* Content */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative mx-auto max-w-7xl px-4 sm:px-6 w-full pt-28 pb-20 md:pt-36 md:pb-28"
            >
                <div className="max-w-3xl">
                    {/* Badge — gradient border sutil */}
                    <motion.div variants={itemVariants} className="mb-6">
                        <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-amber-300 bg-gradient-to-r from-amber-400/10 via-amber-400/5 to-amber-400/10">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                            Líderes en energía solar
                        </span>
                    </motion.div>

                    {/* Title — glow behind */}
                    <div className="relative">
                        <div className="absolute -inset-x-8 -inset-y-4 bg-amber-400/5 blur-3xl rounded-full pointer-events-none" />
                        <motion.h1
                            variants={itemVariants}
                            className="relative text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight text-white"
                        >
                            Energía solar para{" "}
                            <span className="text-amber-400 relative">
                                hogares
                                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-amber-400/30 rounded-full" />
                            </span>{" "}
                            y grandes proyectos
                        </motion.h1>
                    </div>

                    {/* Subtitle */}
                    <motion.p
                        variants={itemVariants}
                        className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed"
                    >
                        Desde un panel hasta una granja solar completa. Cotiza, renta o
                        instala con Fersol.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-8 flex flex-wrap gap-4"
                    >
                        <a
                            href="#cotizador"
                            className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-7 py-3.5 text-base font-bold text-slate-950 transition-all duration-200 hover:bg-amber-300 hover:shadow-xl hover:shadow-amber-400/25 active:scale-[0.98]"
                        >
                            Cotizar ahora
                            <ArrowRight className="h-5 w-5" />
                        </a>
                        <a
                            href="#servicios"
                            className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:bg-white/10 hover:border-white/30 active:scale-[0.98]"
                        >
                            Ver servicios
                        </a>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-12 sm:mt-16 flex flex-wrap gap-x-8 gap-y-4"
                    >
                        {stats.map((s, i) => {
                            const Icon = s.icon;
                            return (
                                <motion.div
                                    key={s.label}
                                    custom={i}
                                    variants={statItemVariants}
                                    initial="hidden"
                                    animate="visible"
                                    className="flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:[&>div:first-child]:shadow-amber-400/30 hover:[&>div:first-child]:shadow-lg cursor-default"
                                >
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 border border-amber-400/20 text-amber-300 transition-all duration-300 hover:shadow-lg hover:shadow-amber-400/30">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="text-lg font-extrabold text-white">
                                            {s.value}
                                        </div>
                                        <div className="text-xs text-slate-400">
                                            {s.label}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Scroll
                </span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ChevronDown className="h-4 w-4 text-slate-500" />
                </motion.div>
            </motion.div>
        </section>
    );
}
