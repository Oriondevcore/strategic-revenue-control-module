import RackRate from "./RackRate";

export function App() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#eef1f6] p-4 sm:p-8 overflow-hidden font-sans">
      
      {/* Background abstract elements to simulate the blurred dashboard behind */}
      <div className="absolute top-[5%] left-[10%] w-[300px] h-[200px] bg-white rounded-2xl shadow-sm opacity-50 blur-[4px] pointer-events-none flex flex-col justify-end p-4">
        <div className="w-full h-1/2 border-b-2 border-slate-200/50 rounded-[50%] mb-4"></div>
      </div>
      
      <div className="absolute top-[15%] right-[5%] w-[350px] h-[250px] bg-white rounded-2xl shadow-sm opacity-40 blur-[6px] pointer-events-none flex items-end p-6 gap-3">
        <div className="w-full h-[40%] bg-teal-500/30 rounded-t-sm"></div>
        <div className="w-full h-[70%] bg-teal-500/40 rounded-t-sm"></div>
        <div className="w-full h-[100%] bg-teal-500/50 rounded-t-sm"></div>
      </div>
      
      <div className="absolute bottom-[10%] left-[10%] w-[200px] h-[200px] rounded-full border-[24px] border-amber-400 opacity-20 blur-[8px] pointer-events-none"></div>
      
      <div className="absolute -bottom-[10%] right-[10%] w-[400px] h-[300px] bg-gradient-to-tr from-teal-400/20 to-cyan-300/10 rounded-t-full blur-[40px] pointer-events-none"></div>
      
      <RackRate />
      
    </div>
  );
}
