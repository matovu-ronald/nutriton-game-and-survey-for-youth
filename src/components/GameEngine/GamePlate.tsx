'use client';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { FOODS, FOOD_GROUPS, FoodGroup, BALANCED_PLATE } from '@/data/foods';
import { CheckCircle, Minus } from 'lucide-react';

const PLATE_FOODS = [...FOODS].sort(() => Math.random() - 0.5).slice(0, 15);

export default function GamePlate() {
    const { plateItems, addToPlate, removeFromPlate, submitPlate } = useGameStore();

    const plateGroupCounts: Record<FoodGroup, number> = {
        grains: 0, proteins: 0, dairy: 0, fruits: 0, vegetables: 0, fats: 0,
    };
    plateItems.forEach(id => {
        const food = FOODS.find(f => f.id === id);
        if (food) plateGroupCounts[food.group]++;
    });

    const getGroupStatus = (group: FoodGroup) => {
        const count = plateGroupCounts[group];
        const req = BALANCED_PLATE[group];
        if (count >= req.min && count <= req.max) return 'good';
        if (count > req.max) return 'too-much';
        return 'missing';
    };

    const balanceScore = (Object.keys(BALANCED_PLATE) as FoodGroup[]).filter(g => getGroupStatus(g) === 'good').length;
    const canSubmit = plateItems.length >= 4;

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 900, marginBottom: 8 }}>
                    🍽️ Stage 3: Build a Balanced Plate
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                    Click foods to add them to your plate. Aim for variety from all food groups!
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
                {/* Food selector */}
                <div>
                    <h3 style={{ fontWeight: 800, marginBottom: 14, color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Available Foods
                    </h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {PLATE_FOODS.map(food => {
                            const onPlate = plateItems.includes(food.id);
                            const groupInfo = FOOD_GROUPS[food.group];
                            return (
                                <motion.button
                                    key={food.id}
                                    whileHover={{ scale: 1.08 }}
                                    whileTap={{ scale: 0.92 }}
                                    onClick={() => onPlate ? removeFromPlate(food.id) : addToPlate(food.id)}
                                    title={food.tip}
                                    id={`plate-food-${food.id}`}
                                    style={{
                                        padding: '10px 12px',
                                        background: onPlate ? `${groupInfo.bg}` : 'rgba(255,255,255,0.04)',
                                        border: `1.5px solid ${onPlate ? groupInfo.color : 'rgba(255,255,255,0.08)'}`,
                                        borderRadius: 'var(--radius-md)',
                                        cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', gap: 8,
                                        fontFamily: 'Nunito, sans-serif',
                                        fontWeight: 700,
                                        fontSize: '0.85rem',
                                        color: onPlate ? 'white' : 'var(--text-secondary)',
                                        transition: 'all 0.2s ease',
                                        position: 'relative',
                                    }}
                                >
                                    <span style={{ fontSize: '1.3rem' }}>{food.emoji}</span>
                                    <span>{food.name}</span>
                                    {onPlate && (
                                        <motion.span
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            style={{
                                                position: 'absolute', top: -6, right: -6,
                                                width: 18, height: 18, borderRadius: '50%',
                                                background: 'var(--green-500)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            }}
                                        >
                                            <CheckCircle size={12} color="white" />
                                        </motion.span>
                                    )}
                                </motion.button>
                            );
                        })}
                    </div>
                </div>

                {/* Plate view */}
                <div>
                    {/* Circular plate */}
                    <div style={{ textAlign: 'center', marginBottom: 20 }}>
                        <div style={{
                            width: 240, height: 240, margin: '0 auto',
                            borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
                            border: '3px solid rgba(255,255,255,0.15)',
                            display: 'flex', flexWrap: 'wrap',
                            alignContent: 'center', justifyContent: 'center',
                            gap: 6, padding: 30,
                            position: 'relative',
                        }}>
                            {plateItems.length === 0 && (
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, textAlign: 'center' }}>
                                    Click foods to add to your plate 🍽️
                                </p>
                            )}
                            {plateItems.map(id => {
                                const food = FOODS.find(f => f.id === id);
                                if (!food) return null;
                                return (
                                    <motion.button
                                        key={id}
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        whileHover={{ scale: 1.2 }}
                                        onClick={() => removeFromPlate(id)}
                                        title={`Remove ${food.name}`}
                                        style={{
                                            fontSize: '1.6rem', background: 'none', border: 'none',
                                            cursor: 'pointer', padding: 0,
                                        }}
                                    >
                                        {food.emoji}
                                    </motion.button>
                                );
                            })}
                        </div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 8, fontWeight: 600 }}>
                            {plateItems.length}/8 items · Click item to remove
                        </p>
                    </div>

                    {/* Balance checker */}
                    <div className="card" style={{ padding: 16 }}>
                        <h4 style={{ fontWeight: 800, marginBottom: 12, fontSize: '0.9rem' }}>
                            Balance Meter — {balanceScore}/6 groups covered
                        </h4>
                        {(Object.keys(FOOD_GROUPS) as FoodGroup[]).map(group => {
                            const info = FOOD_GROUPS[group];
                            const status = getGroupStatus(group);
                            const count = plateGroupCounts[group];
                            const req = BALANCED_PLATE[group];
                            return (
                                <div key={group} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                                    <span style={{ fontSize: '1.1rem', width: 22 }}>{info.emoji}</span>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 700, flex: 1, color: 'var(--text-secondary)' }}>
                                        {info.label}
                                    </span>
                                    <span style={{
                                        fontSize: '0.75rem', fontWeight: 800, padding: '2px 8px', borderRadius: 'var(--radius-full)',
                                        background: status === 'good' ? 'rgba(34,197,94,0.2)' : status === 'too-much' ? 'rgba(249,115,22,0.2)' : 'rgba(255,255,255,0.06)',
                                        color: status === 'good' ? '#4ade80' : status === 'too-much' ? '#fb923c' : 'var(--text-secondary)',
                                    }}>
                                        {count}/{req.min}–{req.max}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    {/* Submit */}
                    <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={submitPlate}
                        disabled={!canSubmit}
                        className="btn btn-orange"
                        id="submit-plate-btn"
                        style={{ width: '100%', marginTop: 16, justifyContent: 'center' }}
                    >
                        Submit My Plate! 🎉
                    </motion.button>
                    {!canSubmit && (
                        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: 8, fontWeight: 600 }}>
                            Add at least 4 different foods
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
