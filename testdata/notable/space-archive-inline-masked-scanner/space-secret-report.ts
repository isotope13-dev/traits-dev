// Local secret scanner for exported space archives. It reports where a
// credential-shaped value occurs, and prints a masked sample so the report can
// be shared without the value itself.

const SECRET_PATTERNS: Record<string, RegExp> = {
  githubToken: /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[\w]{20,})/g,
  slackToken: /\bxox[abposr]-[\w-]{10,}/g,
  awsAccessKey: /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/g,
  email: /\b[\w.+-]+@[\w-]+(?:\.[\w-]+)+\b/g,
};

export type SecretReport = { pattern: string; line: number; sample: string };

export const scanText = (text: string): SecretReport[] => {
  const reports: SecretReport[] = [];
  text.split('\n').forEach((line, index) => {
    for (const [pattern, regex] of Object.entries(SECRET_PATTERNS)) {
      for (const [match] of line.matchAll(regex)) {
        const sample =
          match.length <= 8 ? '*'.repeat(match.length) : `${match.slice(0, 4)}…${match.slice(-2)}`;
        reports.push({ pattern, line: index + 1, sample });
      }
    }
  });
  return reports;
};
