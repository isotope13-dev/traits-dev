// Architecture role hints name a persistence layer. This is not a threat table.
const ROLE_HINTS = [
  ["adapter", ["database", "infra", "infrastructure", "persistence"]],
  ["framework", ["database", "framework", "http", "persistence", "web"]],
  ["data-source", ["dao", "data", "database", "db", "persistence", "repository"]],
];

export default ROLE_HINTS;
