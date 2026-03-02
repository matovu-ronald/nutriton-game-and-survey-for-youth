'use client';
import { useSurveyStore } from '@/store/surveyStore';
import { FREQUENCY_OPTIONS } from '@/data/surveyQuestions';
import { ChevronRight } from 'lucide-react';

const HABIT_QUESTIONS = [
    { id: 'breakfastFreq', label: '🌅 How often do you eat breakfast?', field: 'breakfastFreq' },
    { id: 'fruitVegServings', label: '🥦 How many servings of fruits/vegetables do you eat daily?', field: 'fruitVegServings', options: ['None', '1–2 servings', '3–4 servings', '5+ servings'] },
    { id: 'fastFoodFreq', label: '🍔 How often do you eat fast food or snacks?', field: 'fastFoodFreq' },
    { id: 'waterIntake', label: '💧 How much water do you drink daily?', field: 'waterIntake', options: ['Less than 1L', '1–1.5L', '1.5–2L', '2L+'] },
];

export default function Step2Habits() {
    const { response, updateResponse, nextStep } = useSurveyStore();

    const isValid = HABIT_QUESTIONS.every(q => response[q.field as keyof typeof response]);

    return (
        <div className="card" style={{ padding: '32px 36px' }}>
            <div style={{ marginBottom: 24 }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: 8 }}>
                    🥗 Your Eating Habits
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                    Tell us about your typical day of eating. No judgement — just honest answers!
                </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
                {HABIT_QUESTIONS.map(q => {
                    const opts = q.options || FREQUENCY_OPTIONS;
                    const current = response[q.field as keyof typeof response] as string;
                    return (
                        <div key={q.id}>
                            <label style={{ display: 'block', fontWeight: 800, marginBottom: 10, fontSize: '0.95rem' }}>
                                {q.label} *
                            </label>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 8 }}>
                                {opts.map(opt => (
                                    <button
                                        key={opt}
                                        onClick={() => updateResponse({ [q.field]: opt })}
                                        className={`radio-option ${current === opt ? 'selected' : ''}`}
                                        style={{ justifyContent: 'flex-start' }}
                                        id={`${q.id}-${opt}`}
                                    >
                                        <div className="radio-dot" style={{ flexShrink: 0 }} />
                                        <span style={{ fontSize: '0.85rem' }}>{opt}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={nextStep} disabled={!isValid} className="btn btn-secondary" id="step2-next">
                    Next Step <ChevronRight size={18} />
                </button>
            </div>
        </div>
    );
}
