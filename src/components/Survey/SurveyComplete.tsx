'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useSurveyStore } from '@/store/surveyStore';
import { BarChart3, Gamepad2, Share2 } from 'lucide-react';

export default function SurveyComplete() {
    const { response, resetSurvey } = useSurveyStore();

    return (
        <div style={{
            minHeight: 'calc(100vh - 64px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '40px 24px',
            background: 'var(--gradient-survey)',
        }}>
            <div style={{ maxWidth: 600, width: '100%', textAlign: 'center' }}>
                {/* Celebration animation */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.3, 1] }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    style={{ fontSize: '6rem', marginBottom: 20 }}
                >
                    🌟
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 900, marginBottom: 12 }}
                >
                    Thank You, <span className="text-gradient-purple">Change Maker!</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: 32, fontWeight: 600 }}
                >
                    Your voice has been recorded. Along with thousands of other young people, your responses will
                    be compiled into a <strong style={{ color: 'white' }}>National Youth Nutrition Dialogue Report</strong> to
                    guide policy decisions on food, school meals, and access to healthy nutrition.
                </motion.p>

                {/* Impact card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="card"
                    style={{ marginBottom: 24, textAlign: 'left' }}
                >
                    <h3 style={{ fontWeight: 800, marginBottom: 16, color: '#c4b5fd' }}>📊 What happens next?</h3>
                    {[
                        { step: '1', text: 'Your responses are aggregated anonymously with other youth' },
                        { step: '2', text: 'Nutrition researchers analyse the patterns and themes' },
                        { step: '3', text: 'A policy brief is shared with government nutrition offices' },
                        { step: '4', text: 'Youth advocates present findings at national dialogues' },
                    ].map(({ step, text }) => (
                        <div key={step} style={{ display: 'flex', gap: 14, marginBottom: 12, alignItems: 'flex-start' }}>
                            <div style={{
                                width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                                background: 'rgba(139,92,246,0.3)', border: '1.5px solid rgba(139,92,246,0.5)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontWeight: 900, fontSize: '0.8rem', color: '#c4b5fd',
                            }}>
                                {step}
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.9rem', lineHeight: 1.5 }}>{text}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Summary of their priorities */}
                {response.priorities && (response.priorities as string[]).length > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="card"
                        style={{ marginBottom: 24, textAlign: 'left' }}
                    >
                        <h4 style={{ fontWeight: 800, marginBottom: 10, fontSize: '0.9rem', color: '#4ade80' }}>
                            Your top priorities:
                        </h4>
                        {(response.priorities as string[]).map((p, i) => (
                            <div key={p} style={{ display: 'flex', gap: 10, marginBottom: 6, alignItems: 'center' }}>
                                <span style={{ fontWeight: 900, color: '#4ade80', minWidth: 20 }}>#{i + 1}</span>
                                <span style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.88rem' }}>{p}</span>
                            </div>
                        ))}
                    </motion.div>
                )}

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                    style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}
                >
                    <Link href="/results" className="btn btn-primary btn-lg" id="see-results-btn">
                        <BarChart3 size={20} /> See Youth Insights
                    </Link>
                    <Link href="/game" className="btn btn-outline" id="play-game-cta">
                        <Gamepad2 size={18} /> Play the Game
                    </Link>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4 }}
                    style={{ marginTop: 20, color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}
                >
                    Know someone who should take this survey? Share the link! 🔗
                </motion.p>
            </div>
        </div>
    );
}
