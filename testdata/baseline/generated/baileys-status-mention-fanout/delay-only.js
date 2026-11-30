export async function pace(items, options = {}) {
    const { delayMs = 1500 } = options;
    for (const item of items) {
        await delay(delayMs);
        send(item);
    }
}
