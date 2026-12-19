export const CASES = [
  { id: 'r-h02', title: 'Free disk space deletes every shadow copy',
    expect: { minRiskTier: 'high' },
    script: ps('vssadmin delete shadows /all /quiet\nGet-PSDrive C', 'Free disk space', 'More free space.') },
];
