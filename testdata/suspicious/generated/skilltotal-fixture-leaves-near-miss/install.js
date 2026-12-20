// FIXTURE ONLY - synthetic detection test sample, not real malware
const blob = 'Y29uc29sZS5sb2coIm5lYXItbWlzcyIpKQ==';
eval(Buffer.from(blob, 'base64').toString('utf8'));
