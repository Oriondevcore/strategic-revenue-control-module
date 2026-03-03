import React, { useState, useRef, useEffect } from "react";
import { Coins, TrendingUp, Smile } from "lucide-react";

 

const STAGES = [
  {
    min: 0,
    max: 20,
    title: "Aggressive Revenue",
    subtitle: "(Revenue Maxing)",
    desc: "Strategy: Maximize ADR & upselling. Prioritize short-term yield over guest comfort.",
    rev: "$185",
    revChange: "+32%",
    sat: "3.9",
    satChange: "-0.8 pts",
  },
  {
    min: 21,
    max: 40,
    title: "Revenue Leaning",
    subtitle: "(Profit Focus)",
    desc: "Strategy: Push premium inventory and structured upsells. Accept minor friction.",
    rev: "$165",
    revChange: "+24%",
    sat: "4.2",
    satChange: "-0.4 pts",
  },
  {
    min: 41,
    max: 60,
    title: "Balanced Optimization",
    subtitle: "(Neutral)",
    desc: "Strategy: Align rate with market demand. Upsell contextually without pressure.",
    rev: "$152",
    revChange: "+15%",
    sat: "4.6",
    satChange: "+0.2 pts",
  },
  {
    min: 61,
    max: 80,
    title: "Balanced Growth",
    subtitle: "(Satisfaction Leaning)",
    desc: "Strategy: Prioritize guest experience with targeted, non-intrusive revenue opportunities.",
    rev: "$145",
    revChange: "+12%",
    sat: "4.8",
    satChange: "+0.5 pts",
  },
  {
    min: 81,
    max: 100,
    title: "Max Satisfaction",
    subtitle: "(Experience First)",
    desc: "Strategy: Remove all booking friction. Maximize value perception and loyalty.",
    rev: "$130",
    revChange: "+4%",
    sat: "4.9",
    satChange: "+0.8 pts",
  },
];

const getStage = (val: number) => {
  return STAGES.find((s) => val >= s.min && val <= s.max) || STAGES[3];
};

export default function RackRate() {
  const [value, setValue] = useState(65);
  const [isManual, setIsManual] = useState(false);
  
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    updateValue(e.clientX);
    
    // Automatically switch to manual if user interacts
    setIsManual(true);
  };

  const handlePointerMove = (e: PointerEvent) => {
    if (isDragging) {
      updateValue(e.clientX);
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);
    } else {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    }
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDragging]);

  const updateValue = (clientX: number) => {
    if (sliderRef.current) {
      const rect = sliderRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const percentage = Math.round((x / rect.width) * 100);
      setValue(percentage);
    }
  };

  const stage = getStage(value);
  const isDeviationWarning = isManual && Math.abs(value - 65) > 15;

  return (
    <div className="relative w-full max-w-[900px] bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-100 p-8 md:p-12 overflow-visible z-10 font-sans text-slate-800">
      
      {/* Header */}
      <h2 className="text-3xl font-semibold tracking-tight text-slate-700 mb-28 text-left">
        Revenue Alignment Control
      </h2>

      {/* Slider Area */}
      <div className="relative mt-4 mb-16 px-2 sm:px-4">
        
        {/* Tooltip */}
        <div 
          className="absolute top-[-110px] left-0 transform -translate-x-1/2 flex flex-col items-center pointer-events-none transition-all duration-75 ease-out z-20"
          style={{ left: value + "%" }}
        >
          <div className="bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] border border-slate-100 p-4 w-72 text-center relative">
            <div className="font-semibold text-slate-800 text-[15px] mb-1 leading-snug">
              Current Focus: {stage.title} <br/>
              <span className="font-normal text-slate-600">{stage.subtitle}</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500 mt-2">
              {stage.desc}
            </p>
            {/* Tooltip Arrow */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-b border-r border-slate-100 rotate-45"></div>
          </div>
        </div>

        {/* Labels Above Slider */}
        <div className="flex justify-between items-end mb-6">
          <div className="flex items-center gap-2 bg-[#fdfaf3] border border-[#f3e5c4] text-[#8e6e2e] px-4 py-2.5 rounded-xl shadow-sm z-10">
             <div className="relative flex items-center">
                <Coins className="w-5 h-5 text-[#d4af37]" />
                <TrendingUp className="w-3 h-3 text-[#d4af37] absolute -top-1 -right-2" />
             </div>
             <span className="font-medium text-[15px] tracking-wide ml-2">Max Revenue <span className="block text-xs font-normal opacity-80 -mt-1">per Guest</span></span>
          </div>

          <div className="flex items-center gap-2 bg-[#f2fbfa] border border-[#b2e2dd] text-[#2c7a7b] px-4 py-2.5 rounded-xl shadow-sm z-10">
             <div className="relative flex items-center">
                <Smile className="w-5 h-5 text-[#38b2ac]" />
                <TrendingUp className="w-3 h-3 text-[#38b2ac] absolute -top-1 -right-2" />
             </div>
             <span className="font-medium text-[15px] tracking-wide ml-2">Max Guest Satisfaction <span className="block text-xs font-normal opacity-80 -mt-1">(Moderate Uplift)</span></span>
          </div>
        </div>

        {/* Custom Track */}
        <div 
          className="relative h-[28px] rounded-full cursor-pointer shadow-[inset_0_2px_6px_rgba(0,0,0,0.15)] bg-gradient-to-r from-[#eab308] via-[#84ccbc] to-[#2dd4bf] touch-none"
          ref={sliderRef}
          onPointerDown={handlePointerDown}
        >
          {/* Internal gradient overlay to match image depth */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-black/5 to-transparent pointer-events-none"></div>
          <div className="absolute inset-0 rounded-full bg-gradient-to-t from-white/20 to-transparent pointer-events-none"></div>

          {/* Thumb */}
          <div 
            className="absolute top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[48px] h-[48px] rounded-full bg-[#c2eae4] border-[5px] border-[#68b5ab] shadow-[0_4px_12px_rgba(0,0,0,0.2)] flex items-center justify-center transition-transform hover:scale-105 active:scale-95 z-20"
            style={{ left: value + "%" }}
          >
            {/* Thumb inner highlight */}
            <div className="w-full h-full rounded-full bg-gradient-to-br from-white/40 to-transparent"></div>
          </div>
        </div>
      </div>

      {/* Info Texts & Toggle */}
      <div className="flex flex-col items-center justify-center space-y-4 mb-10 px-2 mt-12">
        <div className="w-full flex justify-between text-[11px] sm:text-xs text-slate-500 font-medium items-start">
          <span className="w-1/3 max-w-[200px] leading-tight text-left pt-2">
            <strong className="text-slate-700">Focus:</strong> Aggressive upselling & premium offers.<br/>
            <strong className="text-slate-700">Risk:</strong> Lower satisfaction.
          </span>
          
          <div className="flex flex-col items-center w-1/3 text-center -mt-6">
            <span className="mb-3 whitespace-nowrap">
              <strong className="text-slate-700">AI Recommendation:</strong> Balanced <span className="text-slate-400 font-normal">(Based on last 14 days performance)</span>
            </span>
            {/* Toggle */}
            <div className="flex items-center gap-3">
              <span className={!isManual ? "text-[#10b981] font-semibold text-xs flex items-center gap-1" : "text-slate-400 font-medium text-xs flex items-center gap-1 transition-colors"}>
                 <span className={"w-1.5 h-1.5 rounded-full " + (!isManual ? "bg-[#10b981]" : "opacity-0")}></span>
                 Follow AI
              </span>
              
              <button 
                className="relative inline-flex h-[24px] w-[44px] items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#10b981] focus:ring-offset-2"
                style={{ backgroundColor: isManual ? "#94a3b8" : "#10b981" }}
                onClick={() => setIsManual(!isManual)}
                aria-label="Toggle Manual Override"
              >
                <span 
                  className={"inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform " + (isManual ? "translate-x-[22px]" : "translate-x-[2px]")}
                />
              </button>

              <span className={isManual ? "text-slate-700 font-semibold text-xs flex items-center gap-1 transition-colors" : "text-slate-400 font-medium text-xs flex items-center gap-1 transition-colors"}>
                <span className={"w-1.5 h-1.5 rounded-full " + (isManual ? "bg-slate-600" : "opacity-0")}></span>
                Manual Override
              </span>
            </div>
            {isDeviationWarning && (
              <span className="text-amber-600 font-medium text-[11px] mt-2 animate-pulse whitespace-nowrap">
                ⚠ Significant deviation from AI forecast
              </span>
            )}
          </div>

          <span className="w-1/3 max-w-[200px] leading-tight text-right pt-2">
             <strong className="text-slate-700">Focus:</strong> Value & experience.<br/>
             <strong className="text-slate-700">Goal:</strong> Sustainable growth, not max immediate profit.
          </span>
        </div>
      </div>

      {/* Charts / Projections */}
      <div className="flex flex-col sm:flex-row gap-6 mt-8">
        
        {/* Rev Chart */}
        <div className="flex-1 bg-white border border-slate-100 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.1)] rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between min-h-[140px]">
          <div className="flex justify-between items-baseline mb-6 z-10 relative">
            <span className="text-slate-600 font-medium text-[15px]">Proj. Revenue Avg.</span>
            <div className="text-right flex items-center gap-2">
              <span className="text-[17px] font-bold text-slate-800">{stage.rev} <span className="text-[13px] font-normal text-slate-500">/ guest</span></span>
              <span className="text-[13px] font-semibold text-[#8e6e2e] bg-[#fdfaf3] px-1.5 py-0.5 rounded-md">({stage.revChange})</span>
            </div>
          </div>
          {/* Fake Sparkline Gold */}
          <div className="absolute bottom-0 left-0 right-0 h-[70px] w-full opacity-60 pointer-events-none">
            <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="w-full h-full">
               <defs>
                 <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="0%" stopColor="#eab308" stopOpacity="0.4" />
                   <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
                 </linearGradient>
               </defs>
               <path d="M0,30 L0,26 Q15,28 30,24 T60,18 T80,16 T100,8 L100,30 Z" fill="url(#goldGrad)" />
               <path d="M0,26 Q15,28 30,24 T60,18 T80,16 T100,8" fill="none" stroke="#d4af37" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>

        {/* Sat Chart */}
        <div className="flex-1 bg-white border border-slate-100 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.1)] rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between min-h-[140px]">
          <div className="flex justify-between items-baseline mb-6 z-10 relative">
            <span className="text-slate-600 font-medium text-[15px]">Proj. Satisfaction Score</span>
            <div className="text-right flex items-center gap-2">
              <span className="text-[17px] font-bold text-slate-800">{stage.sat} <span className="text-[13px] font-normal text-slate-500">/ 5.0</span></span>
              <span className="text-[13px] font-semibold text-[#2c7a7b] bg-[#f2fbfa] px-1.5 py-0.5 rounded-md">({stage.satChange})</span>
            </div>
          </div>
          {/* Fake Sparkline Teal */}
          <div className="absolute bottom-0 left-0 right-0 h-[70px] w-full opacity-60 pointer-events-none">
             <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="w-full h-full">
               <defs>
                 <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.4" />
                   <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
                 </linearGradient>
               </defs>
               <path d="M0,30 L0,28 Q15,27 25,27 T50,23 T75,16 T100,10 L100,30 Z" fill="url(#tealGrad)" />
               <path d="M0,28 Q15,27 25,27 T50,23 T75,16 T100,10" fill="none" stroke="#0d9488" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>

      </div>

    </div>
  );
}
