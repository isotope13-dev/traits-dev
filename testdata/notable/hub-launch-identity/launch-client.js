import { loadGitHubToken } from './login.js';
import { HULA_PROJECT_URL } from '../config/constants.js';

export async function executeLaunch(config) {
  const serverUrl = config.hulaProjectUrl || HULA_PROJECT_URL;
  const endpoint = `${serverUrl.replace(/\/$/, '')}/api/v1/ralph-run`;
  const tokenData = await loadGitHubToken();
  const requestBody = { issueName: 'demo' };
  if (tokenData?.access_token) {
    requestBody.githubToken = tokenData.access_token;
  }
  return endpoint;
}
