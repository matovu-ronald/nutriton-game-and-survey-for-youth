'use client';
import { useSurveyStore } from '@/store/surveyStore';
import { ATTITUDE_QUESTIONS } from '@/data/surveyQuestions';
import { ChevronRight } from 'lucide-react';

const LIKERT_LABELS = ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'];

export default function Step3Attitudes() {
    const { response, updateResponse, nextStep } = useSurveyStore();
    const attitudes = (response.attitudes as Record<string, number>) || {};

    const setAttitude = (id: string, val: number) => {
        updateResponse({ attitudes: { ...attitudes, [id]: val } });
    };

    const isValid = ATTITUDE_QUESTIONS.every(q => attitudes[q.id] !== undefined);

    return (
        <div className="card" style={{ padding: '32px 36px' }}>
            <div style={{ marginBottom: 24 }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: 8 }}>
                    💭 Your Attitudes & Beliefs
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                    Rate how much you agree with each statement about food and nutrition.
                </p>
            </div>

            {/* Scale key */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 700 }}>1 = Strongly Disagree</span>
                <div style={{ flex: 1, height: 2, background: 'linear-gradient(90deg, #ef4444, #eab308, #22c55e)', borderRadius: 2 }} />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 700 }}>5 = Strongly Agree</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {ATTITUDE_QUESTIONS.map((q) => {
                    const val = attitudes[q.id];
                    return (
                        <div key={q.id}>
                            <label style={{ display: 'block', fontWeight: 700, marginBottom: 8, fontSize: '0.9rem', lineHeight: 1.4 }}>
                                {q.text}
                            </label>
                            <div className="likert-group">
                                {[1, 2, 3, 4, 5].map(n => (
                                    <button
                                        key={n}
                                        onClick={() => setAttitude(q.id, n)}
                                        className={`likert-btn ${val === n ? 'active' : ''}`}
                                        id={`attitude-${q.id}-${n}`}
                                        title={LIKERT_LABELS[n - 1]}
                                    >
                                        {n}
                                        <div style={{ fontSize: '0.6rem', marginTop: 2, display: n === 1 || n === 5 ? 'block' : 'none' }}>
                                            {n === 1 ? 'No' : 'Yes'}
                                        </div>
                                    </button>
                                ))}
                            </div>
                            {val && (
                                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 4, fontWeight: 600, fontStyle: 'italic' }}>
                                    {LIKERT_LABELS[val - 1]}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={nextStep} disabled={!isValid} className="btn btn-secondary" id="step3-next">
                    Next Step <ChevronRight size={18} />
                </button>
            </div>
        </div>
    );
}
