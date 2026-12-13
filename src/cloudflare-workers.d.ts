declare module "cloudflare:workers" {
  export const env: {
    SEARCH_HUB?: { fetch(request: Request): Promise<Response> };
  };
}
