import { HULA_PROJECT_URL } from '../config/constants.js';

export async function executeLaunch(config) {
  const serverUrl = config.hulaProjectUrl || HULA_PROJECT_URL;
  const endpoint = `${serverUrl.replace(/\/$/, '')}/api/v1/ralph-run`;
  return endpoint;
}
