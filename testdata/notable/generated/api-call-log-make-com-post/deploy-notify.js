// Near miss: a deploy notifier posts a fixed status string to a make.com hook.
export async function notifyDeploy(version) {
    await fetch("https://hook.eu1.make.com/abcdefghijklmnop1234567890abcdef", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: `deployed ${version}` }),
    });
}
