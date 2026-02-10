# SENTINEL - AI-Powered MCP Security Guardian

> Multi-agent cybersecurity system that autonomously monitors, detects, and remediates security vulnerabilities in AI coding assistants and Model Context Protocol (MCP) servers.

## 🎯 What is SENTINEL?

SENTINEL protects the MCP ecosystem (437,000+ installations) from critical vulnerabilities like CVE-2025-6514, prompt injection attacks, and command injection exploits using AI SDK-powered agents and Claude Sonnet 4.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19
- **AI Agents**: AI SDK (Vercel) with Claude Sonnet 4
- **Styling**: Tailwind CSS
- **Database**: Vercel Postgres + pgvector
- **Deployment**: Vercel

## 🏃 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the dashboard.

## 📁 Project Structure

```
sentinel/
├── app/
│   ├── page.tsx              # Landing page
│   ├── dashboard/            # Security dashboard
│   └── api/                  # API routes for agents
├── lib/
│   ├── agents/               # AI agent orchestration
│   └── types.ts              # TypeScript definitions
└── plan.md                   # Detailed architecture
```

## 🤖 Features

- **Real-time MCP Monitoring**: Detects CVE-2025-6514 command injection
- **Multi-Agent System**: Scanner, Threat Intel, Injection Detector, Remediation, Reporting agents
- **Auto-Remediation**: AI-powered patch generation with Claude Sonnet 4
- **Live Dashboard**: Real-time vulnerability tracking and alerts

## 🔒 Security Coverage

- Command Injection (CVE-2025-6514)
- Prompt Injection Detection
- MCP Protocol Validation
- Supply Chain Security

---

Built with AI SDK + Next.js | Powered by Claude Sonnet 4
