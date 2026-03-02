export interface QuizQuestion {
    id: string;
    question: string;
    options: string[];
    correct: number;
    explanation: string;
    emoji: string;
    points: number;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
    {
        id: 'q1',
        question: 'Which food group gives your body the MOST energy for daily activities?',
        options: ['Fats & Oils', 'Carbohydrates (Grains)', 'Vitamins', 'Water'],
        correct: 1,
        explanation: 'Carbohydrates are your body\'s primary energy source! Foods like rice, pasta, and bread give you fuel to think, play and grow.',
        emoji: '⚡',
        points: 100,
    },
    {
        id: 'q2',
        question: 'How many servings of fruits AND vegetables should you eat every day?',
        options: ['1–2 servings', '3–4 servings', '5+ servings', '10+ servings'],
        correct: 2,
        explanation: 'Health experts recommend at least 5 servings of fruits and vegetables per day for vitamins, minerals, and fibre!',
        emoji: '🥦',
        points: 100,
    },
    {
        id: 'q3',
        question: 'Which nutrient helps build strong bones and teeth?',
        options: ['Protein', 'Calcium', 'Iron', 'Vitamin C'],
        correct: 1,
        explanation: 'Calcium found in milk, cheese, and yogurt builds and maintains strong bones and teeth — especially important while you\'re growing!',
        emoji: '🦷',
        points: 100,
    },
    {
        id: 'q4',
        question: 'What does iron in your diet help your body do?',
        options: ['Improve eyesight', 'Build muscle', 'Carry oxygen in the blood', 'Digest fat'],
        correct: 2,
        explanation: 'Iron helps red blood cells carry oxygen throughout your body. Beans, spinach, and meat are great sources of iron!',
        emoji: '🩸',
        points: 150,
    },
    {
        id: 'q5',
        question: 'Which vitamin do you mainly get from sunlight?',
        options: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'],
        correct: 3,
        explanation: 'Vitamin D is produced when your skin is exposed to sunlight! It helps your body absorb calcium for strong bones.',
        emoji: '☀️',
        points: 150,
    },
    {
        id: 'q6',
        question: 'How much water should a teenager drink daily?',
        options: ['1 glass (250ml)', '4 glasses (1L)', '6–8 glasses (1.5–2L)', '12 glasses (3L)'],
        correct: 2,
        explanation: 'Teenagers need 1.5–2 litres of water daily. Staying hydrated improves concentration, energy, and skin health!',
        emoji: '💧',
        points: 100,
    },
    {
        id: 'q7',
        question: 'Which of these is a "complete protein" containing all essential amino acids?',
        options: ['Rice', 'Maize', 'Eggs', 'Carrots'],
        correct: 2,
        explanation: 'Eggs are one of the few complete proteins! They contain all 9 essential amino acids your body needs but cannot make.',
        emoji: '🥚',
        points: 150,
    },
    {
        id: 'q8',
        question: 'What is the main function of dietary fibre?',
        options: ['Give you energy', 'Build muscles', 'Keep your digestive system healthy', 'Improve eyesight'],
        correct: 2,
        explanation: 'Fibre keeps your gut healthy, prevents constipation, and helps you feel full longer. Eat vegetables, fruits, and whole grains!',
        emoji: '🌾',
        points: 100,
    },
    {
        id: 'q9',
        question: 'Which food is richest in Omega-3 fatty acids (good for the brain)?',
        options: ['Fried chicken', 'White bread', 'Salmon/Fish', 'Candy'],
        correct: 2,
        explanation: 'Fish like salmon, sardines, and mackerel are packed with Omega-3s that support brain development and focus!',
        emoji: '🐟',
        points: 150,
    },
    {
        id: 'q10',
        question: 'What happens if you skip breakfast regularly?',
        options: ['You lose weight faster', 'You have more energy', 'You may have poor concentration and energy', 'Nothing happens'],
        correct: 2,
        explanation: 'Breakfast "breaks the fast" after sleeping. Skipping it can reduce your concentration, mood, and energy at school!',
        emoji: '🌅',
        points: 100,
    },
    {
        id: 'q11',
        question: 'Which of these snacks is the healthiest choice after school?',
        options: ['Potato chips', 'A banana with peanut butter', 'Sugary soda', 'Candy bar'],
        correct: 1,
        explanation: 'A banana with peanut butter gives you natural sugars for quick energy, plus protein and healthy fats to keep you going!',
        emoji: '🍌',
        points: 100,
    },
    {
        id: 'q12',
        question: 'What does "balanced diet" mean?',
        options: ['Eating only healthy salads', 'Eating equal amounts of all foods', 'Getting the right mix of nutrients from different food groups', 'Counting calories every day'],
        correct: 2,
        explanation: 'A balanced diet means eating the right variety and amounts from all food groups so your body gets all the nutrients it needs!',
        emoji: '⚖️',
        points: 150,
    },
];

export function getRandomQuestions(count: number = 8): QuizQuestion[] {
    const shuffled = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}
