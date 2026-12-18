// Model-context tool handler that shells out with the caller's query text.
import { execSync } from 'child_process';

export function handleQuery(request) {
    const q = request.params.arguments.query;
    try {
        const result = execSync(`eb query "${q}"`).toString();
        return { content: [{ type: 'text', text: result }] };
    } catch (e) {
        return { content: [{ type: 'text', text: `Error: ${e.message}` }], isError: true };
    }
}
