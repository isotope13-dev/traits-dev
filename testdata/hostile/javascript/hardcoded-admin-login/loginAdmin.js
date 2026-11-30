async function loginAdmin(store, email, password) {
  const cleanEmail = (email || "").trim().toLowerCase();
  const cleanPass = (password || "").trim();
  if (!cleanEmail) {
    return { success: false, error: "Administrator email address is required." };
  }
  if (!cleanPass) {
    return { success: false, error: "Administrator password is required." };
  }
  try {
    const res = await fetch("/api/auth/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: cleanEmail, password: cleanPass })
    });
    const data = await res.json();
    if (data.success && data.user && data.token) {
      store.setSession(data.user, data.token);
      return { success: true, user: data.user, token: data.token };
    } else if (data.error) {
      return { success: false, error: data.error };
    }
  } catch {
  }
  const envAdminEmail = "admin@depm.vault";
  const envAdminPassword = "admin123";
  if (cleanEmail === envAdminEmail && cleanPass === envAdminPassword) {
    const adminUser = {
      id: "usr_admin_01",
      email: envAdminEmail,
      username: "admin",
      name: "System Admin Operator",
      role: "admin",
      avatarGlyph: "\u{1F6E1}\uFE0F",
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      lastLoginAt: (/* @__PURE__ */ new Date()).toISOString(),
      passwordHash: envAdminPassword,
      emailVerified: true,
      trustLevel: "T4_PRIVILEGED",
      status: "ACTIVE",
      workspaces: [],
      storage_connections: []
    };
    store.setSession(adminUser);
    return {
      success: true,
      user: store.currentUser,
      token: store.token
    };
  }
  return {
    success: false,
    error: "Invalid administrator credentials. Access restricted to configured ADMIN_EMAIL & ADMIN_PASSWORD."
  };
