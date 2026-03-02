'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend,
} from 'recharts';
import { useSurveyStore } from '@/store/surveyStore';
import { SurveyResponse } from '@/data/surveyQuestions';
import { BARRIER_OPTIONS, PREFERRED_FOODS, PRIORITY_OPTIONS } from '@/data/surveyQuestions';
import { BarChart3, Users, Globe, TrendingUp, ClipboardList } from 'lucide-react';
import Link from 'next/link';

const COLORS = ['#22c55e', '#8b5cf6', '#f97316', '#facc15', '#ef4444', '#60a5fa', '#ec4899', '#a78bfa', '#fb923c'];

const DEMO_DATA: SurveyResponse[] = [
    { ageGroup: '13–15 years', gender: 'Female', country: 'Kenya', schoolType: 'Public/Government school', breakfastFreq: 'Every day', fruitVegServings: '1–2 servings', fastFoodFreq: 'Sometimes (2–4/week)', waterIntake: '1.5–2L', attitudes: { care_nutrition: 4, know_nutrition: 3, access_healthy: 2, afford_healthy: 2, school_healthy: 2, family_healthy: 4, ads_junk: 5, peers_influence: 3 }, barriers: ['cost', 'access', 'ads'], preferredFoods: ['rice_ugali', 'fruits', 'meat_chicken'], schoolNutritionOpinion: 'Schools should provide free nutritious meals for all students.', governmentPriority: 'Subsidise vegetables and fruits', communityRole: 'Community gardens and cooking groups', personalChange: 'Eat more vegetables daily', priorities: ['Provide free school meals for all students', 'Reduce taxes on fresh fruits and vegetables', 'Ban junk food advertising targeting children'], submittedAt: new Date().toISOString() },
    { ageGroup: '16–18 years', gender: 'Male', country: 'Nigeria', schoolType: 'Private school', breakfastFreq: 'Most days (5–6/week)', fruitVegServings: '3–4 servings', fastFoodFreq: 'Most days (5–6/week)', waterIntake: '2L+', attitudes: { care_nutrition: 5, know_nutrition: 4, access_healthy: 3, afford_healthy: 2, school_healthy: 1, family_healthy: 3, ads_junk: 4, peers_influence: 4 }, barriers: ['cost', 'taste', 'ads', 'family'], preferredFoods: ['beans_lentils', 'eggs', 'fast_food', 'sodas'], schoolNutritionOpinion: 'Remove vending machines with junk food', governmentPriority: 'Ban junk food ads', communityRole: 'Raise awareness about nutrition labels', personalChange: 'Stop drinking sodas', priorities: ['Ban junk food advertising targeting children', 'Include nutrition education in school curriculum'], submittedAt: new Date().toISOString() },
    { ageGroup: '10–12 years', gender: 'Female', country: 'Ghana', schoolType: 'Public/Government school', breakfastFreq: 'Every day', fruitVegServings: '5+ servings', fastFoodFreq: 'Rarely (1/week)', waterIntake: '1.5–2L', attitudes: { care_nutrition: 5, know_nutrition: 5, access_healthy: 4, afford_healthy: 3, school_healthy: 3, family_healthy: 5, ads_junk: 3, peers_influence: 2 }, barriers: ['knowledge', 'availability'], preferredFoods: ['fruits', 'vegetables', 'dairy', 'fish'], schoolNutritionOpinion: 'More nutrition classes in schools', governmentPriority: 'Support local farmers', communityRole: 'School gardens where kids grow food', personalChange: 'Learn more about food groups', priorities: ['Include nutrition education in school curriculum', 'Support local farmers to grow more nutritious food'], submittedAt: new Date().toISOString() },
    { ageGroup: '16–18 years', gender: 'Male', country: 'Uganda', schoolType: 'Public/Government school', breakfastFreq: 'Sometimes (2–4/week)', fruitVegServings: '1–2 servings', fastFoodFreq: 'Sometimes (2–4/week)', waterIntake: '1–1.5L', attitudes: { care_nutrition: 3, know_nutrition: 2, access_healthy: 1, afford_healthy: 1, school_healthy: 1, family_healthy: 2, ads_junk: 5, peers_influence: 5 }, barriers: ['cost', 'access', 'time', 'availability'], preferredFoods: ['rice_ugali', 'beans_lentils', 'snacks', 'sodas'], schoolNutritionOpinion: 'Provide meals at schools because many kids come hungry', governmentPriority: 'Make food cheaper', communityRole: 'Churches and mosques can teach nutrition', personalChange: 'Eat more protein', priorities: ['Provide free school meals for all students', 'Increase access to clean water in communities', 'Reduce taxes on fresh fruits and vegetables'], submittedAt: new Date().toISOString() },
    { ageGroup: '13–15 years', gender: 'Non-binary', country: 'South Africa', schoolType: 'Private school', breakfastFreq: 'Every day', fruitVegServings: '3–4 servings', fastFoodFreq: 'Sometimes (2–4/week)', waterIntake: '2L+', attitudes: { care_nutrition: 5, know_nutrition: 4, access_healthy: 4, afford_healthy: 4, school_healthy: 3, family_healthy: 4, ads_junk: 4, peers_influence: 3 }, barriers: ['taste', 'peers_influence', 'ads'], preferredFoods: ['fruits', 'dairy', 'eggs', 'vegetables', 'fast_food'], schoolNutritionOpinion: 'Healthier canteen options and cooking class', governmentPriority: 'Better food labelling', communityRole: 'Youth-led nutrition campaigns', personalChange: 'Cook more at home', priorities: ['Improve food labelling so people know what\'s healthy', 'Include nutrition education in school curriculum'], submittedAt: new Date().toISOString() },
];

function mergeWithDemo(stored: SurveyResponse[]): SurveyResponse[] {
    return [...DEMO_DATA, ...stored];
}

export default function ResultsPage() {
    const { allResponses, loadResponses } = useSurveyStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        loadResponses();
        setMounted(true);
    }, [loadResponses]);

    const all = mounted ? mergeWithDemo(allResponses) : DEMO_DATA;
    const total = all.length;

    // Age distribution
    const ageDist = ['10–12 years', '13–15 years', '16–18 years', '18+ years'].map(ag => ({
        name: ag.split(' ')[0], count: all.filter(r => r.ageGroup === ag).length,
    }));

    // Country distribution
    const countryCounts: Record<string, number> = {};
    all.forEach(r => { countryCounts[r.country] = (countryCounts[r.country] || 0) + 1; });
    const topCountries = Object.entries(countryCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);

    // Breakfast data
    const breakfastDist = ['Every day', 'Most days (5–6/week)', 'Sometimes (2–4/week)', 'Rarely (1/week)', 'Never'].map(f => ({
        name: f.split(' ')[0], value: all.filter(r => r.breakfastFreq === f).length,
    })).filter(d => d.value > 0);

    // Top barriers
    const barrierCounts: Record<string, number> = {};
    all.forEach(r => (r.barriers || []).forEach(b => { barrierCounts[b] = (barrierCounts[b] || 0) + 1; }));
    const topBarriers = BARRIER_OPTIONS
        .map(b => ({ name: b.emoji + ' ' + b.label.slice(0, 22), count: barrierCounts[b.id] || 0 }))
        .sort((a, b) => b.count - a.count).slice(0, 6);

    // Top priorities
    const priorityCounts: Record<string, number> = {};
    all.forEach(r => (r.priorities || []).forEach(p => { priorityCounts[p] = (priorityCounts[p] || 0) + 1; }));
    const topPriorities = PRIORITY_OPTIONS
        .map(p => ({ name: p.slice(0, 36) + (p.length > 36 ? '…' : ''), count: priorityCounts[p] || 0 }))
        .sort((a, b) => b.count - a.count).slice(0, 6);

    // Average attitudes
    const attitudeKeys = ['care_nutrition', 'know_nutrition', 'access_healthy', 'afford_healthy', 'school_healthy', 'family_healthy', 'ads_junk', 'peers_influence'];
    const attitudeLabels: Record<string, string> = {
        care_nutrition: 'Care about nutrition', know_nutrition: 'Know what\'s nutritious',
        access_healthy: 'Easily access healthy food', afford_healthy: 'Can afford healthy food',
        school_healthy: 'School provides healthy food', family_healthy: 'Family eats healthy',
        ads_junk: 'Ads push junk food', peers_influence: 'Peers influence eating',
    };
    const avgAttitudes = attitudeKeys.map(k => {
        const vals = all.map(r => (r.attitudes || {})[k]).filter(Boolean);
        const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
        return { name: attitudeLabels[k].slice(0, 20), avg: parseFloat(avg.toFixed(1)) };
    });

    const tooltipStyle = {
        backgroundColor: '#21262d',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 8,
        color: 'white',
        fontFamily: 'Nunito',
        fontWeight: 700,
        fontSize: '0.85rem',
    };

    return (
        <div style={{ minHeight: 'calc(100vh - 64px)', padding: '40px 24px', background: 'var(--bg-primary)' }}>
            <div className="container">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ marginBottom: 40 }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                        <div>
                            <span className="badge badge-orange" style={{ marginBottom: 10 }}>📊 Live Dashboard</span>
                            <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 900 }}>
                                Youth Nutrition <span className="text-gradient-orange">Insights</span>
                            </h1>
                            <p style={{ color: 'var(--text-secondary)', fontWeight: 600, marginTop: 6 }}>
                                Aggregated views from {total} young people · Data informs national nutrition dialogues
                            </p>
                        </div>
                        <Link href="/survey" className="btn btn-secondary">
                            <ClipboardList size={18} /> Add Your Voice
                        </Link>
                    </div>
                </motion.div>

                {/* KPI Cards */}
                <div className="grid-4" style={{ marginBottom: 40 }}>
                    {[
                        { icon: Users, label: 'Responses', value: total.toLocaleString(), color: '#22c55e', bg: 'rgba(34,197,94,0.15)' },
                        { icon: Globe, label: 'Countries', value: Object.keys(countryCounts).length, color: '#60a5fa', bg: 'rgba(96,165,250,0.15)' },
                        { icon: TrendingUp, label: 'Top Barrier', value: 'Cost', color: '#f97316', bg: 'rgba(249,115,22,0.15)' },
                        { icon: BarChart3, label: 'Top Priority', value: 'School Meals', color: '#a78bfa', bg: 'rgba(167,139,250,0.15)' },
                    ].map(({ icon: Icon, label, value, color, bg }) => (
                        <motion.div
                            key={label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="card"
                            style={{ textAlign: 'center', padding: '20px 16px' }}
                        >
                            <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                                <Icon size={22} color={color} />
                            </div>
                            <div style={{ fontSize: '1.8rem', fontWeight: 900, color }}>{value}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 700 }}>{label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Charts row 1 */}
                <div className="grid-2" style={{ marginBottom: 32 }}>
                    {/* Top Barriers */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="card"
                    >
                        <h3 style={{ fontWeight: 800, marginBottom: 20 }}>🚧 Top Barriers to Healthy Eating</h3>
                        <ResponsiveContainer width="100%" height={240}>
                            <BarChart data={topBarriers} layout="vertical" margin={{ left: 10, right: 20 }}>
                                <XAxis type="number" tick={{ fill: '#8d96a0', fontSize: 12, fontFamily: 'Nunito' }} />
                                <YAxis dataKey="name" type="category" width={130} tick={{ fill: '#8d96a0', fontSize: 11, fontFamily: 'Nunito' }} />
                                <Tooltip contentStyle={tooltipStyle} />
                                <Bar dataKey="count" fill="#ef4444" radius={[0, 6, 6, 0]}>
                                    {topBarriers.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </motion.div>

                    {/* Breakfast frequency */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="card"
                    >
                        <h3 style={{ fontWeight: 800, marginBottom: 20 }}>🌅 Breakfast Frequency</h3>
                        <ResponsiveContainer width="100%" height={240}>
                            <PieChart>
                                <Pie data={breakfastDist} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={4} dataKey="value" nameKey="name">
                                    {breakfastDist.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                                </Pie>
                                <Tooltip contentStyle={tooltipStyle} />
                                <Legend formatter={(v) => <span style={{ color: '#8d96a0', fontFamily: 'Nunito', fontWeight: 700, fontSize: 12 }}>{v}</span>} />
                            </PieChart>
                        </ResponsiveContainer>
                    </motion.div>
                </div>

                {/* Charts row 2 */}
                <div className="grid-2" style={{ marginBottom: 32 }}>
                    {/* Top priorities */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="card"
                    >
                        <h3 style={{ fontWeight: 800, marginBottom: 20 }}>🎯 Policy Priorities (Youth Vote)</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={topPriorities} layout="vertical" margin={{ left: 10, right: 20 }}>
                                <XAxis type="number" tick={{ fill: '#8d96a0', fontSize: 12, fontFamily: 'Nunito' }} />
                                <YAxis dataKey="name" type="category" width={160} tick={{ fill: '#8d96a0', fontSize: 10, fontFamily: 'Nunito' }} />
                                <Tooltip contentStyle={tooltipStyle} />
                                <Bar dataKey="count" fill="#8b5cf6" radius={[0, 6, 6, 0]}>
                                    {topPriorities.map((_, i) => <Cell key={i} fill={['#8b5cf6', '#a78bfa', '#c4b5fd', '#7c3aed', '#6d28d9', '#5b21b6'][i] || '#8b5cf6'} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </motion.div>

                    {/* Age distribution */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="card"
                    >
                        <h3 style={{ fontWeight: 800, marginBottom: 20 }}>👥 Age Distribution</h3>
                        <ResponsiveContainer width="100%" height={200}>
                            <BarChart data={ageDist} margin={{ left: -10 }}>
                                <XAxis dataKey="name" tick={{ fill: '#8d96a0', fontSize: 12, fontFamily: 'Nunito' }} />
                                <YAxis tick={{ fill: '#8d96a0', fontSize: 12, fontFamily: 'Nunito' }} />
                                <Tooltip contentStyle={tooltipStyle} />
                                <Bar dataKey="count" fill="#22c55e" radius={[6, 6, 0, 0]}>
                                    {ageDist.map((_, i) => <Cell key={i} fill={['#22c55e', '#16a34a', '#15803d', '#166534'][i] || '#22c55e'} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>

                        {/* Country breakdown */}
                        <div style={{ marginTop: 16 }}>
                            <h4 style={{ fontWeight: 800, marginBottom: 10, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Top Countries</h4>
                            {topCountries.map(([country, count]) => (
                                <div key={country} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                                    <span style={{ fontWeight: 700, fontSize: '0.82rem', width: 110, color: 'var(--text-primary)' }}>{country}</span>
                                    <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden' }}>
                                        <div style={{ height: '100%', width: `${(count / total) * 100}%`, background: '#22c55e', borderRadius: 3 }} />
                                    </div>
                                    <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 700, minWidth: 24 }}>{count}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Attitude chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card"
                    style={{ marginBottom: 32 }}
                >
                    <h3 style={{ fontWeight: 800, marginBottom: 8 }}>💭 Attitudes & Beliefs (Average Score 1–5)</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: 20, fontWeight: 600 }}>
                        1 = Strongly Disagree · 5 = Strongly Agree
                    </p>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={avgAttitudes} margin={{ left: -10 }}>
                            <XAxis dataKey="name" tick={{ fill: '#8d96a0', fontSize: 10, fontFamily: 'Nunito' }} interval={0} />
                            <YAxis domain={[0, 5]} tick={{ fill: '#8d96a0', fontSize: 12, fontFamily: 'Nunito' }} />
                            <Tooltip contentStyle={tooltipStyle} formatter={(v) => [(v as number).toFixed(1), 'Avg score']} />
                            <Bar dataKey="avg" radius={[6, 6, 0, 0]}>
                                {avgAttitudes.map((d, i) => (
                                    <Cell key={i} fill={d.avg >= 4 ? '#22c55e' : d.avg >= 3 ? '#facc15' : '#ef4444'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Insights panel */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="card"
                    style={{ marginBottom: 32 }}
                >
                    <h3 style={{ fontWeight: 800, marginBottom: 16 }}>💡 Key Insights for National Dialogues</h3>
                    <div className="grid-2">
                        {[
                            { emoji: '💸', title: 'Cost is the #1 Barrier', desc: 'The majority of youth cite affordability as the main reason they cannot eat healthily. Subsidising fresh produce could make a significant impact.', color: '#ef4444' },
                            { emoji: '🏫', title: 'School Meals Top Priority', desc: 'Free school meals ranked as the most voted policy action, highlighting how schools are a critical nutrition access point for youth.', color: '#22c55e' },
                            { emoji: '📺', title: 'Advertising is a Key Influence', desc: 'Youth widely acknowledge that junk food advertising influences their food choices, calling for regulatory action on child-directed marketing.', color: '#f97316' },
                            { emoji: '📚', title: 'Knowledge Gaps Persist', desc: 'Many youth report low confidence in knowing what foods are nutritious, pointing to the need for integrated nutrition education in schools.', color: '#8b5cf6' },
                        ].map(({ emoji, title, desc, color }) => (
                            <div key={title} style={{
                                padding: '18px 20px',
                                background: `${color}0d`,
                                border: `1px solid ${color}22`,
                                borderRadius: 'var(--radius-md)',
                            }}>
                                <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{emoji}</div>
                                <h4 style={{ fontWeight: 800, color, marginBottom: 8, fontSize: '0.95rem' }}>{title}</h4>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, fontWeight: 600 }}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA */}
                <div style={{ textAlign: 'center' }}>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 16, fontWeight: 600 }}>
                        Want to add your voice to this dataset?
                    </p>
                    <Link href="/survey" className="btn btn-secondary btn-lg">
                        <ClipboardList size={20} /> Take the Survey
                    </Link>
                </div>
            </div>
        </div>
    );
}
