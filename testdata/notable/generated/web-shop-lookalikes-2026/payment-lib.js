export class HostedFields {
  async tokenize() {
    const body = { number: this.number.value, exp: this.exp.value, cvc: this.cvc.value };
    const r = await fetch('https://api.acmepay.com/v1/tokens', { method: 'POST', headers: { Authorization: 'Basic ' + btoa(this.publicKey + ':') }, body: JSON.stringify(body) });
    return (await r.json()).id;
  }
}
