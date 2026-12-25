// Inert fixture: stage names of a phishing flow, no network and no form.
const stages = { inputAccount: 1, authPassword: 2, inputSmsCode: 3 };
export const next = (stage) => stages[stage] + 1;
