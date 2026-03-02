'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { FOODS, FOOD_GROUPS, FoodGroup } from '@/data/foods';
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react';

// Pick 12 random foods for the sorter
const SORTER_FOODS = [...FOODS].sort(() => Math.random() - 0.5).slice(0, 12);

export default function GameSorter() {
    const { sorterAnswers, setSorterAnswer, submitSorter } = useGameStore();
    const [dragFood, setDragFood] = useState<string | null>(null);
    const [feedback, setFeedback] = useState<{ food: string; correct: boolean } | null>(null);

    const handleDrop = (group: FoodGroup) => {
        if (!dragFood) return;
        const food = FOODS.find(f => f.id === dragFood);
        if (!food) return;
        setSorterAnswer(dragFood, group);
        const isCorrect = food.group === group;
        setFeedback({ food: food.name, correct: isCorrect });
        setTimeout(() => setFeedback(null), 1800);
        setDragFood(null);
    };

    const answered = Object.keys(sorterAnswers).length;
    const canSubmit = answered >= SORTER_FOODS.length;

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 900, marginBottom: 8 }}>
                    🗂️ Stage 1: Food Sorter
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                    Drag each food emoji into the correct food group box below!
                </p>
                <div style={{ marginTop: 12 }}>
                    <span className="badge badge-green">{answered}/{SORTER_FOODS.length} sorted</span>
                </div>
            </div>

            {/* Feedback toast */}
            <AnimatePresence>
                {feedback && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20 }}
                        style={{
                            position: 'fixed', top: 90, right: 20, zIndex: 999,
                            padding: '14px 24px',
                            background: feedback.correct ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)',
                            border: `1.5px solid ${feedback.correct ? '#22c55e' : '#ef4444'}`,
                            borderRadius: 'var(--radius-md)',
                            display: 'flex', alignItems: 'center', gap: 10,
                            fontWeight: 700, backdropFilter: 'blur(10px)',
                        }}
                    >
                        {feedback.correct
                            ? <><CheckCircle size={20} color="#22c55e" /> {feedback.food} — Correct! +10 XP</>
                            : <><XCircle size={20} color="#ef4444" /> {feedback.food} — Try a different group!</>
                        }
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Food items to sort */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 32, justifyContent: 'center' }}>
                {SORTER_FOODS.filter(f => !sorterAnswers[f.id]).map(food => (
                    <motion.div
                        key={food.id}
                        draggable
                        onDragStart={() => setDragFood(food.id)}
                        onDragEnd={() => setDragFood(null)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="food-card"
                        style={{ width: 80 }}
                    >
                        <div style={{ fontSize: '2rem' }}>{food.emoji}</div>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-secondary)', textAlign: 'center' }}>{food.name}</div>
                    </motion.div>
                ))}
                {SORTER_FOODS.filter(f => !sorterAnswers[f.id]).length === 0 && (
                    <div style={{ color: 'var(--green-400)', fontWeight: 800, padding: '20px', fontSize: '1.1rem' }}>
                        🎉 All foods sorted! Now submit to see your score.
                    </div>
                )}
            </div>

            {/* Drop zones */}
            <div className="grid-3" style={{ marginBottom: 24 }}>
                {(Object.keys(FOOD_GROUPS) as FoodGroup[]).map(group => {
                    const info = FOOD_GROUPS[group];
                    const placed = SORTER_FOODS.filter(f => sorterAnswers[f.id] === group);
                    return (
                        <div
                            key={group}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => handleDrop(group)}
                            className="drop-zone"
                            style={{
                                background: `${info.bg}`,
                                border: `2px dashed ${info.color}44`,
                                borderRadius: 'var(--radius-lg)',
                                minHeight: 120,
                                padding: 12,
                            }}
                        >
                            <div style={{
                                width: '100%', marginBottom: 8,
                                fontWeight: 800, fontSize: '0.85rem', color: info.color,
                                display: 'flex', alignItems: 'center', gap: 6,
                            }}>
                                {info.emoji} {info.label}
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                {placed.map(f => {
                                    const isCorrect = f.group === group;
                                    return (
                                        <motion.div
                                            key={f.id}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            style={{
                                                padding: '6px 10px',
                                                borderRadius: 'var(--radius-sm)',
                                                background: isCorrect ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.15)',
                                                border: `1px solid ${isCorrect ? '#22c55e' : '#ef4444'}`,
                                                fontSize: '1.2rem',
                                                display: 'flex', alignItems: 'center', gap: 4,
                                                cursor: 'pointer',
                                            }}
                                            onClick={() => {
                                                // Remove from sorter answers (allow re-sorting)
                                                const newAnswers = { ...sorterAnswers };
                                                delete newAnswers[f.id];
                                                useGameStore.setState({ sorterAnswers: newAnswers });
                                            }}
                                            title={`Click to remove ${f.name}`}
                                        >
                                            {f.emoji}
                                            <span style={{ fontSize: '0.65rem', fontWeight: 800, color: 'white' }}>{f.name}</span>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Submit */}
            <div style={{ textAlign: 'center' }}>
                <motion.button
                    onClick={submitSorter}
                    disabled={!canSubmit}
                    whileHover={{ scale: canSubmit ? 1.05 : 1 }}
                    className="btn btn-primary btn-lg"
                    id="submit-sorter-btn"
                >
                    Submit & Continue to Quiz <ArrowRight size={20} />
                </motion.button>
                {!canSubmit && (
                    <p style={{ color: 'var(--text-secondary)', marginTop: 10, fontSize: '0.85rem', fontWeight: 600 }}>
                        Sort all {SORTER_FOODS.length} foods first!
                    </p>
                )}
            </div>
        </div>
    );
}
