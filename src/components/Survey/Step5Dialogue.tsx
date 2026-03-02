'use client';
import { useSurveyStore } from '@/store/surveyStore';
import { ChevronRight, Mic } from 'lucide-react';

const DIALOGUE_QUESTIONS = [
    {
        id: 'schoolNutritionOpinion',
        label: '🏫 What do you think schools should do differently about food and nutrition?',
        placeholder: 'e.g. Provide free nutritious meals, teach cooking skills, remove unhealthy vending machines...',
    },
    {
        id: 'governmentPriority',
        label: '🏛️ What ONE thing should your government do to improve youth nutrition?',
        placeholder: 'e.g. Subsidise healthy food, ban junk food ads, invest in food education...',
    },
    {
        id: 'communityRole',
        label: '🌍 What role can your community play in helping young people eat better?',
        placeholder: 'e.g. Community gardens, cooking classes, raising awareness...',
    },
    {
        id: 'personalChange',
        label: '✨ What ONE change would YOU make in your eating habits if you could?',
        placeholder: 'e.g. Eat more vegetables, drink more water, skip sugary drinks...',
    },
];

export default function Step5Dialogue() {
    const { response, updateResponse, nextStep } = useSurveyStore();

    const isValid = DIALOGUE_QUESTIONS.some(q => {
        const val = response[q.id as keyof typeof response] as string;
        return val && val.trim().length > 0;
    });

    return (
        <div className="card" style={{ padding: '32px 36px' }}>
            <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <div style={{
                        width: 40, height: 40, borderRadius: 'var(--radius-md)',
                        background: 'rgba(139,92,246,0.2)', border: '1.5px solid rgba(139,92,246,0.3)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        <Mic size={20} color="#a78bfa" />
                    </div>
                    <h2 style={{ fontSize: '1.6rem', fontWeight: 900 }}>
                        Your Voice for Policy
                    </h2>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontWeight: 600, lineHeight: 1.7 }}>
                    This is the <strong style={{ color: '#c4b5fd' }}>heart of our national dialogue</strong>.
                    Your opinions will be shared (anonymously) with policymakers and nutrition advocates.
                    Answer as many as you like — every voice matters!
                </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {DIALOGUE_QUESTIONS.map(q => {
                    const val = (response[q.id as keyof typeof response] as string) || '';
                    return (
                        <div key={q.id}>
                            <label style={{ display: 'block', fontWeight: 800, marginBottom: 10, fontSize: '0.92rem', lineHeight: 1.4 }}>
                                {q.label}
                            </label>
                            <textarea
                                className="textarea"
                                value={val}
                                onChange={e => updateResponse({ [q.id]: e.target.value })}
                                placeholder={q.placeholder}
                                id={`dialogue-${q.id}`}
                                style={{ minHeight: 90 }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 4 }}>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                                    {val.length} characters
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div style={{
                marginTop: 16, padding: '14px 16px',
                background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)',
                borderRadius: 'var(--radius-md)',
            }}>
                <p style={{ fontSize: '0.82rem', color: 'var(--purple-400)', fontWeight: 700, lineHeight: 1.6 }}>
                    💜 Your responses feed into national nutrition dialogues, policy briefs, and advocacy reports.
                    You don't need to answer all — just share what matters most to you.
                </p>
            </div>

            <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={nextStep} disabled={!isValid} className="btn btn-secondary" id="step5-next">
                    Final Step <ChevronRight size={18} />
                </button>
            </div>
        </div>
    );
}
