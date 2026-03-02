export interface SurveyResponse {
    // Step 1 - Demographics
    ageGroup: string;
    gender: string;
    country: string;
    schoolType: string;
    // Step 2 - Eating habits
    breakfastFreq: string;
    fruitVegServings: string;
    fastFoodFreq: string;
    waterIntake: string;
    // Step 3 - Likert attitudes (1-5 scale)
    attitudes: Record<string, number>;
    // Step 4 - Access & barriers
    barriers: string[];
    preferredFoods: string[];
    // Step 5 - Open ended dialogue
    schoolNutritionOpinion: string;
    governmentPriority: string;
    communityRole: string;
    personalChange: string;
    // Step 6 - Priorities ranking
    priorities: string[];
    submittedAt: string;
}

export const ATTITUDE_QUESTIONS = [
    { id: 'care_nutrition', text: 'I care about eating healthy foods' },
    { id: 'know_nutrition', text: 'I know what foods are nutritious' },
    { id: 'access_healthy', text: 'I can easily access healthy food near my home/school' },
    { id: 'afford_healthy', text: 'Healthy food is affordable for my family' },
    { id: 'school_healthy', text: 'My school provides healthy food options' },
    { id: 'family_healthy', text: 'My family eats healthy meals together' },
    { id: 'ads_junk', text: 'Advertisements make me want to eat junk food' },
    { id: 'peers_influence', text: 'My friends influence what I eat' },
];

export const BARRIER_OPTIONS = [
    { id: 'cost', label: 'Healthy food is too expensive', emoji: '💸' },
    { id: 'access', label: 'No healthy food near home/school', emoji: '🗺️' },
    { id: 'time', label: 'Not enough time to cook', emoji: '⏰' },
    { id: 'taste', label: 'Unhealthy food tastes better', emoji: '😋' },
    { id: 'knowledge', label: 'Don\'t know what to eat', emoji: '🤔' },
    { id: 'family', label: 'Family doesn\'t prioritise nutrition', emoji: '👨‍👩‍👧' },
    { id: 'ads', label: 'Too many junk food advertisements', emoji: '📺' },
    { id: 'portion', label: 'Healthy food portions are too small', emoji: '🍽️' },
    { id: 'availability', label: 'Fresh produce often out of stock', emoji: '🛒' },
    { id: 'culture', label: 'Traditional foods not seen as healthy', emoji: '🌍' },
];

export const PREFERRED_FOODS = [
    { id: 'fruits', label: 'Fresh fruits', emoji: '🍎' },
    { id: 'vegetables', label: 'Vegetables', emoji: '🥦' },
    { id: 'rice_ugali', label: 'Rice/Ugali/Sadza', emoji: '🍚' },
    { id: 'meat_chicken', label: 'Meat/Chicken', emoji: '🍗' },
    { id: 'fish', label: 'Fish/Seafood', emoji: '🐟' },
    { id: 'beans_lentils', label: 'Beans/Lentils', emoji: '🫘' },
    { id: 'dairy', label: 'Milk/Yogurt', emoji: '🥛' },
    { id: 'fast_food', label: 'Fast food (chips, burgers)', emoji: '🍔' },
    { id: 'snacks', label: 'Packaged snacks/crisps', emoji: '🍟' },
    { id: 'sodas', label: 'Sodas/Energy drinks', emoji: '🥤' },
    { id: 'local_fruits', label: 'Local/traditional fruits', emoji: '🍈' },
    { id: 'eggs', label: 'Eggs', emoji: '🥚' },
];

export const PRIORITY_OPTIONS = [
    'Provide free school meals for all students',
    'Reduce taxes on fresh fruits and vegetables',
    'Ban junk food advertising targeting children',
    'Include nutrition education in school curriculum',
    'Support local farmers to grow more nutritious food',
    'Improve food labelling so people know what\'s healthy',
    'Create safe spaces for youth to grow their own food',
    'Increase access to clean water in communities',
];

export const AGE_GROUPS = ['10–12 years', '13–15 years', '16–18 years', '18+ years'];
export const GENDERS = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];
export const SCHOOL_TYPES = ['Public/Government school', 'Private school', 'Religious/Faith school', 'Home-schooled', 'Not in school'];
export const COUNTRIES = [
    'Kenya', 'Uganda', 'Tanzania', 'Rwanda', 'Ethiopia', 'Nigeria', 'Ghana', 'South Africa',
    'Zambia', 'Zimbabwe', 'Malawi', 'Mozambique', 'Senegal', 'Côte d\'Ivoire', 'Cameroon',
    'Egypt', 'Morocco', 'Tunisia', 'India', 'Bangladesh', 'Pakistan', 'Indonesia', 'Philippines',
    'Mexico', 'Brazil', 'Colombia', 'United Kingdom', 'United States', 'Canada', 'Australia', 'Other',
];

export const FREQUENCY_OPTIONS = [
    'Every day', 'Most days (5–6/week)', 'Sometimes (2–4/week)', 'Rarely (1/week)', 'Never',
];
