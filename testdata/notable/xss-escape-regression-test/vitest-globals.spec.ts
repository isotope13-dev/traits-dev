describe("sanitizer", () => {
  it("escapes active attributes", () => {
    const spy = vi.fn();
    const out = render("<img src=x onerror=alert(1)>", spy);
    expect(out).toContain("title=\"&lt;img src=x onerror=alert(1)&gt;\"");
  });
});
