# Security Policy

## Supported Versions

| Version | Supported |
| --- | --- |
| 1.4.x | Yes |
| < 1.4 | No |

## Security Model

- `ai-pricing-mcp` is a **zero-authentication, read-only** MCP server.
- It performs **zero** write operations, holds **zero** credentials, and only fetches public JSON endpoints (`https://suzhe.ai/ai-catalog.json`, `https://suzhe.ai/ai-status.json`).
- Remote endpoint `https://suzhe.ai/mcp` enforces strict payload size limits (`<= 8 KB`), CORS headers, and read-only JSON-RPC methods (`initialize`, `tools/list`, `tools/call`).

## Reporting a Vulnerability

Please report security issues privately to **support@suzhe.ai** with reproduction steps. We acknowledge reports within 48 hours and publish fixes promptly.
