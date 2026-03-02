'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { Trophy, ClipboardList, RotateCw, Star } from 'lucide-react';

export default function GameComplete() {
    const { score, xp, level, badges, resetGame, sorterScore, quizScore, plateScore } = useGameStore();

    const getGrade = () => {
        if (score >= 1200) return { label: 'Nutrition Master! 🏆', color: '#facc15' };
        if (score >= 800) return { label: 'Health Hero! 🦸', color: '#22c55e' };
        if (score >= 500) return { label: 'Food Explorer! 🌱', color: '#60a5fa' };
        return { label: 'Nutrition Learner! 📚', color: '#a78bfa' };
    };
    const grade = getGrade();

    return (
        <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto', padding: '20px 0' }}>
            {/* Celebration */}
            <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                style={{ fontSize: '6rem', marginBottom: 16 }}
            >
                🎊
            </motion.div>

            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, marginBottom: 8 }}
            >
                Quest Complete!
            </motion.h2>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{ marginBottom: 32 }}
            >
                <span style={{ fontSize: '1.3rem', fontWeight: 800, color: grade.color }}>
                    {grade.label}
                </span>
            </motion.div>

            {/* Score breakdown */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="card"
                style={{ marginBottom: 24, textAlign: 'left' }}
            >
                <h3 style={{ fontWeight: 800, marginBottom: 16, textAlign: 'center' }}>📊 Score Breakdown</h3>
                {[
                    { label: '🗂️ Food Sorter', score: sorterScore, max: 500 },
                    { label: '🧠 Nutrition Quiz', score: quizScore, max: 1000 },
                    { label: '🍽️ Plate Builder', score: plateScore, max: 400 },
                ].map(({ label, score: s, max }) => (
                    <div key={label} style={{ marginBottom: 14 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                            <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{label}</span>
                            <span style={{ fontWeight: 900, color: 'var(--green-400)', fontSize: '0.9rem' }}>{s} / {max}</span>
                        </div>
                        <div className="progress-bar">
                            <motion.div
                                className="progress-fill"
                                initial={{ width: 0 }}
                                animate={{ width: `${(s / max) * 100}%` }}
                                transition={{ delay: 0.8, duration: 0.6 }}
                                style={{ width: `${(s / max) * 100}%` }}
                            />
                        </div>
                    </div>
                ))}
                <div className="divider" />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>🏆 Total Score</span>
                    <span style={{ fontWeight: 900, fontSize: '1.6rem', color: '#facc15' }}>{score.toLocaleString()}</span>
                </div>
            </motion.div>

            {/* Stats row */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                style={{ display: 'flex', gap: 16, marginBottom: 32, flexWrap: 'wrap', justifyContent: 'center' }}
            >
                <div className="card" style={{ flex: 1, minWidth: 120, textAlign: 'center', padding: '16px 12px' }}>
                    <Star size={20} color="#facc15" fill="#facc15" style={{ margin: '0 auto 6px' }} />
                    <div style={{ fontWeight: 900, fontSize: '1.4rem', color: 'white' }}>Lv {level}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 700 }}>Level Reached</div>
                </div>
                <div className="card" style={{ flex: 1, minWidth: 120, textAlign: 'center', padding: '16px 12px' }}>
                    <div style={{ fontSize: '1.3rem', marginBottom: 4 }}>⚡</div>
                    <div style={{ fontWeight: 900, fontSize: '1.4rem', color: '#22c55e' }}>{xp}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 700 }}>XP Earned</div>
                </div>
                <div className="card" style={{ flex: 1, minWidth: 120, textAlign: 'center', padding: '16px 12px' }}>
                    <div style={{ fontSize: '1.3rem', marginBottom: 4 }}>🏅</div>
                    <div style={{ fontWeight: 900, fontSize: '1.4rem', color: '#a78bfa' }}>{badges.length}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 700 }}>Badges Earned</div>
                </div>
            </motion.div>

            {/* Badges */}
            {badges.length > 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1 }}
                    style={{ marginBottom: 32 }}
                >
                    <h4 style={{ fontWeight: 800, marginBottom: 12 }}>🏆 Your Badges</h4>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
                        {badges.map((b, i) => (
                            <motion.div
                                key={b.id}
                                initial={{ scale: 0, rotate: -30 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ delay: 1.2 + i * 0.15, type: 'spring' }}
                                className="card"
                                style={{ padding: '16px 20px', textAlign: 'center', minWidth: 120 }}
                            >
                                <div style={{ fontSize: '2rem', marginBottom: 6 }}>{b.emoji}</div>
                                <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#facc15' }}>{b.name}</div>
                                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{b.description}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* CTAs */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3 }}
                style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}
            >
                <Link href="/survey" className="btn btn-secondary btn-lg" id="complete-survey-cta">
                    <ClipboardList size={20} />
                    Share Your Views — Take the Survey!
                </Link>
                <button onClick={resetGame} className="btn btn-outline">
                    <RotateCw size={18} />
                    Play Again
                </button>
            </motion.div>
        </div>
    );
}
