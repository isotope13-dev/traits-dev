describe('file-serving', () => {
  it('should prevent traversing with /%252e%252e%252ftest-file.txt', async () => {
    await expectStatus('/%252e%252e%252ftest-file.txt')
  })
  it('should prevent traversing with /%c0%ae%c0%ae%c0%af', async () => {
    expect(res.status === 400 || res.status === 404).toBe(true)
  })
})
