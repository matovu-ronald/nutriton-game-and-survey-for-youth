'use client';
import { useGameStore } from '@/store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Trophy, Star, Zap } from 'lucide-react';
import GameSorter from './GameSorter';
import GameQuiz from './GameQuiz';
import GamePlate from './GamePlate';
import GameComplete from './GameComplete';

export default function GameEngine() {
    const { stage, score, xp, level, badges, startGame, resetGame } = useGameStore();

    const stageProgress = { idle: 0, sorter: 25, quiz: 60, plateBuilder: 85, complete: 100 };
    const progress = stageProgress[stage] ?? 0;

    if (stage === 'idle') {
        return (
            <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
                <div style={{ maxWidth: 680, width: '100%', textAlign: 'center' }}>
                    {/* Game intro card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="card"
                        style={{ padding: '60px 40px', position: 'relative', overflow: 'hidden' }}
                    >
                        <div className="glow-orb" style={{ width: 300, height: 300, background: '#22c55e', top: -150, right: -100, opacity: 0.3 }} />
                        <div className="glow-orb" style={{ width: 200, height: 200, background: '#8b5cf6', bottom: -100, left: -50, opacity: 0.2 }} />

                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <motion.div
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                style={{ fontSize: '5rem', marginBottom: 24, display: 'block' }}
                            >
                                🎮
                            </motion.div>

                            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, marginBottom: 16 }}>
                                Welcome to <span className="text-gradient-green">Nutrition Quest!</span>
                            </h1>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: 32, fontWeight: 600 }}>
                                Embark on a 3-stage nutrition adventure! Sort foods into groups, ace the quiz,
                                and build the perfect plate to earn points and unlock badges.
                            </p>

                            {/* Stages preview */}
                            <div style={{ display: 'flex', gap: 12, marginBottom: 40, flexWrap: 'wrap', justifyContent: 'center' }}>
                                {[
                                    { emoji: '🗂️', title: 'Stage 1', desc: 'Food Sorter', color: '#22c55e' },
                                    { emoji: '🧠', title: 'Stage 2', desc: 'Nutrition Quiz', color: '#8b5cf6' },
                                    { emoji: '🍽️', title: 'Stage 3', desc: 'Plate Builder', color: '#f97316' },
                                ].map(s => (
                                    <div key={s.title} style={{
                                        flex: 1, minWidth: 120,
                                        background: `${s.color}15`,
                                        border: `1.5px solid ${s.color}33`,
                                        borderRadius: 'var(--radius-md)',
                                        padding: '16px 12px',
                                        textAlign: 'center',
                                    }}>
                                        <div style={{ fontSize: '1.8rem', marginBottom: 6 }}>{s.emoji}</div>
                                        <div style={{ fontWeight: 800, fontSize: '0.75rem', color: s.color, marginBottom: 2 }}>{s.title}</div>
                                        <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'white' }}>{s.desc}</div>
                                    </div>
                                ))}
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={startGame}
                                className="btn btn-primary btn-lg"
                                id="start-game-btn"
                                style={{ fontSize: '1.2rem' }}
                            >
                                <Gamepad2 size={24} />
                                Start Playing!
                            </motion.button>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: 12, fontWeight: 600 }}>
                                🕐 Takes about 5–8 minutes
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '80vh', padding: '24px' }}>
            <div className="container">
                {/* HUD */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32,
                        flexWrap: 'wrap', justifyContent: 'space-between',
                    }}
                >
                    {/* XP bar */}
                    <div className="xp-bar">
                        <Star size={16} color="#facc15" fill="#facc15" />
                        <span style={{ fontWeight: 800, color: '#facc15' }}>Lv {level}</span>
                        <div style={{ width: 120 }}>
                            <div className="progress-bar" style={{ height: 6 }}>
                                <div className="progress-fill" style={{ width: `${(xp % 300) / 3}%` }} />
                            </div>
                        </div>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 700 }}>{xp} XP</span>
                    </div>

                    {/* Score */}
                    <div className="xp-bar">
                        <Zap size={16} color="#22c55e" />
                        <span style={{ fontWeight: 800, color: 'white' }}>Score:</span>
                        <span style={{ fontWeight: 900, fontSize: '1.1rem', color: '#22c55e' }}>{score.toLocaleString()}</span>
                    </div>

                    {/* Badges */}
                    {badges.length > 0 && (
                        <div style={{ display: 'flex', gap: 8 }}>
                            {badges.slice(-3).map(b => (
                                <div
                                    key={b.id}
                                    title={`${b.name}: ${b.description}`}
                                    style={{
                                        width: 36, height: 36, borderRadius: '50%',
                                        background: 'rgba(234,179,8,0.2)',
                                        border: '1.5px solid rgba(234,179,8,0.4)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '1.2rem', cursor: 'default',
                                    }}
                                >
                                    {b.emoji}
                                </div>
                            ))}
                        </div>
                    )}
                </motion.div>

                {/* Overall progress */}
                <div style={{ marginBottom: 32 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                        {['Food Sorter', 'Nutrition Quiz', 'Plate Builder', 'Complete'].map((s, i) => (
                            <span key={s} style={{
                                fontSize: '0.78rem', fontWeight: 700,
                                color: progress >= (i + 1) * 25 ? 'var(--green-400)' : 'var(--text-secondary)',
                            }}>{s}</span>
                        ))}
                    </div>
                    <div className="progress-bar" style={{ height: 6 }}>
                        <div className="progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                </div>

                {/* Stage content */}
                <AnimatePresence mode="wait">
                    {stage === 'sorter' && (
                        <motion.div key="sorter" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                            <GameSorter />
                        </motion.div>
                    )}
                    {stage === 'quiz' && (
                        <motion.div key="quiz" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                            <GameQuiz />
                        </motion.div>
                    )}
                    {stage === 'plateBuilder' && (
                        <motion.div key="plate" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                            <GamePlate />
                        </motion.div>
                    )}
                    {stage === 'complete' && (
                        <motion.div key="complete" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                            <GameComplete />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
