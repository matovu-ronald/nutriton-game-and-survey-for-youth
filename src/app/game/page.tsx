import GameEngine from '@/components/GameEngine/GameEngine';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Nutrition Quest Game | NutriQuest',
    description: 'Play the Nutrition Quest game — sort foods, answer quiz questions, and build a balanced plate!',
};

export default function GamePage() {
    return (
        <div style={{
            background: 'var(--gradient-game)',
            minHeight: 'calc(100vh - 64px)',
        }}>
            <GameEngine />
        </div>
    );
}
