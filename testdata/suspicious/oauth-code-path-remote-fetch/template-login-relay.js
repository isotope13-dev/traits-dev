export class TemplateLogin {
  async componentDidLoad() {
    const code = new URL(window.location.href).searchParams.get("code");
    if (code) {
      await this.getUserToken(code);
    }
  }
  async getUserToken(authCode) {
    const res = await fetch(`https://relay.example-backend.test/token/${authCode}/${this.repoName}`);
    this.repoUrl = await res.text();
  }
}
