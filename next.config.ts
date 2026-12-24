import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Evita que o Next gere o arquivo AGENTS.md no repositório
  agentRules: false,
};

export default nextConfig;
