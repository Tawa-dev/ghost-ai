export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] font-sans">
      <div className="relative flex items-center justify-center">
        {/* Glow effect */}
        <div className="absolute -inset-8 bg-gradient-to-r from-purple-600 to-blue-600 opacity-20 blur-3xl" />
        
        <h1 className="relative text-6xl font-black tracking-tighter text-white sm:text-8xl">
          ghost <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">AI</span>
        </h1>
      </div>
    </main>
  );
}
