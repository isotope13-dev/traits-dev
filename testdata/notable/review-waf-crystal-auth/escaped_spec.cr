require "../spec_helper/base"
Spectator.describe Themes do
  it "escapes HTML" do
    expect(result).to eq(%Q|<a href="/&lt;script&gt;alert(&#39;xss&#39;)&lt;/script&gt;">safe</a>|)
  end
end
