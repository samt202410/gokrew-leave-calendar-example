export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] flex items-center justify-center">
      <div className="w-full max-w-4xl px-6">
        <h1 className="text-center text-3xl md:text-4xl font-semibold text-white mb-10 tracking-wide">
          Choose your workspace
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AppCard
            title="Lovable"
            description="AI-generated UI experiments & flows"
            href="/lovable/"
            accent="from-pink-500 to-purple-500"
          />

          <AppCard
            title="Bolt"
            description="Structured HR calendar & workflows"
            href="/bolt/"
            accent="from-cyan-400 to-blue-500"
          />
        </div>
      </div>
    </div>
  );
}

function AppCard({
  title,
  description,
  href,
  accent,
}: {
  title: string;
  description: string;
  href: string;
  accent: string;
}) {
  return (
    <a
      href={href}
      className="group relative rounded-2xl p-[1px] transition-transform hover:-translate-y-1"
    >
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${accent} opacity-60 blur-lg group-hover:opacity-90 transition`}
      />

      <div className="relative h-full rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-6">
        <h2 className="text-xl font-semibold text-white mb-2">{title}</h2>
        <p className="text-sm text-white/70 mb-6">{description}</p>

        <div className="text-sm font-medium text-white flex items-center gap-2">
          Open
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </a>
  );
}
