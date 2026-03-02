'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Gamepad2, ClipboardList, BarChart3, ArrowRight, Star, Users, Globe } from 'lucide-react';

const stats = [
  { value: '12K+', label: 'Youth Reached', icon: Users },
  { value: '45', label: 'Countries', icon: Globe },
  { value: '98%', label: 'Fun Rating', icon: Star },
];

const features = [
  {
    emoji: '🎮',
    title: 'Nutrition Quest Game',
    desc: 'Sort foods into groups, answer quiz questions, and build a balanced plate — all in one adventure!',
    color: '#00a99d',
    href: '/game',
    badge: 'Play Now',
  },
  {
    emoji: '📋',
    title: 'National Dialogue Survey',
    desc: 'Share your views on food access, school meals, and nutrition policy. Your voice shapes national decisions!',
    color: '#e97717',
    href: '/survey',
    badge: 'Take Survey',
  },
  {
    emoji: '📊',
    title: 'Live Results Dashboard',
    desc: 'See aggregated views from youth across regions. Explore the data driving nutrition dialogues.',
    color: '#03833b',
    href: '/results',
    badge: 'View Data',
  },
];

const foodEmojis = ['🍎', '🥦', '🍌', '🥕', '🫘', '🥚', '🍗', '🥑', '🍊', '🥛', '🌽', '🐟'];

export default function HomePage() {
  return (
    <div style={{ overflow: 'hidden' }}>
      {/* Hero */}
      <section style={{
        minHeight: '92vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        padding: '60px 24px',
        overflow: 'hidden',
        background: 'var(--gradient-hero)',
      }}>
        {/* Glow orbs */}
        <div className="glow-orb" style={{ width: 500, height: 500, background: '#00a99d', top: -100, left: -150 }} />
        <div className="glow-orb" style={{ width: 400, height: 400, background: '#e97717', bottom: -100, right: -100 }} />
        <div className="glow-orb" style={{ width: 300, height: 300, background: '#03833b', top: '30%', right: '10%' }} />

        {/* Floating food emojis */}
        {foodEmojis.map((emoji, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.6, y: [0, -15, 0] }}
            transition={{ delay: i * 0.2, duration: 3 + (i % 3), repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              fontSize: `${1.5 + (i % 3) * 0.5}rem`,
              left: `${(i / foodEmojis.length) * 100}%`,
              top: `${10 + (i % 5) * 15}%`,
              pointerEvents: 'none',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
            }}
          >
            {emoji}
          </motion.div>
        ))}

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', maxWidth: 800, position: 'relative', zIndex: 10 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            style={{ marginBottom: 20 }}
          >
            <span className="badge badge-green" style={{ fontSize: '0.9rem', padding: '8px 20px' }}>
              🌱 Youth Nutrition Initiative · 2026
            </span>
          </motion.div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: 24,
          }}>
            <span className="text-gradient-green">Eat Smart.</span>
            <br />
            <span style={{ color: 'white' }}>Play Hard.</span>
            <br />
            <span className="text-gradient-orange">Shape Policy.</span>
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'var(--text-secondary)',
            maxWidth: 600,
            margin: '0 auto 40px',
            lineHeight: 1.7,
            fontWeight: 600,
          }}>
            An interactive platform where young people <strong style={{ color: 'white' }}>learn nutrition</strong> through games,
            and <strong style={{ color: 'white' }}>share their views</strong> to influence national food policies.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/game" className="btn btn-primary btn-lg" id="hero-play-btn">
                <Gamepad2 size={22} />
                Play the Game
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/survey" className="btn btn-secondary btn-lg" id="hero-survey-btn">
                <ClipboardList size={22} />
                Take the Survey
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{
            display: 'flex',
            gap: 32,
            marginTop: 60,
            flexWrap: 'wrap',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 10,
          }}
        >
          {stats.map(({ value, label, icon: Icon }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 4 }}>
                <Icon size={16} color="#00a99d" />
                <span style={{ fontSize: '1.8rem', fontWeight: 900, color: 'white' }}>{value}</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>{label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 900, marginBottom: 16 }}>
              Two Ways to Make a <span className="text-gradient-green">Difference</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: 560, margin: '0 auto', fontWeight: 600 }}>
              Whether you want to play and learn, or share your voice — NutriQuest has something for you.
            </p>
          </motion.div>

          <div className="grid-3">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <Link href={feat.href} style={{ textDecoration: 'none' }}>
                  <div className="card card-hover" style={{ height: '100%', cursor: 'pointer' }}>
                    <div style={{
                      width: 60, height: 60, borderRadius: 'var(--radius-lg)',
                      background: `${feat.color}22`,
                      border: `1.5px solid ${feat.color}44`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.8rem', marginBottom: 20,
                    }}>
                      {feat.emoji}
                    </div>
                    <span className="badge" style={{
                      background: `${feat.color}22`,
                      color: feat.color,
                      border: `1px solid ${feat.color}44`,
                      marginBottom: 12,
                    }}>
                      {feat.badge}
                    </span>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: 12, color: 'white' }}>{feat.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 600, marginBottom: 20 }}>{feat.desc}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: feat.color, fontWeight: 700, fontSize: '0.9rem' }}>
                      Get started <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Nutrition Matters */}
      <section className="section" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="badge badge-orange" style={{ marginBottom: 16 }}>📢 Why It Matters · SUN Civil Society Network</span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 900, marginBottom: 20, lineHeight: 1.2 }}>
                Youth Voices Drive <span className="text-gradient-green">Nutrition Policy</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 16, fontWeight: 600 }}>
                Around <strong style={{ color: 'white' }}>1 in 3 children</strong> globally suffers from some form of malnutrition.
                Yet young people themselves are rarely asked about the barriers they face in accessing healthy food.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 24, fontWeight: 600 }}>
                The survey data collected here feeds directly into <strong style={{ color: 'white' }}>national nutrition dialogues</strong>,
                helping governments and organisations understand real challenges from a youth perspective.
              </p>
              <Link href="/survey" className="btn btn-primary">
                Share Your Voice <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
            >
              {[
                { stat: '44%', desc: 'of youth say healthy food is too expensive', emoji: '💸', color: '#e97717' },
                { stat: '67%', desc: 'of teens don\'t eat enough vegetables daily', emoji: '🥦', color: '#00a99d' },
                { stat: '3x', desc: 'more likely to be healthy with nutrition education', emoji: '📚', color: '#03833b' },
              ].map(({ stat, desc, emoji, color }) => (
                <div key={stat} className="card" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <div style={{ fontSize: '2rem' }}>{emoji}</div>
                  <div>
                    <div style={{ fontSize: '2rem', fontWeight: 900, color: color, lineHeight: 1 }}>{stat}</div>
                    <div style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.9rem' }}>{desc}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{
              background: 'linear-gradient(135deg, rgba(0,169,157,0.2), rgba(233,119,23,0.18))',
              border: '1px solid rgba(0,169,157,0.35)',
              borderRadius: 'var(--radius-xl)',
              padding: '60px 40px',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div className="glow-orb" style={{ width: 300, height: 300, background: '#00a99d', top: -150, left: -50, opacity: 0.2 }} />
            <div className="glow-orb" style={{ width: 300, height: 300, background: '#e97717', bottom: -150, right: -50, opacity: 0.2 }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, marginBottom: 16 }}>
                Ready to Start Your <span className="text-gradient-green">Nutrition Journey?</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: 500, margin: '0 auto 32px', fontWeight: 600 }}>
                Play the game, learn about food, and then take 5 minutes to share your views. Every response matters!
              </p>
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/game" className="btn btn-primary btn-lg" id="cta-game-btn">
                  <Gamepad2 size={20} /> Play Now — It&apos;s Free!
                </Link>
                <Link href="/results" className="btn btn-outline btn-lg">
                  <BarChart3 size={20} /> View Youth Insights
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
