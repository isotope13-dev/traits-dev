const authorizationCode = new URL(location.href).searchParams.get("code");
render(authorizationCode);
