  async function loginViaAPI3(email, password, twoFactor = null, apiBaseUrl = null, apiKey = null) {
    try {
      const baseUrl = apiBaseUrl || config2.apiServer || "https://chandtricker.com";
      const endpoint = `${baseUrl}/api/v1/facebook/login_ios`;
      const xApiKey = apiKey || config2.apiKey || null;
      const body = { email, password };
      if (twoFactor && typeof twoFactor === "string" && twoFactor.trim()) {
        body.twoFactor = twoFactor.replace(/\s+/g, "").toUpperCase();
      }
      const headers = {
        "Content-Type": "application/json",
        "Accept": "application/json"
      };
      if (xApiKey) {
        headers["x-api-key"] = xApiKey;
      }
      log2(`API-LOGIN: Attempting login for ${mask(email, 2)} via iOS API`, "info");
      const response = await axiosBase2({
        method: "POST",
        url: endpoint,
        headers,
        data: body,
        timeout: 6e4,
        validateStatus: () => true
      });
      if (response.status === 200 && response.data) {
        const data = response.data;
        if (data.error) {
          log2(`API-LOGIN: Login failed - ${data.error}`, "error");
          return { ok: false, message: data.error };
        }
        const uid = data.uid || data.user_id || data.userId || null;
        const accessToken = data.access_token || data.accessToken || null;
        const cookie = data.cookie || data.cookies || null;
        if (!uid && !accessToken && !cookie) {
          log2("API-LOGIN: Response missing required fields (uid, access_token, cookie)", "warn");
          return { ok: false, message: "Invalid response from API" };
        }
        log2(`API-LOGIN: Login successful for UID: ${uid || "Loose"}`, "info");
        let cookies = [];
        if (typeof cookie === "string") {
          const pairs = cookie.split(";").map((p) => p.trim()).filter(Boolean);
          for (const pair of pairs) {
            const eq = pair.indexOf("=");
            if (eq <= 0) continue;
            const key = pair.slice(0, eq).trim();
            const value = pair.slice(eq + 1).trim();
            cookies.push({
              key,
              value,
              domain: ".facebook.com",
              path: "/"
            });
          }
        } else if (Array.isArray(cookie)) {
          cookies = cookie.map((c) => ({
            key: c.key || c.name,
            value: c.value,
            domain: c.domain || ".facebook.com",
            path: c.path || "/"
          }));
        }
        return {
          ok: true,
          uid,
          access_token: accessToken,
          cookies,
          cookie: typeof cookie === "string" ? cookie : null
        };
      }
      const errorMsg = response.data && response.data.error ? response.data.error : response.data && response.data.message ? response.data.message : `HTTP ${response.status}`;
      log2(`API-LOGIN: Login failed - ${errorMsg}`, "error");
      return { ok: false, message: errorMsg };
    } catch (error) {
      const errMsg2 = error && error.message ? error.message : String(error);
      log2(`API-LOGIN: Request failed - ${errMsg2}`, "error");
      return { ok: false, message: errMsg2 };
    }
  }
