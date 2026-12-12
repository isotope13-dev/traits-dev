//#region src/components/CookieConsentProvider/bootstrap-events.ts
var e = "honey:consent-change", t = "honey-cookie-consent", n = "honey-cookie-consent", r = 180, i = "localStorage", a = {
	bannerTitle: "We use cookies",
	bannerDescription: "We use necessary cookies to keep the site working and optional cookies to improve experience, analytics and marketing.",
	manage: "Manage",
	preferencesTitle: "Cookie preferences",
	preferencesDescription: "Choose which optional cookie categories you allow. Necessary cookies are always active.",
	acceptAll: "Accept all",
	rejectAll: "Reject optional",
	preferences: "Preferences",
	savePreferences: "Save preferences",
	close: "Close",
	requiredLabel: "Required",
	necessaryLabel: "Necessary",
	necessaryDescription: "These cookies are required for core site functionality and cannot be disabled.",
	preferencesLabel: "Preferences",
	preferencesDescriptionLabel: "These cookies remember settings such as language, theme or saved interface choices.",
	analyticsLabel: "Analytics",
	analyticsDescription: "These cookies help measure usage and improve content, performance and navigation.",
	marketingLabel: "Marketing",
	marketingDescription: "These cookies support campaigns, advertising attribution and embedded marketing tools.",
	declarationTitle: "Cookie declaration",
	declarationDescription: "Review the cookies and storage technologies used by this page, grouped by purpose.",
	noDeclarationItems: "No declaration items available.",
	searchDeclaration: "Search cookies...",
	triggerLabel: "Cookie settings",
	detectedCookiesLabel: "Detected storage and trackers",
	noDetectedCookies: "No storage or trackers detected in this category yet."
};
function o(e, t) {
	return {
		...e,
		...t
	};
}
function s(e) {
	return [
		{
			key: "necessary",
			label: e.necessaryLabel,
			description: e.necessaryDescription,
			required: !0,
			defaultValue: !0
		},
		{
			key: "preferences",
			label: e.preferencesLabel,
			description: e.preferencesDescriptionLabel,
			defaultValue: !1
		},
		{
			key: "analytics",
			label: e.analyticsLabel,
			description: e.analyticsDescription,
			defaultValue: !1
		},
		{
			key: "marketing",
			label: e.marketingLabel,
			description: e.marketingDescription,
			defaultValue: !1
		}
	];
}
function c() {
	return [];
}
//#endregion
//#region src/components/CookieConsentProvider/CookieConsent.inventory.ts
var l = [
	n,
	/^PHPSESSID$/i,
	/^JSESSIONID$/i,
	/^ASP\.NET_SessionId$/i,
	/^__Host-/i,
	/^__Secure-/i,
	/csrf/i,
	/xsrf/i,
	/session/i,
	/auth/i,
	/token/i,
	/^sid$/i
], u = {
	preferences: [
		/theme/i,
		/locale/i,
		/lang/i,
		/currency/i,
		/timezone/i,
		/consent/i
	],
	analytics: [
		/^_ga/i,
		/^_gid/i,
		/^_gat/i,
		/^_pk_/i,
		/^pk_/i,
		/^_hj/i,
		/^hj/i,
		/^amplitude/i,
		/^mp_/i,
		/^matomo/i
	],
	marketing: [
		/^_fbp$/i,
		/^_fbc$/i,
		/^_gcl_/i,
		/^IDE$/i,
		/^test_cookie$/i,
		/^li_/i,
		/^tt_/i,
		/^_uet/i,
		/^pin_utm/i
	]
};
function d(e, t) {
	if (typeof t == "string") {
		let n = t.trim().toLowerCase(), r = e.trim().toLowerCase();
		return n.endsWith("*") ? r.startsWith(n.slice(0, -1)) : r === n;
	}
	return t.test(e);
}
function f(e, t) {
	return Array.isArray(t) && t.some((t) => d(e, t));
}
function p(e) {
	return e.trim() ? e.split(";").map((e) => e.trim()).filter(Boolean).map((e) => {
		let t = e.indexOf("=");
		return t === -1 ? {
			name: e,
			value: ""
		} : {
			name: e.slice(0, t).trim(),
			value: e.slice(t + 1).trim()
		};
	}).filter((e) => e.name.length > 0) : [];
}
function m(e, t, n) {
	if (f(e, [...l, ...t])) return {
		category: "necessary",
		required: !0,
		matchedBy: "required"
	};
	for (let [t, r] of Object.entries(n)) if (f(e, r)) return {
		category: t,
		required: !1,
		matchedBy: "custom"
	};
	for (let [t, n] of Object.entries(u)) if (f(e, n)) return {
		category: t,
		required: !1,
		matchedBy: "built-in"
	};
	return {
		category: "preferences",
		required: !1,
		matchedBy: "fallback"
	};
}
function h({ cookieString: e, requiredCookies: t = [], categoryRules: n = {} }) {
	return p(e ?? (typeof document < "u" ? document.cookie : "")).map((e) => {
		let r = m(e.name, t, n);
		return {
			name: e.name,
			value: e.value,
			category: r.category,
			required: r.required,
			matchedBy: r.matchedBy,
			source: "document.cookie"
		};
	});
}
//#endregion
//#region src/components/CookieConsentProvider/CookieConsent.storage.ts
function g(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.version == "string" && typeof t.decidedAt == "string" && typeof t.source == "string" && t.categories != null && typeof t.categories == "object";
}
function _(e) {
	if (typeof document > "u") return null;
	let t = `${encodeURIComponent(e)}=`;
	for (let e of document.cookie.split(";")) {
		let n = e.trim();
		if (n.startsWith(t)) return decodeURIComponent(n.slice(t.length));
	}
	return null;
}
function v(e, t, n) {
	typeof document > "u" || (document.cookie = `${encodeURIComponent(e)}=${encodeURIComponent(t)}; path=/; max-age=${Math.floor(n * 24 * 60 * 60)}; samesite=lax`);
}
function y(e) {
	typeof document > "u" || (document.cookie = `${encodeURIComponent(e)}=; path=/; max-age=0; samesite=lax`);
}
function b({ storage: e, storageKey: t, cookieName: n }) {
	try {
		let r = e === "cookie" ? _(n) : localStorage.getItem(t);
		if (!r) return null;
		let i = JSON.parse(r);
		return g(i) ? i : null;
	} catch {
		return null;
	}
}
function x({ storage: e, storageKey: t, cookieName: n, cookieMaxAgeDays: r }, i) {
	try {
		let a = JSON.stringify(i);
		if (e === "cookie") {
			v(n, a, r);
			return;
		}
		localStorage.setItem(t, a);
	} catch {}
}
function S({ storage: e, storageKey: t, cookieName: n }) {
	try {
		if (e === "cookie") {
			y(n);
			return;
		}
		localStorage.removeItem(t);
	} catch {}
}
//#endregion
//#region src/components/CookieBootstrap/CookieBootstrap.types.ts
var C = "__HONEY_COOKIE_CONFIG__", w = "__HONEY_COOKIE_RUNTIME__", T = "honey:runtime-ready", E = "data-honey-cookie-category", D = "data-honey-cookie-blocked", O = "data-honey-cookie-src", k = "data-honey-cookie-type";
function A(e) {
	let t = e.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
	return RegExp(`^${t}$`, "i");
}
function j(e, t) {
	return A(t).test(e);
}
function M(e) {
	return e instanceof HTMLScriptElement || e instanceof HTMLIFrameElement || e instanceof HTMLImageElement ? e.getAttribute("src") ?? e.getAttribute(O) ?? "" : "";
}
function N(e) {
	try {
		return new URL(e, window.location.href).hostname;
	} catch {
		return "";
	}
}
function P(e) {
	return b({
		storage: e.storage ?? "localStorage",
		storageKey: e.storageKey ?? "honey-cookie-consent",
		cookieName: e.cookieName ?? "honey-cookie-consent"
	});
}
function F(e, t) {
	return t === "necessary" ? !0 : e?.categories?.[t] === !0;
}
function I(e, t) {
	let n = e.getAttribute(E);
	if (n) return n;
	let r = M(e);
	if (!r) return null;
	let i = N(r);
	if (!i) return null;
	let a = e instanceof HTMLScriptElement ? "script" : e instanceof HTMLIFrameElement ? "iframe" : e instanceof HTMLImageElement ? "image" : null;
	if (!a) return null;
	let o = a === "script" ? t.resources?.scripts : a === "iframe" ? t.resources?.iframes : t.resources?.images;
	if (!o) return null;
	for (let [t, n] of Object.entries(o)) if (n.some((e) => j(i, e) || j(r, e))) return e.setAttribute(E, t), t;
	return null;
}
function L(e) {
	if (e.getAttribute(D) !== "true") {
		if (e instanceof HTMLScriptElement) {
			let t = e.getAttribute("type") ?? "", n = e.getAttribute("src");
			n && (e.setAttribute(O, n), e.removeAttribute("src")), e.setAttribute(k, t === "text/plain" ? "" : t), e.type = "text/plain", e.setAttribute(D, "true");
			return;
		}
		if (e instanceof HTMLIFrameElement || e instanceof HTMLImageElement) {
			let t = e.getAttribute("src");
			t && (e.setAttribute(O, t), e.removeAttribute("src")), e.setAttribute(D, "true");
		}
	}
}
function ee(e) {
	let t = e.getAttribute(O), n = document.createElement("script");
	for (let t of e.getAttributeNames()) t === "type" || t === D || t === O || t === k || n.setAttribute(t, e.getAttribute(t) ?? "");
	let r = e.getAttribute(k);
	r && (n.type = r), t ? n.src = t : n.textContent = e.textContent, e.replaceWith(n);
}
function te(e) {
	if (e instanceof HTMLScriptElement) {
		if (!(e.getAttribute(D) === "true" || e.type === "text/plain" && e.hasAttribute(E))) return;
		ee(e);
		return;
	}
	if (e instanceof HTMLIFrameElement || e instanceof HTMLImageElement) {
		if (e.getAttribute(D) !== "true" && !e.hasAttribute(O)) return;
		let t = e.getAttribute(O);
		t && e.setAttribute("src", t), e.removeAttribute(O), e.removeAttribute(D);
	}
}
function R(e) {
	let t = [];
	e instanceof Element && t.push(e);
	let n = Array.from(e.querySelectorAll("script, iframe, img"));
	return [...t, ...n];
}
function z(e, t, n) {
	let r = I(e, n);
	if (r) {
		if (F(t, r)) {
			te(e);
			return;
		}
		L(e);
	}
}
function B(e, t) {
	for (let n of R(document)) z(n, e, t);
}
function V(e, t) {
	let n = Node.prototype.appendChild, r = Node.prototype.insertBefore, i = Node.prototype.replaceChild;
	return Node.prototype.appendChild = function(r) {
		if (r instanceof Element) for (let n of R(r)) z(n, e(), t);
		return n.call(this, r);
	}, Node.prototype.insertBefore = function(n, i) {
		if (n instanceof Element) for (let r of R(n)) z(r, e(), t);
		return r.call(this, n, i);
	}, Node.prototype.replaceChild = function(n, r) {
		if (n instanceof Element) for (let r of R(n)) z(r, e(), t);
		return i.call(this, n, r);
	}, () => {
		Node.prototype.appendChild = n, Node.prototype.insertBefore = r, Node.prototype.replaceChild = i;
	};
}
function H(e, t) {
	let n = [];
	try {
		for (let r = 0; r < e.length; r += 1) {
			let i = e.key(r);
			i && n.push({
				kind: t,
				key: i,
				value: e.getItem(i) ?? ""
			});
		}
	} catch {
		return [];
	}
	return n;
}
function U(e) {
	return e || (typeof window > "u" ? null : window.__HONEY_COOKIE_CONFIG__ ?? null);
}
function W(e) {
	if (typeof window > "u" || typeof document > "u") return null;
	let t = U(e);
	if (!t) return null;
	let n = t.scan ?? {}, r = [], i = [];
	n.storage !== !1 && (r.push(...H(window.localStorage, "localStorage")), r.push(...H(window.sessionStorage, "sessionStorage")));
	let a = [
		[
			n.scripts !== !1,
			"script[src], script[data-honey-cookie-src]",
			"script"
		],
		[
			n.iframes !== !1,
			"iframe[src], iframe[data-honey-cookie-src]",
			"iframe"
		],
		[
			n.images !== !1,
			"img[src], img[data-honey-cookie-src]",
			"image"
		]
	];
	for (let [e, t, n] of a) if (e) for (let e of Array.from(document.querySelectorAll(t))) {
		let t = M(e);
		t && i.push({
			kind: n,
			src: t,
			host: N(t),
			category: e.getAttribute(E) ?? void 0
		});
	}
	return {
		siteKey: t.siteKey,
		domain: t.domain ?? window.location.hostname,
		url: window.location.href,
		scannedAt: (/* @__PURE__ */ new Date()).toISOString(),
		cookies: n.cookies === !1 ? [] : h({
			requiredCookies: t.requiredCookies ?? [],
			categoryRules: t.categoryRules ?? {}
		}).map((e) => ({
			...e,
			matchedBy: e.matchedBy,
			source: e.source
		})),
		storage: r,
		resources: i
	};
}
async function G(e, t) {
	let n = U(e), r = n?.scanEndpoint ?? n?.reportEndpoint;
	if (!r || typeof fetch > "u" || !n) return t ?? null;
	let i = t ?? W(n);
	return i ? (await fetch(r, {
		method: n.reportMethod ?? "POST",
		headers: {
			"content-type": "application/json",
			...n.siteKey ? { "x-honey-site-key": n.siteKey } : {},
			...n.reportHeaders
		},
		body: JSON.stringify(i)
	}), i) : null;
}
function K(t) {
	if (typeof window > "u" || typeof document > "u") return null;
	let n = U(t);
	if (!n) return null;
	let r = P(n), i = null, a = null, o = () => {
		i != null && (window.clearTimeout(i), i = null), a != null && (window.clearTimeout(a), a = null);
	}, s = (e = 0, t) => {
		!n.scanEndpoint && !n.reportEndpoint || (o(), i = window.setTimeout(() => {
			i = null, G(n);
		}, e), typeof t == "number" && (a = window.setTimeout(() => {
			a = null, G(n);
		}, t)));
	}, c = (e) => {
		r = e === void 0 ? P(n) : e, B(r, n);
	};
	c(r);
	let l = new MutationObserver((e) => {
		for (let t of e) for (let e of Array.from(t.addedNodes)) if (e instanceof Element) for (let t of R(e)) z(t, r, n);
	});
	l.observe(document.documentElement, {
		childList: !0,
		subtree: !0
	});
	let u = (e) => {
		let t = e.detail;
		c(t?.state ?? null), s(300, 1500);
	};
	window.addEventListener(e, u);
	let d = V(() => r, n), f = () => {
		s();
	};
	document.readyState === "complete" ? f() : window.addEventListener("load", f, { once: !0 });
	let p = {
		config: n,
		destroy: () => {
			l.disconnect(), d(), o(), window.removeEventListener("load", f), window.removeEventListener(e, u), window.HoneyCookieConsentBootstrap === p && delete window.HoneyCookieConsentBootstrap;
		},
		getState: () => r,
		sync: c
	};
	return window.HoneyCookieConsentBootstrap = p, p;
}
function q() {
	return typeof window > "u" || typeof document > "u" ? null : K(U());
}
//#endregion
//#region src/components/CookieBootstrap/CookieBootstrap.script.ts
var J = "-key";
function Y(e) {
	return e.replace(/\/+$/, "");
}
function X(e) {
	return `${e.storageKey ?? "honey-cookie-consent"}${J}`;
}
function Z(e) {
	if (typeof window > "u") return null;
	try {
		return window.localStorage.getItem(e);
	} catch {
		return null;
	}
}
function ne(e, t) {
	if (!(typeof window > "u" || !t)) try {
		window.localStorage.setItem(e, t);
	} catch {}
}
function re(e) {
	typeof window > "u" || (window[C] = e.config, window[w] = e, window.dispatchEvent(new CustomEvent(T)));
}
function ie(e) {
	if (!e?.src || typeof window > "u") return null;
	try {
		return new URL(e.src, window.location.href);
	} catch {
		return null;
	}
}
function ae(e) {
	if (typeof document > "u") return null;
	let t = document.getElementById("honey-cookie-bootstrap");
	if (t instanceof HTMLScriptElement) return t;
	let n = document.currentScript;
	if (n instanceof HTMLScriptElement) return n;
	if (!e || typeof window > "u") return null;
	for (let t of Array.from(document.querySelectorAll("script[src]"))) try {
		let n = new URL(t.src, window.location.href);
		if (n.href === e.href || n.origin === e.origin && n.pathname === e.pathname) return t;
	} catch {}
	return null;
}
function Q(e, t, n) {
	let r = `${Y(t)}/cookie/sites/${encodeURIComponent(n)}`, i = X(e);
	return {
		config: e,
		getDeclaration: async () => {
			let e = await fetch(`${r}/declaration`);
			return e.ok ? (await e.json()).items ?? [] : [];
		},
		getConsent: async () => {
			let e = Z(i);
			if (!e) return null;
			let t = await fetch(`${r}/consent?consentKey=${encodeURIComponent(e)}`);
			return t.ok ? (await t.json()).state ?? null : null;
		},
		saveConsent: async (t) => {
			let n = Z(i), a = await fetch(`${r}/consent`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					...n ? { consentKey: n } : {},
					version: t.version,
					decidedAt: t.decidedAt,
					source: t.source,
					categories: t.categories,
					domain: typeof window < "u" ? window.location.hostname : e.domain ?? null
				})
			});
			a.ok && ne(i, (await a.json()).consentKey);
		}
	};
}
async function $(e) {
	if (typeof window > "u" || typeof fetch > "u") return null;
	let t = window[C];
	if (t) return t;
	let n = ae(e), r = e ?? ie(n), i = n?.dataset.siteKey ?? r?.searchParams.get("siteKey");
	if (!i) return null;
	let a = n?.dataset.apiBase ?? r?.searchParams.get("apiBase") ?? r?.origin ?? window.location.origin, o = n?.dataset.configEndpoint ?? r?.searchParams.get("configEndpoint") ?? `${Y(a)}/cookie/bootstrap/${encodeURIComponent(i)}`;
	try {
		let e = await fetch(o, { headers: { "x-honey-site-key": i } });
		if (!e.ok) return null;
		let t = await e.json(), s = {
			...t,
			siteKey: t.siteKey ?? i,
			scanEndpoint: t.scanEndpoint ?? n?.dataset.scanEndpoint ?? r?.searchParams.get("scanEndpoint") ?? void 0
		};
		return re(Q(s, a, i)), s;
	} catch {
		return null;
	}
}
async function oe(e) {
	return await $(e), q();
}
//#endregion
export { c as C, s as S, e as T, r as _, K as a, t as b, W as c, T as d, S as f, h as g, m as h, q as i, C as l, x as m, oe as n, U as o, b as p, $ as r, G as s, Q as t, w as u, n as v, o as w, a as x, i as y };

//# sourceMappingURL=CookieBootstrap.script-CXos_weL.js.map