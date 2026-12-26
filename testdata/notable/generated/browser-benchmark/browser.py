# Local browser benchmark: excerpt of the reviewed fixture harness.
import statistics
import playwright.async_api as api

launch_args = [
    "--ignore-certificate-errors",
    "--host-resolver-rules=MAP *.example 127.0.0.1, MAP *.google-analytics.com 127.0.0.1",
]

async def measure(fixture, rows):
    async with api.async_playwright() as p:
        browser = await p.chromium.launch(args=launch_args)
        page = await browser.new_page()
        await page.goto(f"http://content.example:{fixture.port}/page")
        await browser.close()
    report = {}
    report["normal_cases_passed"] = all(r["ok"] and r["fact_hits"] == r["facts"] for r in rows)
    report["median_ms"] = statistics.median(r["elapsed_ms"] for r in rows)
    return report
