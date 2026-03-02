'use client';
import { useSurveyStore } from '@/store/surveyStore';
import { BARRIER_OPTIONS, PREFERRED_FOODS } from '@/data/surveyQuestions';
import { ChevronRight, Check } from 'lucide-react';

export default function Step4Barriers() {
    const { response, updateResponse, nextStep } = useSurveyStore();
    const barriers = (response.barriers as string[]) || [];
    const preferredFoods = (response.preferredFoods as string[]) || [];

    const toggleBarrier = (id: string) => {
        updateResponse({
            barriers: barriers.includes(id) ? barriers.filter(b => b !== id) : [...barriers, id],
        });
    };

    const toggleFood = (id: string) => {
        updateResponse({
            preferredFoods: preferredFoods.includes(id) ? preferredFoods.filter(f => f !== id) : [...preferredFoods, id],
        });
    };

    const isValid = barriers.length > 0 && preferredFoods.length > 0;

    return (
        <div className="card" style={{ padding: '32px 36px' }}>
            <div style={{ marginBottom: 24 }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: 8 }}>
                    🚧 Barriers & Food Preferences
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                    Select all that apply — your answers help identify the real challenges youth face.
                </p>
            </div>

            {/* Barriers */}
            <div style={{ marginBottom: 28 }}>
                <label style={{ display: 'block', fontWeight: 800, marginBottom: 12, fontSize: '0.95rem' }}>
                    What stops you from eating healthily? (Select all that apply) *
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 8 }}>
                    {BARRIER_OPTIONS.map(b => {
                        const selected = barriers.includes(b.id);
                        return (
                            <button
                                key={b.id}
                                onClick={() => toggleBarrier(b.id)}
                                id={`barrier-${b.id}`}
                                style={{
                                    padding: '12px 16px',
                                    background: selected ? 'rgba(239,68,68,0.12)' : 'rgba(255,255,255,0.04)',
                                    border: `1.5px solid ${selected ? '#ef4444' : 'rgba(255,255,255,0.08)'}`,
                                    borderRadius: 'var(--radius-md)',
                                    cursor: 'pointer', color: 'var(--text-primary)',
                                    fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.85rem',
                                    textAlign: 'left', display: 'flex', alignItems: 'center', gap: 10,
                                    transition: 'all 0.2s ease',
                                }}
                            >
                                <span style={{ fontSize: '1.2rem' }}>{b.emoji}</span>
                                <span style={{ flex: 1, lineHeight: 1.3 }}>{b.label}</span>
                                {selected && <Check size={16} color="#f87171" />}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Preferred foods */}
            <div>
                <label style={{ display: 'block', fontWeight: 800, marginBottom: 12, fontSize: '0.95rem' }}>
                    What foods do you eat most often? (Select all that apply) *
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {PREFERRED_FOODS.map(f => {
                        const selected = preferredFoods.includes(f.id);
                        return (
                            <button
                                key={f.id}
                                onClick={() => toggleFood(f.id)}
                                id={`food-pref-${f.id}`}
                                style={{
                                    padding: '10px 16px',
                                    background: selected ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.04)',
                                    border: `1.5px solid ${selected ? '#22c55e' : 'rgba(255,255,255,0.08)'}`,
                                    borderRadius: 'var(--radius-full)',
                                    cursor: 'pointer', color: selected ? '#4ade80' : 'var(--text-secondary)',
                                    fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.88rem',
                                    display: 'flex', alignItems: 'center', gap: 6,
                                    transition: 'all 0.2s ease',
                                }}
                            >
                                {f.emoji} {f.label}
                                {selected && <Check size={14} color="#4ade80" />}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={nextStep} disabled={!isValid} className="btn btn-secondary" id="step4-next">
                    Next Step <ChevronRight size={18} />
                </button>
            </div>
        </div>
    );
}
