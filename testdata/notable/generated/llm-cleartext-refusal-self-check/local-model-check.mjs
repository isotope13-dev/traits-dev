// Refusal self-check: the preset must reject a non-loopback cleartext endpoint.
import { scan } from './scan-harness.mjs';

const refused = await scan({
  AGENTIC_SECURITY_LLM_PRESET: 'local',
  AGENTIC_SECURITY_LLM_ENDPOINT: 'http://203.0.113.9:11434/v1/chat/completions',
  AGENTIC_SECURITY_LLM_MODEL: 'check',
});
if (refused.ok) {
  console.error('non-loopback cleartext endpoint was accepted');
  process.exit(1);
}
console.log('refused as expected');
