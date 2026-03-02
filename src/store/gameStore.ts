'use client';
import { create } from 'zustand';
import { FOODS, FoodGroup } from '@/data/foods';
import { QuizQuestion, getRandomQuestions } from '@/data/questions';

export type GameStage = 'idle' | 'sorter' | 'quiz' | 'plateBuilder' | 'complete';

interface Badge {
    id: string;
    name: string;
    emoji: string;
    description: string;
}

interface GameState {
    stage: GameStage;
    score: number;
    xp: number;
    level: number;
    badges: Badge[];
    // Sorter
    sorterAnswers: Record<string, FoodGroup>;
    sorterScore: number;
    // Quiz
    quizQuestions: QuizQuestion[];
    currentQuestion: number;
    quizScore: number;
    answeredQuestions: Record<string, number | null>;
    // Plate
    plateItems: string[];
    plateScore: number;
    // Actions
    startGame: () => void;
    goToStage: (stage: GameStage) => void;
    // Sorter actions
    setSorterAnswer: (foodId: string, group: FoodGroup) => void;
    submitSorter: () => void;
    // Quiz actions
    answerQuestion: (questionId: string, answerIdx: number) => void;
    nextQuestion: () => void;
    // Plate actions
    addToPlate: (foodId: string) => void;
    removeFromPlate: (foodId: string) => void;
    submitPlate: () => void;
    // Reset
    resetGame: () => void;
}

function calcLevel(xp: number): number {
    if (xp < 300) return 1;
    if (xp < 700) return 2;
    if (xp < 1200) return 3;
    if (xp < 2000) return 4;
    return 5;
}

const ALL_BADGES: Badge[] = [
    { id: 'sorter_perfect', name: 'Food Wizard', emoji: '🧙', description: 'Sorted all foods perfectly!' },
    { id: 'quiz_perfect', name: 'Nutrition Expert', emoji: '🏆', description: 'Answered all quiz questions right!' },
    { id: 'plate_balanced', name: 'Plate Master', emoji: '🍽️', description: 'Built a perfectly balanced plate!' },
    { id: 'completed', name: 'Health Hero', emoji: '🦸', description: 'Completed the full Nutrition Quest!' },
];

export const useGameStore = create<GameState>((set, get) => ({
    stage: 'idle',
    score: 0,
    xp: 0,
    level: 1,
    badges: [],
    sorterAnswers: {},
    sorterScore: 0,
    quizQuestions: [],
    currentQuestion: 0,
    quizScore: 0,
    answeredQuestions: {},
    plateItems: [],
    plateScore: 0,

    startGame: () => {
        set({
            stage: 'sorter',
            score: 0,
            xp: 0,
            level: 1,
            badges: [],
            sorterAnswers: {},
            sorterScore: 0,
            quizQuestions: getRandomQuestions(8),
            currentQuestion: 0,
            quizScore: 0,
            answeredQuestions: {},
            plateItems: [],
            plateScore: 0,
        });
    },

    goToStage: (stage) => set({ stage }),

    setSorterAnswer: (foodId, group) => {
        set(s => ({ sorterAnswers: { ...s.sorterAnswers, [foodId]: group } }));
    },

    submitSorter: () => {
        const { sorterAnswers } = get();
        let correct = 0;
        FOODS.forEach(food => {
            if (sorterAnswers[food.id] === food.group) correct++;
        });
        const pct = correct / FOODS.length;
        const pts = Math.round(pct * 500);
        const newXp = get().xp + pts;
        const earned = pct === 1 ? [ALL_BADGES[0]] : [];
        set(s => ({
            sorterScore: pts,
            score: s.score + pts,
            xp: newXp,
            level: calcLevel(newXp),
            badges: [...s.badges, ...earned],
            stage: 'quiz',
        }));
    },

    answerQuestion: (questionId, answerIdx) => {
        const { quizQuestions, answeredQuestions } = get();
        if (answeredQuestions[questionId] !== undefined) return;
        const q = quizQuestions.find(q => q.id === questionId);
        if (!q) return;
        const isCorrect = answerIdx === q.correct;
        const pts = isCorrect ? q.points : 0;
        const newXp = get().xp + pts;
        set(s => ({
            answeredQuestions: { ...s.answeredQuestions, [questionId]: answerIdx },
            quizScore: s.quizScore + pts,
            score: s.score + pts,
            xp: newXp,
            level: calcLevel(newXp),
        }));
    },

    nextQuestion: () => {
        const { currentQuestion, quizQuestions, quizScore } = get();
        const next = currentQuestion + 1;
        if (next >= quizQuestions.length) {
            const totalPossible = quizQuestions.reduce((a, q) => a + q.points, 0);
            const pct = quizScore / totalPossible;
            const earned = pct === 1 ? [ALL_BADGES[1]] : [];
            set(s => ({
                stage: 'plateBuilder',
                badges: [...s.badges, ...earned],
            }));
        } else {
            set({ currentQuestion: next });
        }
    },

    addToPlate: (foodId) => {
        set(s => {
            if (s.plateItems.includes(foodId) || s.plateItems.length >= 8) return s;
            return { plateItems: [...s.plateItems, foodId] };
        });
    },

    removeFromPlate: (foodId) => {
        set(s => ({ plateItems: s.plateItems.filter(id => id !== foodId) }));
    },

    submitPlate: () => {
        const { plateItems } = get();
        const groups = new Set(plateItems.map(id => FOODS.find(f => f.id === id)?.group));
        const uniqueGroups = groups.size;
        const pts = Math.min(uniqueGroups * 80, 400);
        const isBalanced = uniqueGroups >= 4;
        const newXp = get().xp + pts;
        const earned: Badge[] = [ALL_BADGES[3]];
        if (isBalanced) earned.unshift(ALL_BADGES[2]);
        set(s => ({
            plateScore: pts,
            score: s.score + pts,
            xp: newXp,
            level: calcLevel(newXp),
            badges: [...s.badges, ...earned],
            stage: 'complete',
        }));
    },

    resetGame: () => set({
        stage: 'idle',
        score: 0,
        xp: 0,
        level: 1,
        badges: [],
        sorterAnswers: {},
        sorterScore: 0,
        quizQuestions: [],
        currentQuestion: 0,
        quizScore: 0,
        answeredQuestions: {},
        plateItems: [],
        plateScore: 0,
    }),
}));
