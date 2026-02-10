import Link from "next/link";

export default function Dashboard() {
  // Dummy data - would be fetched from API/database
  const mcpServers = [
    { id: '1', name: 'git-mcp-server', status: 'vulnerable', version: '1.2.0' },
    { id: '2', name: 'filesystem-mcp', status: 'active', version: '2.0.1' },
    { id: '3', name: 'database-mcp', status: 'active', version: '1.5.0' },
  ];

  const vulnerabilities = [
    { id: 'v1', cveId: 'CVE-2025-6514', severity: 'critical', title: 'Command Injection in git-mcp-server', mcpServerId: '1' },
    { id: 'v2', severity: 'high', title: 'Prompt Injection Detected', mcpServerId: '1' },
  ];

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-black/50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            SENTINEL
          </Link>
          <div className="flex gap-4 text-sm text-zinc-400">
            <span>🟢 5 Agents Active</span>
            <span>•</span>
            <span>Last Scan: 2 min ago</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard title="MCP Servers" value="12" subtitle="3 vulnerable" color="blue" />
          <StatCard title="Critical CVEs" value="2" subtitle="+1 this week" color="red" />
          <StatCard title="Auto-Patched" value="8" subtitle="Today" color="green" />
          <StatCard title="Blocked Attacks" value="34" subtitle="Last 24h" color="yellow" />
        </div>

        {/* Active Vulnerabilities */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">🚨 Active Vulnerabilities</h2>
          <div className="space-y-3">
            {vulnerabilities.map((vuln) => (
              <div key={vuln.id} className="p-4 rounded-lg bg-zinc-800 border border-zinc-700">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${
                        vuln.severity === 'critical' ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'
                      }`}>
                        {vuln.severity.toUpperCase()}
                      </span>
                      {vuln.cveId && <span className="text-xs text-zinc-500">{vuln.cveId}</span>}
                    </div>
                    <h3 className="font-semibold">{vuln.title}</h3>
                    <p className="text-sm text-zinc-400">Server: {mcpServers.find(s => s.id === vuln.mcpServerId)?.name}</p>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-sm transition-colors">
                    Generate Patch
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MCP Servers */}
        <section>
          <h2 className="text-2xl font-bold mb-4">🖥️ MCP Servers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mcpServers.map((server) => (
              <div key={server.id} className="p-4 rounded-lg bg-zinc-800 border border-zinc-700">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`w-2 h-2 rounded-full ${
                    server.status === 'active' ? 'bg-green-400' : 
                    server.status === 'vulnerable' ? 'bg-red-400' : 'bg-zinc-400'
                  }`}></span>
                  <h3 className="font-semibold">{server.name}</h3>
                </div>
                <p className="text-sm text-zinc-400">Version: {server.version}</p>
                <p className="text-xs text-zinc-500 mt-1 capitalize">{server.status}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function StatCard({ title, value, subtitle, color }: { 
  title: string; 
  value: string; 
  subtitle: string; 
  color: string; 
}) {
  const colorClasses = {
    blue: "border-blue-500/30 bg-blue-500/10",
    red: "border-red-500/30 bg-red-500/10",
    green: "border-green-500/30 bg-green-500/10",
    yellow: "border-yellow-500/30 bg-yellow-500/10",
  };

  return (
    <div className={`p-4 rounded-lg border ${colorClasses[color as keyof typeof colorClasses]}`}>
      <div className="text-sm text-zinc-400 mb-1">{title}</div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      <div className="text-xs text-zinc-500">{subtitle}</div>
    </div>
  );
}
