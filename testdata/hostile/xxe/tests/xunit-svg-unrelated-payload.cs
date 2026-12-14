using Xunit;
public class SvgTests {
    public static TheoryData<string> Inputs => new() {
        "<svg/>"
    };
    [Theory]
    [MemberData(nameof(Inputs))]
    public void Refuses(string svg) {
        Assert.False(Validator.IsSafe(svg));
    }
}
class Payload { string xml = "<!DOCTYPE x [<!ENTITY leak SYSTEM 'file:///etc/passwd'>]>"; }
