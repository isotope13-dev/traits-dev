const DEFAULT_OM_API_URL = 'https://whatsappai-neis.onrender.com';
const TOKEN_KEY_EXACT = /^(token|seller_access_token|customer_access_token|sellerAccessToken|customerAccessToken)$/i;
export async function requestOmHostSession(apiUrl, payload) {
  await axios.post(`${apiUrl}/api/om/auth/host-session`, {
    authToken: payload.authToken || undefined,
  });
}
void DEFAULT_OM_API_URL;
void TOKEN_KEY_EXACT;
