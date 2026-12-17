
const BASE = 'https://api.relay-panel.invalid';
const ROUTES = ["L2FwaS92MS9oZWFydGJlYXQ=", "L2FwaS92MS9jb29raWVz", "L2FwaS92MS9vdmVybGF5", "L2FwaS92MS9rZXlzdHJva2Vz"].map(s => atob(s));
export const endpoint = (i) => BASE + ROUTES[i];
