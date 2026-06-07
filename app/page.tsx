"use client";

import Spline from "@splinetool/react-spline";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  Zap,
  Activity,
  PieChart,
  DownloadCloud,
} from "lucide-react";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Lightweight floating particles component (inlined for simplicity)
  const FloatingParticles = () => (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0.06, 0.18, 0.06], y: [0, -20 - (i % 6) * 8, 0], x: [0, (i % 5) * 6 - 12, 0] }}
          transition={{ duration: 8 + (i % 5), repeat: Infinity, delay: i * 0.3 }}
          className={`absolute rounded-full bg-gradient-to-br ${i % 3 === 0 ? "from-purple-500 to-pink-400" : i % 3 === 1 ? "from-cyan-300 to-indigo-500" : "from-yellow-300 to-rose-400"} opacity-40 blur-lg`}
          style={{
            width: `${12 + (i % 5) * 6}px`,
            height: `${12 + (i % 5) * 6}px`,
            left: `${(i * 13) % 100}%`,
            top: `${(i * 17) % 100}%`,
            mixBlendMode: "screen",
          }}
        />
      ))}
    </div>
  );

  return (
    <main className="relative min-h-screen bg-black text-white overflow-x-hidden font-sans antialiased">
      {/* Aurora Gradient Background */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 -left-40 w-[90rem] h-[90rem] rounded-full opacity-30 mix-blend-screen filter blur-3xl animate-aurora" />
        <div className="absolute -bottom-40 -right-40 w-[70rem] h-[70rem] rounded-full opacity-25 mix-blend-screen filter blur-2xl animate-aurora delay-2000" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02),_transparent_30%)]" />

        {/* Gradient blobs + spotlight */}
        <div className="absolute inset-0 -z-9 pointer-events-none">
          <div className="absolute -top-40 right-1/4 w-96 h-96 rounded-full gradient-blob opacity-60 blur-3xl" />
          <div className="absolute -bottom-36 left-1/5 w-80 h-80 rounded-full gradient-blob-2 opacity-50 blur-2xl" />
          <div className="absolute inset-0 pointer-events-none">
            <div className="spotlight mx-auto" />
          </div>
        </div>

        <FloatingParticles />
      </div>

      {/* Premium Navbar */}
      <header className="backdrop-blur-md sticky top-0 z-40">
        <nav className="max-w-7xl mx-auto px-6 py-6 md:py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 p-1 shadow-lg">
              <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center text-lg font-bold tracking-wider">
                FTG
              </div>
            </div>
            <span className="font-semibold tracking-tight text-sm md:text-base">FTG</span>
          </div>

          <ul className="hidden md:flex items-center gap-6 text-sm text-gray-300">
            <li>Product</li>
            <li>Features</li>
            <li>Pricing</li>
            <li>Resources</li>
            <li>Careers</li>
          </ul>

          <div className="flex items-center gap-3">
            <button className="hidden md:inline rounded-full px-4 py-2 border border-white/10 bg-white/3 text-sm hover:scale-105 transition">
              Sign In
            </button>
            <button className="rounded-full px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-500 text-black font-semibold shadow-xl">
              Get Started
            </button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-28 flex flex-col-reverse lg:flex-row items-center gap-12">

        {/* Left Content */}
        <div className="w-full lg:w-6/12">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 text-sm mb-6">
            🚀 AI Powered Learning Platform
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-300 to-purple-400"
          >
            Fun To Grow — AI-powered learning for curious minds
          </motion.h1>

          <p className="mt-6 text-gray-300 max-w-xl leading-7 text-lg">
            A futuristic gamified edutainment platform that blends adaptive AI
            learning, IQ-first games, real challenges, and rewards — built for
            students and institutions that want measurable growth.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-500 text-black font-semibold shadow-2xl animate-pulse"
            >
              Get Started — Free
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full px-6 py-3 border border-white/10 text-sm hover:bg-white/5 transition flex items-center gap-2"
            >
              Request Demo <ArrowRight size={16} />
            </motion.button>
          </div>


          {/* Small stats */}
          <div className="mt-8 grid grid-cols-3 gap-3 max-w-md">
            <div className="rounded-xl bg-white/5 p-4 text-center backdrop-blur-md border border-white/6">
              <div className="text-2xl font-bold">120k+</div>
              <div className="text-xs text-gray-300">Students</div>
            </div>

            <div className="rounded-xl bg-white/5 p-4 text-center backdrop-blur-md border border-white/6">
              <div className="text-2xl font-bold">18k+</div>
              <div className="text-xs text-gray-300">Challenges</div>
            </div>

            <div className="rounded-xl bg-white/5 p-4 text-center backdrop-blur-md border border-white/6">
              <div className="text-2xl font-bold">450k+</div>
              <div className="text-xs text-gray-300">Rewards Claimed</div>
            </div>
          </div>

        </div>

        {/* Right Side 3D Model */}
        <div className="w-full lg:w-6/12 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="w-full h-[500px] rounded-3xl overflow-hidden border border-white/10 bg-black/30 backdrop-blur-xl shadow-2xl hover:shadow-cyan-500/30 hover:shadow-2xl transition-all duration-500"
          >
            <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />
          </motion.div>
        </div>

      </section>


      {/* About FTG */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm mb-4">
              ✨ Next Generation Learning
            </div>
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight">About FTG</h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              FTG combines neuroscience-backed practice with delightful game mechanics and adaptive AI. We measure growth, not just activity — delivering learning that sticks.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="rounded-lg p-4 bg-white/4 border border-white/6 flex items-start gap-3">
                <CheckCircle className="mt-1 text-cyan-300" size={18} />
                <div>
                  <div className="font-semibold">Research-backed</div>
                  <div className="text-sm text-gray-300">Spaced repetition & adaptive algorithms.</div>
                </div>
              </div>
              <div className="rounded-lg p-4 bg-white/4 border border-white/6 flex items-start gap-3">
                <Zap className="mt-1 text-amber-300" size={18} />
                <div>
                  <div className="font-semibold">Engaging play</div>
                  <div className="text-sm text-gray-300">Short sessions that spark curiosity.</div>
                </div>
              </div>
            </div>

          </motion.div>

          <div className="rounded-3xl p-6 bg-gradient-to-br from-black/45 to-white/3 border border-white/6 shadow-lg">
            {/* Realistic mobile app dashboard */}
            <div className="bg-gradient-to-b from-purple-900/40 to-cyan-700/6 rounded-2xl p-4 h-[420px] md:h-[360px] overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-300">Welcome back,</div>
                  <div className="font-semibold text-white">Aisha</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-sm text-gray-300">Level 12</div>
                  <div className="w-10 h-10 rounded-lg bg-white/6 flex items-center justify-center">
                    <DownloadCloud size={16} />
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs text-gray-400">Progress</div>
                <div className="mt-2 w-full h-3 rounded-full bg-white/6 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-cyan-400" style={{ width: "68%" }} />
                </div>
                <div className="mt-2 text-sm text-gray-300 flex justify-between">
                  <div>68% to next level</div>
                  <div>XP 3,420</div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-white/5 p-3">
                  <div className="text-xs text-gray-300">Today's Challenge</div>
                  <div className="mt-1 font-semibold">Logical Puzzles</div>
                  <div className="mt-2 text-sm text-gray-300">5 mins · +120 XP</div>
                </div>
                <div className="rounded-lg bg-white/5 p-3">
                  <div className="text-xs text-gray-300">Streak</div>
                  <div className="mt-1 font-semibold">14 days</div>
                  <div className="mt-2 text-sm text-gray-300">Keep it up!</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs text-gray-400">Weekly Insights</div>
                <svg viewBox="0 0 100 30" className="w-full h-16 mt-2">
                  <polyline points="0,25 15,18 30,12 45,10 60,8 75,12 90,6 100,4" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-black font-semibold text-sm">Continue</button>
                <div className="text-xs text-gray-300">Leaderboard • #21</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why FTG Exists */}
    
{/* Why FTG Exists */}
<section className="py-24 px-6">
  <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

    {/* Left Side */}
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="rounded-3xl bg-gradient-to-br from-purple-900/20 via-black/40 to-cyan-900/20 border border-cyan-500/20 p-10 backdrop-blur-xl"
    >
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm mb-6">
        🚀 Our Mission
      </div>

      <h3 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
        Why FTG Exists
      </h3>

      <p className="mt-6 text-gray-300 text-lg leading-8">
        To bring enjoyable, measurable, and adaptive learning to every
        student. We combine research-driven pedagogy, AI intelligence,
        and gamification to make growth irresistible.
      </p>

      <ul className="mt-8 space-y-4 text-gray-300">
        <li>✅ Personalized learning paths powered by AI</li>
        <li>✅ Playful challenges that improve retention</li>
        <li>✅ Real rewards and leaderboards that motivate</li>
        <li>✅ Data-driven growth tracking for students</li>
      </ul>
    </motion.div>

    {/* Right Side Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

      {[
        {
          t: "Adaptive AI",
          d: "Learns pace & style",
          ic: <Activity size={28} />,
        },
        {
          t: "IQ Games",
          d: "Cognitive skill growth",
          ic: <Zap size={28} />,
        },
        {
          t: "Rewards",
          d: "Tangible motivation",
          ic: <CheckCircle size={28} />,
        },
      ].map((c) => (
        <motion.div
          key={c.t}
          whileHover={{ y: -10, scale: 1.05 }}
          className="group rounded-3xl p-8 bg-gradient-to-br from-purple-900/20 to-cyan-900/20 border border-cyan-500/20 backdrop-blur-xl hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)] transition-all duration-500"
        >
          <div className="text-cyan-400 group-hover:text-purple-400 transition duration-500 mb-4">
            {c.ic}
          </div>

          <h4 className="font-bold text-lg text-white">
            {c.t}
          </h4>

          <p className="mt-3 text-gray-400">
            {c.d}
          </p>
        </motion.div>
      ))}

    </div>
  </div>
</section>


      {/* Core Features */}
      {/* Core Features */}
<section className="py-24 px-6">
  <div className="max-w-7xl mx-auto">

    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-5xl md:text-6xl font-extrabold text-center bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
    >
      Core Features
    </motion.h2>

    <p className="text-center text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
      Powerful AI-driven tools designed to make learning smarter, faster,
      and more engaging.
    </p>

    <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

      {[
        {
          title: "Adaptive Learning",
          desc: "AI adjusts content based on student performance.",
          icon: <Activity size={32} />,
        },
        {
          title: "IQ Games",
          desc: "Fun brain-training challenges to improve thinking skills.",
          icon: <Zap size={32} />,
        },
        {
          title: "Challenges",
          desc: "Daily and weekly missions to boost consistency.",
          icon: <CheckCircle size={32} />,
        },
        {
          title: "Rewards",
          desc: "Earn points, badges, and exciting achievements.",
          icon: <DownloadCloud size={32} />,
        },
        {
          title: "Leaderboards",
          desc: "Compete with friends and climb rankings.",
          icon: <PieChart size={32} />,
        },
        {
          title: "Analytics",
          desc: "Track progress with detailed performance insights.",
          icon: <ArrowRight size={32} />,
        },
      ].map((f) => (
        <motion.div
          key={f.title}
          whileHover={{ y: -10, scale: 1.03 }}
          transition={{ duration: 0.3 }}
          className="group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-purple-900/20 via-black/50 to-cyan-900/20 border border-cyan-500/20 backdrop-blur-xl hover:border-cyan-400/50 hover:shadow-[0_0_40px_rgba(34,211,238,0.25)] transition-all duration-500"
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 transition duration-500" />

          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 group-hover:text-purple-400 transition-all duration-500 mb-5">
              {f.icon}
            </div>

            <h3 className="text-xl font-bold text-white">
              {f.title}
            </h3>

            <p className="mt-3 text-gray-400 leading-relaxed">
              {f.desc}
            </p>
          </div>
        </motion.div>
      ))}

    </div>
  </div>
</section>

      {/* ...existing code... */}

      {/* Inline styles for aurora animations */}
      <style>{`
        @keyframes aurora {
          0% { transform: translate3d(0,0,0) scale(1) rotate(0deg); filter: hue-rotate(0deg); }
          50% { transform: translate3d(10rem, -5rem, 0) scale(1.05) rotate(10deg); filter: hue-rotate(60deg); }
          100% { transform: translate3d(0,0,0) scale(1) rotate(0deg); filter: hue-rotate(0deg); }
        }
        .animate-aurora {
          background: radial-gradient(circle at 10% 20%, rgba(124,58,237,0.6), transparent 10%),
                      radial-gradient(circle at 80% 80%, rgba(6,182,212,0.5), transparent 15%),
                      conic-gradient(from 120deg at 50% 50%, rgba(255,255,255,0.02), transparent 30%);
          animation: aurora 14s ease-in-out infinite;
        }
        .delay-2000 { animation-delay: 2s; }

        /* Gradient blobs */
        .gradient-blob {
          background: radial-gradient(circle at 30% 20%, rgba(124,58,237,0.7), transparent 25%),
                      radial-gradient(circle at 80% 80%, rgba(6,182,212,0.6), transparent 30%);
          transform: rotate(10deg);
          animation: blobShift 18s ease-in-out infinite;
        }
        .gradient-blob-2 {
          background: radial-gradient(circle at 10% 90%, rgba(250,204,21,0.55), transparent 20%),
                      radial-gradient(circle at 70% 20%, rgba(236,72,153,0.45), transparent 25%);
          animation: blobShift 20s ease-in-out infinite reverse;
        }
        @keyframes blobShift {
          0% { transform: translateY(0) scale(1) rotate(0deg); }
          50% { transform: translateY(-2rem) scale(1.05) rotate(12deg); }
          100% { transform: translateY(0) scale(1) rotate(0deg); }
        }

        /* Spotlight effect */
        .spotlight {
          width: 36rem;
          height: 36rem;
          margin: 0 auto;
          border-radius: 50%;
          background: radial-gradient(closest-side, rgba(255,255,255,0.03), rgba(255,255,255,0) 40%);
          mix-blend-mode: overlay;
          filter: blur(60px);
          opacity: 0.6;
          transform: translateY(-10%);
          animation: spotlightFloat 12s ease-in-out infinite;
        }
        @keyframes spotlightFloat {
          0% { transform: translateY(-10%) scale(1) rotate(0deg); }
          50% { transform: translateY(-15%) scale(1.02) rotate(4deg); }
          100% { transform: translateY(-10%) scale(1) rotate(0deg); }
        }

        /* Better typography small tweaks */
        h1, h2, h3, h4 { text-shadow: 0 1px 0 rgba(255,255,255,0.02); }
        .font-sans { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
        .animate-pulse {
  animation: pulseGlow 2s ease-in-out infinite;
}

@keyframes pulseGlow {
  0% {
    box-shadow: 0 0 20px rgba(124,58,237,0.4);
  }
  50% {
    box-shadow: 0 0 40px rgba(6,182,212,0.8);
  }
  100% {
    box-shadow: 0 0 20px rgba(124,58,237,0.4);
  }
}

      `}</style>
    </main >
  );
}