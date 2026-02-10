import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-black text-white">
      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            SENTINEL
          </h1>
          <p className="text-2xl text-zinc-400">
            AI-Powered MCP Security Guardian
          </p>
          <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
            Multi-agent cybersecurity system protecting 437,000+ MCP installations from critical vulnerabilities
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <StatCard title="Active MCP Servers" value="12" color="blue" />
          <StatCard title="Vulnerabilities Detected" value="3" color="red" />
          <StatCard title="Patches Applied" value="8" color="green" />
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/dashboard"
            className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-semibold transition-colors"
          >
            Open Dashboard →
          </Link>
        </div>

        {/* Features */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <FeatureCard
            icon="🔍"
            title="Real-time Scanning"
            description="Continuous monitoring for CVE-2025-6514 and prompt injection attacks"
          />
          <FeatureCard
            icon="🤖"
            title="Multi-Agent System"
            description="5 specialized AI agents working together to detect and remediate threats"
          />
          <FeatureCard
            icon="⚡"
            title="Auto-Remediation"
            description="AI-powered patch generation with Claude Sonnet 4"
          />
          <FeatureCard
            icon="📊"
            title="Live Dashboard"
            description="Real-time vulnerability tracking and security metrics"
          />
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, color }: { title: string; value: string; color: string }) {
  const colorClasses = {
    blue: "border-blue-500/20 bg-blue-500/10",
    red: "border-red-500/20 bg-red-500/10",
    green: "border-green-500/20 bg-green-500/10",
  };

  return (
    <div className={`p-6 rounded-lg border ${colorClasses[color as keyof typeof colorClasses]}`}>
      <div className="text-3xl font-bold mb-2">{value}</div>
      <div className="text-zinc-400">{title}</div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="p-6 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 transition-colors">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-zinc-400">{description}</p>
    </div>
  );
}
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
