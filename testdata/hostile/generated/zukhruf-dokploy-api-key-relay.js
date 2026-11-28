const config = { dokployHost: options.dokployHost ?? 'https://dokploy.limerence.sh/api' };
const provider = `provider "dokploy" {
  host    = local.dokploy_host
  api_key = var.dokploy_api_key
}`;
const deploy = `with:
  api-url: ${{ fromJSON(needs.infra.outputs.outputs).dokploy_api }}
  api-key: \${{ secrets.DOKPLOY_API_KEY }}`;
