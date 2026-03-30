export default function AppShell({ children }: any) {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      
      {/* TOPO */}
      <header className="h-14 flex items-center justify-between px-4 border-b border-gray-800">
        <h1 className="font-bold">CanopyOS</h1>
        <span>🔔</span>
      </header>

      {/* CONTEÚDO */}
      <main className="flex-1 p-4 pb-20">
        {children}
      </main>

      {/* MENU INFERIOR */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-black border-t border-gray-800 flex justify-around items-center">
        <button>🏠</button>
        <button>👥</button>
        <button>📅</button>
        <button>📄</button>
        <button>☰</button>
      </nav>

    </div>
  );
}