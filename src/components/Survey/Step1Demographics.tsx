'use client';
import { useSurveyStore } from '@/store/surveyStore';
import { AGE_GROUPS, GENDERS, SCHOOL_TYPES, COUNTRIES } from '@/data/surveyQuestions';
import { ChevronRight } from 'lucide-react';

export default function Step1Demographics() {
    const { response, updateResponse, nextStep } = useSurveyStore();

    const isValid = response.ageGroup && response.gender && response.country && response.schoolType;

    const select = (field: string, value: string) => updateResponse({ [field]: value });

    return (
        <div className="card" style={{ padding: '32px 36px' }}>
            <div style={{ marginBottom: 24 }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: 8 }}>
                    👤 Tell us a little about yourself
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                    This helps us understand who is sharing — all info is anonymous.
                </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {/* Age group */}
                <div>
                    <label style={{ display: 'block', fontWeight: 800, marginBottom: 10, fontSize: '0.95rem' }}>
                        How old are you? *
                    </label>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {AGE_GROUPS.map(age => (
                            <button
                                key={age}
                                onClick={() => select('ageGroup', age)}
                                className={`radio-option ${response.ageGroup === age ? 'selected' : ''}`}
                                style={{ flex: '1 1 auto', minWidth: 130, justifyContent: 'center' }}
                                id={`age-${age}`}
                            >
                                <div className="radio-dot" />
                                {age}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Gender */}
                <div>
                    <label style={{ display: 'block', fontWeight: 800, marginBottom: 10, fontSize: '0.95rem' }}>
                        Gender *
                    </label>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {GENDERS.map(g => (
                            <button
                                key={g}
                                onClick={() => select('gender', g)}
                                className={`radio-option ${response.gender === g ? 'selected' : ''}`}
                                style={{ flex: '1 1 auto', minWidth: 130, justifyContent: 'center' }}
                            >
                                <div className="radio-dot" />
                                {g}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Country */}
                <div>
                    <label style={{ display: 'block', fontWeight: 800, marginBottom: 10, fontSize: '0.95rem' }}>
                        Country / Region *
                    </label>
                    <select
                        className="select"
                        value={response.country || ''}
                        onChange={(e) => select('country', e.target.value)}
                        id="country-select"
                    >
                        <option value="">Select your country...</option>
                        {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>

                {/* School type */}
                <div>
                    <label style={{ display: 'block', fontWeight: 800, marginBottom: 10, fontSize: '0.95rem' }}>
                        Type of school *
                    </label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {SCHOOL_TYPES.map(s => (
                            <button
                                key={s}
                                onClick={() => select('schoolType', s)}
                                className={`radio-option ${response.schoolType === s ? 'selected' : ''}`}
                            >
                                <div className="radio-dot" />
                                {s}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
                <button
                    onClick={nextStep}
                    disabled={!isValid}
                    className="btn btn-secondary"
                    id="step1-next"
                >
                    Next Step <ChevronRight size={18} />
                </button>
            </div>
        </div>
    );
}
