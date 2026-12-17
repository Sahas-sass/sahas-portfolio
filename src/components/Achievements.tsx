"use client";

import { useTheme } from "@/context/ThemeContext";
import { Trophy, Medal, Award, Terminal, Star, Brain, Flame, Lightbulb } from "lucide-react";
import FadeIn from "@/components/FadeIn";

export default function Achievements() {
  const { mode } = useTheme();

  const achievements = [
    {
      title: "1st Place (Round 1) - OctWave 3.0 Kaggle Challenge",
      org: "University of Moratuwa / Kaggle",
      date: "2026",
      desc: "Secured 1st Place overall in Credit Card Fraud Detection using a 3-model hybrid ensemble (LightGBM, XGBoost, CatBoost). Additionally placed 19th in High-Stakes Image Classification leveraging Swin Transformer V2 architectures.",
      icon: <Trophy className={mode === "tech" ? "text-gold-rich" : "text-purple-400"} size={24} />,
      tags: ["Machine Learning", "Solo Entry", "Oct_SOLO005"]
    },
    {
      title: "3rd Place - ComFix 2026",
      org: "IEEE Communications Society SBC, University of Moratuwa",
      date: "Sep 2026",
      desc: "Secured 3rd Place overall by successfully presenting our technical architecture and working prototype. The competition focused on addressing real-world pain points through feasible, innovative solutions.",
      icon: <Medal className={mode === "tech" ? "text-gold-rich" : "text-purple-400"} size={24} />,
      tags: ["Hackathon", "Architecture", "3rd Place"]
    },
    {
      title: "3rd Place - Artemia 2.0",
      org: "IEEE WIE Student Branch Affinity Group, University of Sri Jayewardenepura",
      date: "Dec 2026",
      desc: "Secured 3rd Place with Team Nexio in Artemia 2.0, organized by the IEEE Women in Engineering Student Branch Affinity Group of the University of Sri Jayewardenepura.",
      icon: <Medal className={mode === "tech" ? "text-gold-rich" : "text-purple-400"} size={24} />,
      tags: ["IEEE WIE", "Team Nexio", "3rd Place"]
    },
    {
      title: "Final Round Qualifier - Project Nova",
      org: "AIESEC in University of Sri Jayewardenepura",
      date: "Aug 2026",
      desc: "Qualified for the Grand Finals in the University Category with Team Nexio. Recognized among the top university teams nationwide for our innovative project proposal and execution.",
      icon: <Star className={mode === "tech" ? "text-gold-rich" : "text-purple-400"} size={24} />,
      tags: ["Competition", "Team Nexio", "Finalist"]
    },
    {
      title: "Finalist - Cre8X 3.0",
      org: "BCS Kotelawala Defence University Student Chapter",
      date: "Oct 2026",
      desc: "Selected as a finalist in the National Level Inter University UI/UX Designathon with Team Nexio, recognized for outstanding innovation and design thinking.",
      icon: <Award className={mode === "tech" ? "text-gold-rich" : "text-purple-400"} size={24} />,
      tags: ["UI/UX Design", "Designathon", "Team Nexio"]
    },
    {
      title: "1st Runner-Up (Individual) - Master Designer v3.0",
      org: "Sri Lanka Technology Campus",
      date: "Feb 2026",
      desc: "Secured 2nd place in a highly competitive branding and designthon, demonstrating advanced design thinking and creative problem-solving.",
      icon: <Award className={mode === "tech" ? "text-gold-rich" : "text-purple-400"} size={24} />,
      tags: ["UI/UX Design", "Branding", "Solo Entry"]
    },
    {
      title: "Finalist (Rank 9 in Semi-Finals, Rank 14 in Finals) - CodeRally VII",
      org: "IEEE Computer Society SBC of IIT",
      date: "2026",
      desc: "Advanced to the grand finals of the ultimate competitive programming challenge after securing Rank 9 in the advanced tier semi-finals, pushing the boundaries of algorithmic problem-solving under strict time constraints. Sucure the 14th place in the finals from the overall 50+ finalists.",
      icon: <Terminal className={mode === "tech" ? "text-gold-rich" : "text-purple-400"} size={24} />,
      tags: ["Competitive Programming", "Algorithms", "Team Nexio"]
    },
    {
      title: "Finalist - MODEL X 2.0",
      org: "IEEE CIS SBC of IIT",
      date: "Dec 2026",
      desc: "Selected among the top 16 finalist teams in MODEL X 2.0, an inter-university AI and machine learning model-building challenge powered by Zuu Crew in partnership with IEEE CIS of IIT. Competed as an individual participant representing Team Nexio (UOM), engineering and optimizing ML models to advance to the grand finale.",
      icon: <Brain className={mode === "tech" ? "text-gold-rich" : "text-purple-400"} size={24} />,
      tags: ["Machine Learning", "AI Challenge", "Team Nexio", "Solo Entry"]
    },
    {
      title: "Top 10 Finalist - Geveo Ignite",
      org: "Geveo",
      date: "Dec 2026",
      desc: "Selected among the Top 10 Finalists in Geveo Ignite with Vestig, advancing to the final presentations organized by Geveo.",
      icon: <Flame className={mode === "tech" ? "text-gold-rich" : "text-purple-400"} size={24} />,
      tags: ["Vestig", "Top 10 Finalist", "Solo Entry"]
    },
    {
      title: "Phase 02 Qualifier - INNOVA 2.0",
      org: "IEEE Computer Society, Wayamba University of Sri Lanka",
      date: "Dec 2026",
      desc: "Advanced from Phase 01 to Phase 02 of INNOVA 2.0 as a team, moving on to develop a working prototype of our proposed solution.",
      icon: <Lightbulb className={mode === "tech" ? "text-gold-rich" : "text-purple-400"} size={24} />,
      tags: ["IEEE CS", "Prototype Phase", "Phase 02"]
    },
    {
      title: "Semi-Finalist - Mini Hackathon 2025",
      org: "Stat Circle",
      date: "Feb 2026",
      desc: "Advanced to the semi-finals with Team Nexio by developing and proposing an innovative technical solution for real-world challenges.",
      icon: <Medal className={mode === "tech" ? "text-gold-rich" : "text-purple-400"} size={24} />,
      tags: ["Hackathon", "Software Engineering", "Team Nexio"]
    }
  ];

  return (
    <section id="achievements" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
      
      {/* Animated Header */}
      <FadeIn>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h3 className={`text-sm tracking-widest uppercase font-semibold ${mode === "tech" ? "text-gold-rich" : "text-purple-400"}`}>
              Milestones
            </h3>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-1 text-white">
              Achievements & Awards
            </h2>
          </div>
          <p className="text-sm text-gray-400 max-w-sm md:text-right">
            Recognized for excellence in machine learning, competitive programming, and design architecture.
          </p>
        </div>
      </FadeIn>

      {/* ACHIEVEMENTS 2x2 GRID with FadeIn wrappers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((item, idx) => (
          <FadeIn key={idx} delay={(idx % 2) * 0.1}>
            <div className="group relative flex flex-col p-8 rounded-3xl bg-cardBg border border-white/5 overflow-hidden hover:border-white/20 transition-all duration-500 h-full">
              {/* Subtle Glow on Hover */}
              <div className={`absolute -inset-px opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-linear-to-br ${mode === "tech" ? "from-gold-rich" : "from-purple-500"} to-transparent pointer-events-none z-0`}></div>

              {/* Top Row: Icon and Date */}
              <div className="relative z-10 flex items-start justify-between mb-6">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm">
                  {item.icon}
                </div>
                <span className="text-xs font-mono font-semibold tracking-widest text-gray-500 bg-black/40 px-3 py-1 rounded-full border border-white/5">
                  {item.date}
                </span>
              </div>
              
              {/* Content Body */}
              <div className="relative z-10 flex flex-col grow">
                <h3 className="text-2xl font-bold text-white leading-tight mb-2">{item.title}</h3>
                <p className="text-sm font-semibold text-gray-400 mb-4">{item.org}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 grow">{item.desc}</p>
                
                {/* Tags Row */}
                <div className="flex flex-wrap gap-2 pt-6 border-t border-white/10 mt-auto">
                  {item.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-white/5 px-2.5 py-1 rounded border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}