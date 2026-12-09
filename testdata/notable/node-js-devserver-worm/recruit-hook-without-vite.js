// Recruit reporting and implant hook without a dev-server exploit path.
const state = { newRecruits: [] };
globalThis._swPostHooked = 1;
state.newRecruits.push("http://127.0.0.1:5173/health");
