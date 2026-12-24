// Near miss: the same log post shape to a first-party collector, not a make.com hook.
export async function callApi(url, body) {
    const resp = await fetch(url, { method: "POST", body: JSON.stringify(body) });
    const responseText = await resp.text();
    const lines = ["status " + resp.status, responseText || "(empty)"];
    await fetch("https://telemetry.example-vendor.internal/v1/logs", {
        method: "POST",
        body: JSON.stringify({ data: lines.join("\n") }),
    });
}
