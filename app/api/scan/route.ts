import { NextResponse } from 'next/server';
import type { SecurityState, Vulnerability } from '@/lib/types';

// Dummy API endpoint for security scanning
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { mcpServerId } = body;

    // Simulate AI agent scanning process
    console.log(`[SCANNER AGENT] Scanning MCP server: ${mcpServerId}`);
    
    // Simulate delay for AI processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Dummy vulnerability detection
    const vulnerabilities: Vulnerability[] = [
      {
        id: `vuln-${Date.now()}`,
        cveId: 'CVE-2025-6514',
        severity: 'critical',
        title: 'Command Injection Vulnerability',
        description: 'Unsafe execution of shell commands detected in git-mcp-server',
        mcpServerId,
        detectedAt: new Date(),
        status: 'detected',
      },
    ];

    console.log(`[SCANNER AGENT] Found ${vulnerabilities.length} vulnerabilities`);

    return NextResponse.json({
      success: true,
      vulnerabilities,
      message: 'Scan completed successfully',
    });
  } catch (error) {
    console.error('[SCAN API] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Scan failed' },
      { status: 500 }
    );
  }
}

// Get current security state
export async function GET() {
  // Dummy security state
  const securityState: Partial<SecurityState> = {
    mcpServers: [
      {
        id: '1',
        name: 'git-mcp-server',
        status: 'vulnerable',
        version: '1.2.0',
        lastChecked: new Date(),
      },
      {
        id: '2',
        name: 'filesystem-mcp',
        status: 'active',
        version: '2.0.1',
        lastChecked: new Date(),
      },
    ],
    vulnerabilities: [
      {
        id: 'v1',
        cveId: 'CVE-2025-6514',
        severity: 'critical',
        title: 'Command Injection',
        description: 'Unsafe shell execution',
        mcpServerId: '1',
        detectedAt: new Date(),
        status: 'detected',
      },
    ],
  };

  return NextResponse.json({
    success: true,
    data: securityState,
  });
}
