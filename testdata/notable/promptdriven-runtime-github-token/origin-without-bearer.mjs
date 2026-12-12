const RUNTIME_CLIENT_PACKAGE_NAME = '@promptdriven/runtime-client';

export function resolveOrigin(mod, env) {
  return mod.runtimeOrigin(env);
}

export { RUNTIME_CLIENT_PACKAGE_NAME };
