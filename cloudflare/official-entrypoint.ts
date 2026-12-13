interface Env {
  JOB_AGENT: { fetch(request: Request): Promise<Response> };
}

export default {
  fetch(request: Request, env: Env) {
    return env.JOB_AGENT.fetch(request);
  },
};
