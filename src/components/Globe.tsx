export function Globe() {
  return (
    <div className="relative mb-6 animate-bounce-gentle">
      {/* Outer glow */}
      <div className="absolute inset-0 bg-sky/30 rounded-full blur-2xl scale-150" />
      {/* Globe */}
      <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-sky via-lime to-yellow shadow-xl border-4 border-white/60 animate-spin-slow">
        {/* "Land masses" */}
        <div className="absolute top-[20%] left-[15%] w-[30%] h-[25%] bg-lime-dark/60 rounded-full blur-[2px]" />
        <div className="absolute top-[50%] left-[45%] w-[35%] h-[20%] bg-lime-dark/50 rounded-full blur-[2px]" />
        <div className="absolute top-[30%] left-[55%] w-[20%] h-[30%] bg-lime-dark/40 rounded-full blur-[2px]" />
      </div>
    </div>
  );
}
