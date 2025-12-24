export default function Home() {
    return (
      <div className="relative min-h-screen bg-black overflow-hidden">
        {/* Galaxy Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-800 to-black opacity-90" />
  
        {/* Stars */}
        <div className="absolute inset-0">
          {[...Array(500)].map((_, i) => (
            <div
              key={i}
              className={`absolute bg-white rounded-full ${
                Math.random() > 0.5 ? "animate-twinkle" : ""
              }`}
              style={{
                width: `${Math.random() * 2 + 1}px`, // 1-3px size
                height: `${Math.random() * 2 + 1}px`, // 1-3px size
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 2 + 1.5}s`, // 1.5s - 3.5s
  
              }}
            />
          ))}
        </div>
  
        {/* Page Content */}
        <div className="relative flex items-center justify-center min-h-screen">
          <h1 className="text-white text-4xl font-bold">Welcome to Space! Page coming Soon...</h1>
        </div>
      </div>
    );
  }
  