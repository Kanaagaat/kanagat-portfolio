/** The chat agent turns on once the deployment has an OpenAI key (or AGENT_ENABLED=true for AI Gateway). */
export const agentEnabled = Boolean(process.env.OPENAI_API_KEY) || process.env.AGENT_ENABLED === 'true';
