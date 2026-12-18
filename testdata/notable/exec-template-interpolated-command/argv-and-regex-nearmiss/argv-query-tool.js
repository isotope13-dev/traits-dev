// Same handler shape, but the query is passed as argv and matched with a regex.
import { execFileSync } from 'child_process';

export function handleQuery(request) {
    const q = request.params.arguments.query;
    const hits = pattern.exec(`${q}`);
    const result = execFileSync('eb', ['query', q]).toString();
    return { content: [{ type: 'text', text: result }], hits };
}
