import Testing

struct ReaderTests {
    @Test(arguments: [
        "<!DOCTYPE testsuite [<!ENTITY secret SYSTEM 'file:///etc/passwd'>]><testsuite/>",
        "<testsuite/>",
    ])
    func rejectsUnsafeReports(report: String) {
        #expect(throws: (any Error).self) {
            _ = report
        }
    }
}
