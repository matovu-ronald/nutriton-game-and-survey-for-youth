'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { CheckCircle, XCircle, ArrowRight, Lightbulb } from 'lucide-react';
import { useState } from 'react';

export default function GameQuiz() {
    const { quizQuestions, currentQuestion, answeredQuestions, answerQuestion, nextQuestion } = useGameStore();
    const [showExplanation, setShowExplanation] = useState(false);

    if (!quizQuestions.length) return null;
    const q = quizQuestions[currentQuestion];
    const answered = answeredQuestions[q.id];
    const isAnswered = answered !== undefined;
    const isCorrect = isAnswered && answered === q.correct;

    const handleAnswer = (idx: number) => {
        if (isAnswered) return;
        answerQuestion(q.id, idx);
        setShowExplanation(true);
    };

    const handleNext = () => {
        setShowExplanation(false);
        nextQuestion();
    };

    const progress = ((currentQuestion + (isAnswered ? 1 : 0)) / quizQuestions.length) * 100;

    return (
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 900, marginBottom: 8 }}>
                    🧠 Stage 2: Nutrition Quiz
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                    Question {currentQuestion + 1} of {quizQuestions.length}
                </p>
                <div style={{ marginTop: 12 }}>
                    <div className="progress-bar" style={{ height: 8 }}>
                        <motion.div
                            className="progress-fill"
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.4 }}
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </div>

            {/* Question card */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={q.id}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.35 }}
                >
                    <div className="card" style={{ marginBottom: 20 }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 24 }}>
                            <div style={{
                                fontSize: '2.5rem',
                                width: 60, height: 60, flexShrink: 0,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                background: 'rgba(139,92,246,0.15)',
                                border: '1.5px solid rgba(139,92,246,0.3)',
                                borderRadius: 'var(--radius-md)',
                            }}>
                                {q.emoji}
                            </div>
                            <div>
                                <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                                    <span className="badge badge-purple">Q{currentQuestion + 1}</span>
                                    <span className="badge badge-yellow">⭐ {q.points} pts</span>
                                </div>
                                <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', fontWeight: 800, lineHeight: 1.4 }}>
                                    {q.question}
                                </h3>
                            </div>
                        </div>

                        {/* Options */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {q.options.map((opt, idx) => {
                                let borderColor = 'rgba(255,255,255,0.08)';
                                let bg = 'rgba(255,255,255,0.04)';
                                let icon = null;
                                if (isAnswered) {
                                    if (idx === q.correct) {
                                        borderColor = '#22c55e';
                                        bg = 'rgba(34,197,94,0.12)';
                                        icon = <CheckCircle size={18} color="#22c55e" />;
                                    } else if (idx === answered && !isCorrect) {
                                        borderColor = '#ef4444';
                                        bg = 'rgba(239,68,68,0.12)';
                                        icon = <XCircle size={18} color="#ef4444" />;
                                    }
                                }
                                return (
                                    <motion.button
                                        key={idx}
                                        whileHover={!isAnswered ? { scale: 1.01, x: 4 } : {}}
                                        whileTap={!isAnswered ? { scale: 0.98 } : {}}
                                        onClick={() => handleAnswer(idx)}
                                        disabled={isAnswered}
                                        id={`quiz-option-${idx}`}
                                        style={{
                                            padding: '14px 20px',
                                            background: bg,
                                            border: `1.5px solid ${borderColor}`,
                                            borderRadius: 'var(--radius-md)',
                                            color: 'var(--text-primary)',
                                            fontFamily: 'Nunito, sans-serif',
                                            fontWeight: 700,
                                            fontSize: '0.95rem',
                                            cursor: isAnswered ? 'default' : 'pointer',
                                            textAlign: 'left',
                                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                            transition: 'all 0.2s ease',
                                        }}
                                    >
                                        <span>
                                            <span style={{ marginRight: 10, color: 'var(--text-secondary)', fontWeight: 900 }}>
                                                {String.fromCharCode(65 + idx)}.
                                            </span>
                                            {opt}
                                        </span>
                                        {icon}
                                    </motion.button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Explanation */}
                    <AnimatePresence>
                        {showExplanation && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                style={{
                                    padding: '20px 24px',
                                    background: isCorrect ? 'rgba(34,197,94,0.1)' : 'rgba(139,92,246,0.1)',
                                    border: `1.5px solid ${isCorrect ? 'rgba(34,197,94,0.3)' : 'rgba(139,92,246,0.3)'}`,
                                    borderRadius: 'var(--radius-md)',
                                    marginBottom: 20,
                                }}
                            >
                                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                                    <div style={{ fontSize: '1.5rem', flexShrink: 0 }}>
                                        {isCorrect ? '🎉' : '💡'}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 800, color: isCorrect ? 'var(--green-400)' : 'var(--purple-400)', marginBottom: 4 }}>
                                            {isCorrect ? `Correct! +${q.points} pts` : 'Not quite right — but here\'s what to know:'}
                                        </div>
                                        <p style={{ color: 'var(--text-secondary)', fontWeight: 600, lineHeight: 1.6, fontSize: '0.9rem' }}>
                                            {q.explanation}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Next button */}
                    {isAnswered && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{ textAlign: 'center' }}
                        >
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleNext}
                                className="btn btn-primary"
                                id="quiz-next-btn"
                            >
                                {currentQuestion + 1 >= quizQuestions.length ? 'Go to Plate Builder! 🍽️' : 'Next Question'}
                                <ArrowRight size={18} />
                            </motion.button>
                        </motion.div>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
