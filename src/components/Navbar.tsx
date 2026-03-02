'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, ClipboardList, BarChart3, Home, Menu, X, Leaf } from 'lucide-react';
import clsx from 'clsx';

const navLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/game', label: 'Play', icon: Gamepad2 },
    { href: '/survey', label: 'Survey', icon: ClipboardList },
    { href: '/results', label: 'Results', icon: BarChart3 },
];

export default function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav style={{
            position: 'sticky', top: 0, zIndex: 100,
            background: 'rgba(13,17,23,0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', height: 64 }}>
                {/* Logo */}
                <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                        width: 36, height: 36, borderRadius: '50%',
                        background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 16px rgba(34,197,94,0.4)',
                    }}>
                        <Leaf size={18} color="white" />
                    </div>
                    <span style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: '1.1rem', color: 'white' }}>
                        Nutri<span style={{ color: '#4ade80' }}>Quest</span>
                    </span>
                </Link>

                {/* Desktop Links */}
                <div style={{ display: 'flex', gap: 4 }} className="nav-links">
                    {navLinks.map(({ href, label, icon: Icon }) => {
                        const active = pathname === href || (href !== '/' && pathname.startsWith(href));
                        return (
                            <Link key={href} href={href} style={{ textDecoration: 'none' }}>
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 7,
                                        padding: '8px 16px', borderRadius: 'var(--radius-full)',
                                        fontWeight: 700, fontSize: '0.9rem',
                                        color: active ? '#4ade80' : 'var(--text-secondary)',
                                        background: active ? 'rgba(34,197,94,0.12)' : 'transparent',
                                        border: active ? '1px solid rgba(34,197,94,0.25)' : '1px solid transparent',
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    <Icon size={16} />
                                    {label}
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>

                {/* CTA button desktop */}
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }} className="nav-links">
                    <Link href="/survey" className="btn btn-primary btn-sm">Take Survey</Link>
                </div>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 8, display: 'none' }}
                    className="nav-mobile"
                    id="mobile-menu-toggle"
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        style={{
                            overflow: 'hidden',
                            background: 'rgba(13,17,23,0.95)',
                            borderBottom: '1px solid rgba(255,255,255,0.06)',
                        }}
                    >
                        <div style={{ padding: '12px 24px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {navLinks.map(({ href, label, icon: Icon }) => {
                                const active = pathname === href || (href !== '/' && pathname.startsWith(href));
                                return (
                                    <Link key={href} href={href} style={{ textDecoration: 'none' }} onClick={() => setMobileOpen(false)}>
                                        <div style={{
                                            display: 'flex', alignItems: 'center', gap: 12,
                                            padding: '12px 16px', borderRadius: 'var(--radius-md)',
                                            fontWeight: 700, fontSize: '0.95rem',
                                            color: active ? '#4ade80' : 'var(--text-secondary)',
                                            background: active ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.03)',
                                        }}>
                                            <Icon size={18} />
                                            {label}
                                        </div>
                                    </Link>
                                );
                            })}
                            <Link href="/survey" className="btn btn-primary" onClick={() => setMobileOpen(false)} style={{ marginTop: 8 }}>
                                Take the National Survey
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
