'use client';
import { useState } from 'react';
import { useSurveyStore } from '@/store/surveyStore';
import { PRIORITY_OPTIONS } from '@/data/surveyQuestions';
import { GripVertical, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Step6Priorities() {
    const { response, updateResponse, submitSurvey } = useSurveyStore();
    const priorities = (response.priorities as string[]) || [];

    const toggle = (opt: string) => {
        if (priorities.includes(opt)) {
            updateResponse({ priorities: priorities.filter(p => p !== opt) });
        } else if (priorities.length < 3) {
            updateResponse({ priorities: [...priorities, opt] });
        }
    };

    const isValid = priorities.length >= 1;

    return (
        <div className="card" style={{ padding: '32px 36px' }}>
            <div style={{ marginBottom: 24 }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: 8 }}>
                    🎯 Your Top Priorities
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontWeight: 600, lineHeight: 1.6 }}>
                    Choose <strong style={{ color: 'white' }}>up to 3 priorities</strong> you think are most important
                    for improving youth nutrition. What should leaders focus on first?
                </p>
            </div>

            {/* Selected counter */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, alignItems: 'center' }}>
                <span style={{ fontWeight: 800, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Selected:</span>
                {[0, 1, 2].map(i => (
                    <div key={i} style={{
                        width: 28, height: 28, borderRadius: '50%',
                        background: i < priorities.length ? 'rgba(34,197,94,0.3)' : 'rgba(255,255,255,0.06)',
                        border: `1.5px solid ${i < priorities.length ? '#22c55e' : 'rgba(255,255,255,0.1)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.75rem', fontWeight: 800, color: i < priorities.length ? '#4ade80' : 'var(--text-secondary)',
                    }}>
                        {i < priorities.length ? '✓' : i + 1}
                    </div>
                ))}
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>/ 3 max</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
                {PRIORITY_OPTIONS.map((opt, i) => {
                    const selected = priorities.includes(opt);
                    const rank = priorities.indexOf(opt) + 1;
                    const disabled = !selected && priorities.length >= 3;
                    return (
                        <motion.button
                            key={opt}
                            onClick={() => !disabled && toggle(opt)}
                            whileHover={!disabled ? { x: 4 } : {}}
                            id={`priority-${i}`}
                            style={{
                                padding: '14px 18px',
                                background: selected ? 'rgba(34,197,94,0.12)' : disabled ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.04)',
                                border: `1.5px solid ${selected ? '#22c55e' : 'rgba(255,255,255,0.08)'}`,
                                borderRadius: 'var(--radius-md)',
                                cursor: disabled ? 'not-allowed' : 'pointer',
                                color: selected ? '#4ade80' : disabled ? 'var(--text-secondary)' : 'var(--text-primary)',
                                fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.9rem',
                                textAlign: 'left', display: 'flex', alignItems: 'center', gap: 12,
                                opacity: disabled ? 0.4 : 1,
                                transition: 'all 0.2s ease',
                            }}
                        >
                            {selected && (
                                <span style={{
                                    width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                                    background: 'rgba(34,197,94,0.3)', border: '1.5px solid #22c55e',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontWeight: 900, fontSize: '0.75rem', color: '#4ade80',
                                }}>
                                    {rank}
                                </span>
                            )}
                            {!selected && (
                                <span style={{
                                    width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '0.7rem', color: 'var(--text-secondary)',
                                }}>
                                    {i + 1}
                                </span>
                            )}
                            <span style={{ flex: 1 }}>{opt}</span>
                            {selected && <CheckCircle2 size={18} color="#22c55e" />}
                        </motion.button>
                    );
                })}
            </div>

            {/* Submit */}
            <div style={{ textAlign: 'center' }}>
                <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={submitSurvey}
                    disabled={!isValid}
                    className="btn btn-primary btn-lg"
                    id="submit-survey-btn"
                    style={{ justifyContent: 'center' }}
                >
                    🎉 Submit My Survey!
                </motion.button>
                {!isValid && (
                    <p style={{ color: 'var(--text-secondary)', marginTop: 10, fontSize: '0.85rem', fontWeight: 600 }}>
                        Please select at least 1 priority
                    </p>
                )}
            </div>
        </div>
    );
}
