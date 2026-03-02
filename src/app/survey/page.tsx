'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useSurveyStore } from '@/store/surveyStore';
import Step1Demographics from '@/components/Survey/Step1Demographics';
import Step2Habits from '@/components/Survey/Step2Habits';
import Step3Attitudes from '@/components/Survey/Step3Attitudes';
import Step4Barriers from '@/components/Survey/Step4Barriers';
import Step5Dialogue from '@/components/Survey/Step5Dialogue';
import Step6Priorities from '@/components/Survey/Step6Priorities';
import SurveyComplete from '@/components/Survey/SurveyComplete';
import { ChevronLeft } from 'lucide-react';

const STEP_LABELS = [
    'About You', 'Eating Habits', 'Your Attitudes', 'Barriers', 'Your Voice', 'Priorities',
];

const STEP_COMPONENTS = [
    Step1Demographics, Step2Habits, Step3Attitudes, Step4Barriers, Step5Dialogue, Step6Priorities,
];

export default function SurveyPage() {
    const { step, totalSteps, submitted, prevStep } = useSurveyStore();

    if (submitted) return <SurveyComplete />;

    const StepComponent = STEP_COMPONENTS[step - 1];
    const progress = (step / totalSteps) * 100;

    return (
        <div style={{
            background: 'var(--gradient-survey)',
            minHeight: 'calc(100vh - 64px)',
            padding: '40px 24px',
        }}>
            <div style={{ maxWidth: 760, margin: '0 auto' }}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ marginBottom: 32 }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                        {step > 1 && (
                            <button
                                onClick={prevStep}
                                style={{
                                    background: 'rgba(255,255,255,0.08)',
                                    border: '1px solid rgba(255,255,255,0.12)',
                                    borderRadius: '50%', width: 36, height: 36,
                                    cursor: 'pointer', color: 'white',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}
                            >
                                <ChevronLeft size={20} />
                            </button>
                        )}
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                <span style={{ fontWeight: 800, fontSize: '0.85rem', color: 'var(--purple-400)' }}>
                                    Step {step} of {totalSteps} — {STEP_LABELS[step - 1]}
                                </span>
                                <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                    {Math.round(progress)}% complete
                                </span>
                            </div>
                            <div className="progress-bar">
                                <motion.div
                                    className="progress-fill"
                                    animate={{ width: `${progress}%` }}
                                    style={{
                                        width: `${progress}%`,
                                        background: 'linear-gradient(90deg, #8b5cf6, #ec4899)',
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Step pills */}
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {STEP_LABELS.map((label, i) => (
                            <span
                                key={label}
                                className="badge"
                                style={{
                                    background: i + 1 === step ? 'rgba(139,92,246,0.3)' : i + 1 < step ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.05)',
                                    color: i + 1 === step ? '#c4b5fd' : i + 1 < step ? '#4ade80' : 'var(--text-secondary)',
                                    border: i + 1 === step ? '1px solid rgba(139,92,246,0.5)' : i + 1 < step ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(255,255,255,0.08)',
                                    fontSize: '0.72rem',
                                }}
                            >
                                {i + 1 < step ? '✓ ' : `${i + 1}. `}{label}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Step content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.3 }}
                    >
                        <StepComponent />
                    </motion.div>
                </AnimatePresence>

                {/* Footer note */}
                <p style={{
                    textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.8rem',
                    marginTop: 24, fontWeight: 600,
                }}>
                    🔒 All responses are anonymous and used only for nutrition policy research
                </p>
            </div>
        </div>
    );
}
