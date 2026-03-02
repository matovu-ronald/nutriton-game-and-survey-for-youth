'use client';
import { create } from 'zustand';
import { SurveyResponse } from '@/data/surveyQuestions';

interface SurveyState {
    step: number;
    totalSteps: number;
    response: Partial<SurveyResponse>;
    submitted: boolean;
    allResponses: SurveyResponse[];
    // Actions
    setStep: (step: number) => void;
    nextStep: () => void;
    prevStep: () => void;
    updateResponse: (data: Partial<SurveyResponse>) => void;
    submitSurvey: () => void;
    loadResponses: () => void;
    resetSurvey: () => void;
}

export const useSurveyStore = create<SurveyState>((set, get) => ({
    step: 1,
    totalSteps: 6,
    response: {},
    submitted: false,
    allResponses: [],

    setStep: (step) => set({ step }),
    nextStep: () => set(s => ({ step: Math.min(s.step + 1, s.totalSteps) })),
    prevStep: () => set(s => ({ step: Math.max(s.step - 1, 1) })),

    updateResponse: (data) => set(s => ({
        response: { ...s.response, ...data },
    })),

    submitSurvey: () => {
        const { response } = get();
        const full: SurveyResponse = {
            ageGroup: '', gender: '', country: '', schoolType: '',
            breakfastFreq: '', fruitVegServings: '', fastFoodFreq: '', waterIntake: '',
            attitudes: {},
            barriers: [], preferredFoods: [],
            schoolNutritionOpinion: '', governmentPriority: '', communityRole: '', personalChange: '',
            priorities: [],
            submittedAt: new Date().toISOString(),
            ...response,
        };

        // Save to localStorage
        const existing = JSON.parse(localStorage.getItem('nutrition_survey_responses') || '[]');
        const updated = [...existing, full];
        localStorage.setItem('nutrition_survey_responses', JSON.stringify(updated));

        set({ submitted: true, allResponses: updated });
    },

    loadResponses: () => {
        if (typeof window === 'undefined') return;
        const existing = JSON.parse(localStorage.getItem('nutrition_survey_responses') || '[]');
        set({ allResponses: existing });
    },

    resetSurvey: () => set({ step: 1, response: {}, submitted: false }),
}));
