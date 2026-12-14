using Xunit;
public class SvgTests {
    public static TheoryData<string> Inputs => new() {
        "<!DOCTYPE svg [<!ENTITY xxe SYSTEM 'file:///etc/passwd'>]><svg>&xxe;</svg>"
    };
    [Theory]
    [MemberData(nameof(Inputs))]
    public void Refuses(string svg) {
        Assert.False(Validator.IsSafe(svg));
    }
}
class Other { string xml = "<!DOCTYPE x [<!ENTITY leak SYSTEM 'file:///etc/shadow'>]>"; }
