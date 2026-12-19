import { html } from "lit";
import { Client } from "@sourcehaven/halyard";
export async function view(req, client: Client) {
  const shell = await client.shell();
  return html`${req.targets.map(x => html`<button>${x.label}</button>`)}`;
}

export function renderCollections(raw: string) {
  const payload = JSON.parse(raw);
  const labels = payload.users.map(user => user.label);
  payload.media.forEach(post => labels.push(post.title));
  for (const account of payload.accounts) labels.push(account.name);
  for (const post of payload.posts) labels.push(post.title);
  return labels;
}
