export class Sim {
  fire(step) {
    return this.onEvent(JSON.parse(JSON.stringify(step)));
  }
}
