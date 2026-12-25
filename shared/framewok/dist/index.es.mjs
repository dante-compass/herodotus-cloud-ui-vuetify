import { AuthorizationGrantTypeEnum as C, AuthorizationTokenEnum as T, ClientAuthenticationMethodEnum as E, RequestBodyEnum as D, SM2Utils as i, SM4Utils as a, Service as o, ThemeModeEnum as s, changeSwalTheme as c, moment as l, notify as u, toast as d } from "@herodotus/core";
import { computed as f, ref as p, shallowRef as m, watch as h } from "vue";
import { dropRight as g, endsWith as _, findIndex as v, has as y, isEmpty as b, join as ee, merge as x, remove as S, split as te } from "lodash-es";
import { watchDebounced as ne } from "@vueuse/core";
import { useRoute as re } from "vue-router";
import { defineStore as e } from "pinia";
import { jwtDecode as ie } from "jwt-decode";
import { colord as w, extend as t } from "colord";
import n from "colord/plugins/mix";
import { Base64 as ae } from "js-base64";
import r from "pinia-plugin-persistedstate";
// src/declarations/enums.ts
var O = /* @__PURE__ */ function(e) {
	return e.DEFAULT = "defaults", e.CLASSIC = "classic", e.TRANSVERSE = "transverse", e.COLUMNS = "transverse", e;
}({}), k = /* @__PURE__ */ function(e) {
	return e.JIGSAW = "JIGSAW", e.WORD_CLICK = "WORD_CLICK", e.ARITHMETIC = "ARITHMETIC", e.CHINESE = "CHINESE", e.CHINESE_GIF = "CHINESE_GIF", e.SPEC_GIF = "SPEC_GIF", e.SPEC = "SPEC", e.HUTOOL_LINE = "HUTOOL_LINE", e.HUTOOL_CIRCLE = "HUTOOL_CIRCLE", e.HUTOOL_SHEAR = "HUTOOL_SHEAR", e.HUTOOL_GIF = "HUTOOL_GIF", e;
}({}), A = /* @__PURE__ */ function(e) {
	return e.INSTITUTION = "INSTITUTION", e.SMS = "SMS", e.WXAPP = "WXAPP", e.QQ = "QQ", e.WEIBO = "WEIBO", e.BAIDU = "BAIDU", e.WECHAT_OPEN = "WECHAT_OPEN", e.WECHAT_MP = "WECHAT_MP", e.WECHAT_ENTERPRISE = "WECHAT_ENTERPRISE", e.WECHAT_ENTERPRISE_WEB = "WECHAT_ENTERPRISE_WEB", e.DINGTALK = "DINGTALK", e.DINGTALK_ACCOUNT = "DINGTALK_ACCOUNT", e.ALIYUN = "ALIYUN", e.TAOBAO = "TAOBAO", e.ALIPAY = "ALIPAY", e.TEAMBITION = "TEAMBITION", e.HUAWEI_V2 = "HUAWEI_V2", e.FEISHU = "FEISHU", e.JD = "JD", e.DOUYIN = "DOUYIN", e.TOUTIAO = "TOUTIAO", e.MI = "MI", e.RENREN = "RENREN", e.MEITUAN = "MEITUAN", e.ELEME = "ELEME", e.KUJIALE = "KUJIALE", e.XMLY = "XMLY", e.GITEE = "GITEE", e.OSCHINA = "OSCHINA", e.CSDN = "CSDN", e.GITHUB = "GITHUB", e.GITLAB = "GITLAB", e.STACK_OVERFLOW = "STACK_OVERFLOW", e.CODING = "CODING", e.GOOGLE = "GOOGLE", e.MICROSOFT = "MICROSOFT", e.FACEBOOK = "FACEBOOK", e.LINKEDIN = "LINKEDIN", e.TWITTER = "TWITTER", e.AMAZON = "AMAZON", e.SLACK = "SLACK", e.LINE = "LINE", e.OKTA = "OKTA", e.PINTEREST = "PINTEREST", e;
}({}), j = /* @__PURE__ */ function(e) {
	return e.APP = "APP", e.PERSONAL = "PERSONAL", e.TESTING = "TESTING", e;
}({}), M = /* @__PURE__ */ function(e) {
	return e.LIST = "List", e.CARD = "Card", e;
}({}), N = /* @__PURE__ */ function(e) {
	return e.QUASAR = "Quasar", e.VUETIFY = "Vuetify", e;
}({});
// src/lib/hooks/useAutocomplete.ts
function P(e, t) {
	let n = m(""), r = m(!1), i = p([]), a = {}, o = (e) => {
		i.value = e;
	}, s = () => {
		i.value = [];
	}, c = () => {
		r.value = !0;
	}, l = () => {
		r.value = !1;
	}, u = (t) => {
		a[e] = t;
	}, d = (e) => {
		c(), u(e), t.fetchAll({ ...a }).then((e) => {
			let t = e.data;
			b(t) ? s() : o(t), l();
		}).catch((e) => {
			l();
		});
	};
	return ne(n, (e) => {
		b(e) ? s() : d(e);
	}, {
		debounce: 1e3,
		maxWait: 1e3,
		deep: !0
	}), {
		search: n,
		loading: r,
		items: i
	};
}
// src/lib/stores/application.ts
var F = e("Application", {
	state: () => ({
		leftDrawer: !0,
		rightDrawer: !1,
		signInPanel: "account",
		loading: !1
	}),
	actions: {
		switchToMobilePanel() {
			this.signInPanel = "mobile";
		},
		switchToScanPanel() {
			this.signInPanel = "scan";
		},
		switchToAccountPanel() {
			this.signInPanel = "account";
		},
		loadingStart() {
			this.loading = !0;
		},
		loadingEnd() {
			this.loading = !1;
		}
	}
});
// src/lib/utilities/color.ts
t([n]);
var I = 2, L = 16, oe = 5, se = 5, ce = 15, R = 5, z = 4;
function B(e, t) {
	if (t === 6) return e;
	let n = t < 6, r = w(e).toHsv(), i = n ? 6 - t : t - R - 1, a = {
		h: function(e, t, n) {
			let r;
			return (r = e.h >= 60 && e.h <= 240 ? n ? e.h - I * t : e.h + I * t : n ? e.h + I * t : e.h - I * t) < 0 ? r += 360 : r >= 360 && (r -= 360), r;
		}(r, i, n),
		s: function(e, t, n) {
			let r;
			return (r = n ? e.s - L * t : t === z ? e.s + L : e.s + oe * t) > 100 && (r = 100), n && t === R && r > 10 && (r = 10), r < 6 && (r = 6), r;
		}(r, i, n),
		v: function(e, t, n) {
			let r;
			return (r = n ? e.v + se * t : e.v - ce * t) > 100 && (r = 100), r;
		}(r, i, n)
	};
	return w(a).toHex();
}
function V(e) {
	return [
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10
	].map((t) => B(e, t));
}
function H(e, t) {
	return w(e).alpha(t).toHex();
}
function U(e, t, n) {
	return w(e).mix(t, n).toHex();
}
function W(e) {
	return w(e).isEqual("#ffffff");
}
// src/lib/utilities/options.ts
var G = class e {
	static _instance = null;
	static _initialized = !1;
	options;
	constructor(e) {
		this.options = e;
	}
	static initialize(t) {
		if (e._initialized) throw Error("RouterUtilities has already been initialized");
		return e._instance = new e(t), e._initialized = !0, e._instance;
	}
	static getInstance() {
		if (!e._instance) throw Error("RouterUtilities not initialized. Call initialize() first.");
		return e._instance;
	}
	setOptions(e) {
		this.options = e;
	}
	getOptions() {
		return this.options;
	}
	static axiosConfig() {
		return this.getInstance().getOptions().config;
	}
	static getRouterOptions() {
		return this.getInstance().getOptions().router;
	}
	static getRouter() {
		return this.getRouterOptions().instance;
	}
	static getRoutes() {
		return this.getInstance().getOptions().staticRoutes;
	}
	static getSecurityKey() {
		return this.getInstance().getOptions().variables.securityKey;
	}
	static getRedirectUri() {
		return this.getInstance().getOptions().variables.redirectUri;
	}
	static isUseCrypto() {
		return this.getInstance().getOptions().variables.isUseCrypto;
	}
	static isAutoRefreshToken() {
		return this.getInstance().getOptions().variables.isAutoRefreshToken;
	}
	static getTenantId() {
		return this.getInstance().getOptions().variables.tenantId;
	}
}, 
// src/lib/utilities/router.ts
K = class e {
	static _instance = null;
	static _initialized = !1;
	options;
	router = {};
	constructor(e) {
		this.options = e, this.router = e.instance;
	}
	static initialize(t) {
		if (e._initialized) throw Error("RouterUtilities has already been initialized");
		return e._instance = new e(t), e._initialized = !0, e._instance;
	}
	static getInstance() {
		if (!e._instance) throw Error("RouterUtilities not initialized. Call initialize() first.");
		return e._instance;
	}
	setRouter(e) {
		this.router = e;
	}
	getRouter() {
		return this.router;
	}
	isRouterExist() {
		return !b(this.router);
	}
	hasParameter(e) {
		return !b(e.params) || !b(e.query);
	}
	isDetailRoute(e) {
		return !!(e.meta && e.meta.isDetailContent);
	}
	isValidDetailRoute(e) {
		return this.isDetailRoute(e) && this.hasParameter(e);
	}
	push(e) {
		return this.router.push(e);
	}
	replace(e) {
		return this.router.replace(e);
	}
	to(e, t = !1) {
		t ? this.push(e) : this.replace(e);
	}
	open(e) {
		let t = this.router.resolve(e);
		window.open(t.href, "_blank");
	}
	goBack() {
		this.router.go(-1);
	}
	refresh() {
		this.isRouterExist() ? this.router.go(0) : window.location.reload();
	}
	toRoot() {
		this.isRouterExist() && this.to(this.options.path.root);
	}
	toHome() {
		this.isRouterExist() && this.to(this.options.path.home);
	}
	toSignIn() {
		this.isRouterExist() ? this.to(this.options.path.signIn) : this.refresh();
	}
	getParent(e) {
		let t = te(e, "/"), n = g(t);
		return ee(n, "/");
	}
	toPrev(e) {
		if (e.path) {
			let t = this.getParent(e.path);
			this.to({ path: t });
		} else this.goBack();
	}
}, 
// src/lib/utilities/signout.ts
q = class e {
	static _instance = null;
	static _initialized = !1;
	extension;
	constructor(e) {
		this.extension = e;
	}
	static initialize(t) {
		if (e._initialized) throw Error("SignOutUtilities has already been initialized");
		return e._instance = new e(t), e._initialized = !0, e._instance;
	}
	static getInstance() {
		if (!e._instance) throw Error("SignOutUtilities not initialized. Call initialize() first.");
		return e._instance;
	}
	signOut(e = !1) {
		e || X().signOut(), this.extension(), console.log("Clear Framework Kernel Data"), X().$reset(), Y().$reset(), Q().$reset(), K.getInstance().toSignIn();
	}
	signOutWithDialog() {
		u.signOutNotify(() => this.signOut());
	}
	tokenExpires(e, t, n, r = !1) {
		u.tokenExpiresNotify(e, t, n, () => this.signOut(r));
	}
}, 
// src/lib/api/authentication.ts
le = class e {
	static instance = null;
	config = {};
	constructor(e) {
		this.config = e;
	}
	static getInstance(t) {
		return this.instance ??= new e(t), this.instance;
	}
	getOAuth2TokenAddress() {
		return this.config.getUaa() + "/oauth2/token";
	}
	getOAuth2RevokeAddress() {
		return this.config.getUaa() + "/oauth2/revoke";
	}
	getOAuth2SignOutAddress() {
		return this.config.getUaa() + "/oauth2/sign-out";
	}
	getOAuth2DeviceAuthorizationAddress() {
		return this.config.getUaa() + "/oauth2/device_authorization";
	}
	getOAuth2RegisterAddress() {
		return this.config.getUaa() + "/oauth2/register";
	}
	getOIDCConnectRegisterAddress() {
		return this.config.getUaa() + "/connect/register";
	}
	createBasicHeader(e = "", t = "") {
		let n = this.config.getClientId() + ":" + this.config.getClientSecret();
		return e && t && (n = e + ":" + t), T.BASIC + ae.encode(n);
	}
	createClientData(e = "", t = "", n = "") {
		let r = {
			client_id: "",
			client_secret: ""
		};
		return e && t ? (r.client_id = e, r.client_secret = t) : (r.client_id = this.config.getClientId(), r.client_secret = this.config.getClientSecret()), n && x(r, { scope: n }), r;
	}
	createOAuth2Data(e, t, n = !1) {
		let r = { grant_type: e };
		return b(t) || x(r, t), n && x(r, { scope: "openid" }), r;
	}
	signOut(e, t = "", n = "") {
		return this.config.getHttp().put(this.getOAuth2SignOutAddress(), { accessToken: e }, { requestBody: D.FORM_URLENCODED }, { headers: { Authorization: this.createBasicHeader(t, n) } });
	}
	revoke(e, t = "", n = "") {
		return this.config.getHttp().post(this.getOAuth2RevokeAddress(), { token: e }, { requestBody: D.FORM_URLENCODED }, { headers: { Authorization: this.createBasicHeader(t, n) } });
	}
	refreshTokenFlow(e, t = !1, n = "", r = "") {
		return this.config.getHttp().post(this.getOAuth2TokenAddress(), this.createOAuth2Data(C.REFRESH_TOKEN, { refresh_token: e }, t), { requestBody: D.FORM_URLENCODED }, { headers: { Authorization: this.createBasicHeader(n, r) } });
	}
	passwordFlow(e, t, n = !1, r = "", i = "") {
		return this.config.getHttp().post(this.getOAuth2TokenAddress(), this.createOAuth2Data(C.PASSWORD, {
			username: e,
			password: t
		}, n), { requestBody: D.FORM_URLENCODED }, { headers: { Authorization: this.createBasicHeader(r, i) } });
	}
	createAuthorizationCodeAddress(e, t = "") {
		if (b(t)) {
			let t = this.config.getProject(), n = e;
			return _(n, "/") && (n = n.substring(0, n.length - 1)), t && (t === "dante" || t === "herodotus") && (n += this.config.getUaa(!1)), n;
		}
		return t;
	}
	createAuthorizationCodeParams(e, t = "openid") {
		return `?response_type=code&client_id=${this.config.getClientId()}&client_secret=${this.config.getClientSecret()}&redirect_uri=${e}&scope=${t}`;
	}
	authorizationCodeRequestFlow(e, t, n = "openid", r = "") {
		return this.createAuthorizationCodeAddress(e, r) + "/oauth2/authorize" + this.createAuthorizationCodeParams(t, n);
	}
	authorizationCodeFlow(e, t, n = "", r = !1, i = "", a = "") {
		return this.config.getHttp().post(this.getOAuth2TokenAddress(), this.createOAuth2Data(C.AUTHORIZATION_CODE, {
			code: e,
			state: n,
			redirect_uri: t
		}, r), { requestBody: D.FORM_URLENCODED }, { headers: { Authorization: this.createBasicHeader(i, a) } });
	}
	clientCredentialsFlow(e = "", t = "", n = "", r) {
		return this.config.getHttp().post(this.getOAuth2TokenAddress(), this.createOAuth2Data(C.CLIENT_CREDENTIALS, { ...this.createClientData(e, t, n) }), b(r) ? { requestBody: D.FORM_URLENCODED } : r);
	}
	deviceCodeFlow(e, t = "", n = "", r = "", i) {
		return this.config.getHttp().post(this.getOAuth2TokenAddress(), this.createOAuth2Data(C.DEVICE_CODE, {
			device_code: e,
			...this.createClientData(t, n, r)
		}), b(i) ? { requestBody: D.FORM_URLENCODED } : i);
	}
	deviceAuthorizationFlow(e = "", t = "", n = "", r) {
		return this.config.getHttp().post(this.getOAuth2DeviceAuthorizationAddress(), { ...this.createClientData(e, t, n) }, b(r) ? { requestBody: D.FORM_URLENCODED } : r);
	}
	socialCredentialsFlowBySms(e, t, n = !1, r = "", i = "") {
		return this.config.getHttp().post(this.getOAuth2TokenAddress(), this.createOAuth2Data(C.SOCIAL_CREDENTIALS, {
			mobile: e,
			code: t,
			source: A.SMS
		}, n), { requestBody: D.FORM_URLENCODED }, { headers: { Authorization: this.createBasicHeader(r, i) } });
	}
	socialCredentialsFlowByJustAuth(e, t, n = !1, r = "", i = "") {
		return this.config.getHttp().post(this.getOAuth2TokenAddress(), this.createOAuth2Data(C.SOCIAL_CREDENTIALS, {
			...t,
			source: e
		}, n), { requestBody: D.FORM_URLENCODED }, { headers: { Authorization: this.createBasicHeader(r, i) } });
	}
	webAuthnCredentialsFlow(e, t = !1, n = "", r = "") {
		return this.config.getHttp().postWithParams(this.getOAuth2TokenAddress(), this.createOAuth2Data(C.WEBAUTHN_CREDENTIALS, {}, t), { ...e }, { requestBody: D.JSON }, { headers: { Authorization: this.createBasicHeader(n, r) } });
	}
	oidcClientRegistrationFlow(e, t, n, r, i, a) {
		return this.config.getHttp().post(this.getOIDCConnectRegisterAddress(), {
			product_key: e,
			grant_types: [C.CLIENT_CREDENTIALS, C.DEVICE_CODE],
			client_name: t,
			redirect_uris: n,
			scope: r,
			token_endpoint_auth_method: E.CLIENT_SECRET_POST
		}, b(i) ? { requestBody: D.JSON } : i, a);
	}
	clientRegistrationFlow(e, t, n, r, i, a) {
		return this.config.getHttp().post(this.getOAuth2RegisterAddress(), {
			product_key: e,
			grant_types: [C.CLIENT_CREDENTIALS, C.DEVICE_CODE],
			client_name: t,
			redirect_uris: n,
			scope: r,
			token_endpoint_auth_method: E.CLIENT_SECRET_POST
		}, b(i) ? { requestBody: D.JSON } : i, a);
	}
}, 
// src/lib/api/open.ts
ue = class e {
	static instance = null;
	config = {};
	constructor(e) {
		this.config = e;
	}
	static getInstance(t) {
		return this.instance ??= new e(t), this.instance;
	}
	createSession(e = "") {
		let t = this.config.getUaa() + "/open/identity/session";
		return this.config.getHttp().post(t, {
			clientId: this.config.getClientId(),
			clientSecret: this.config.getClientSecret(),
			sessionId: e
		});
	}
	exchange(e = "", t) {
		let n = this.config.getUaa() + "/open/identity/exchange";
		return this.config.getHttp().post(n, {
			publicKey: t,
			sessionId: e
		});
	}
	getPrompt(e) {
		let t = this.config.getUaa() + "/open/identity/prompt";
		return this.config.getHttp().post(t, { username: e });
	}
	createCaptcha(e, t) {
		let n = this.config.getUaa() + "/open/captcha";
		return this.config.getHttp().get(n, {
			identity: e,
			category: t
		});
	}
	verifyCaptcha(e, t, n) {
		let r = this.config.getUaa() + "/open/captcha", i = {
			identity: e,
			category: t,
			coordinate: {
				x: 0,
				y: 0
			},
			coordinates: [],
			characters: ""
		};
		return t === k.WORD_CLICK ? i.coordinates = n : t === k.JIGSAW ? i.coordinate = n : i.characters = n, this.config.getHttp().post(r, i);
	}
	createVerificationCode(e) {
		let t = this.config.getUpms() + "/open/identity/verification-code";
		return this.config.getHttp().post(t, { mobile: e }, { requestBody: D.FORM_URLENCODED });
	}
	getSocialList() {
		let e = this.config.getUpms() + "/open/identity/sources";
		return this.config.getHttp().get(e);
	}
}, 
// src/lib/api/passkey.ts
de = class e extends o {
	static instance = null;
	constructor(e) {
		super(e);
	}
	static getInstance(t) {
		return this.instance ??= new e(t), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUaa() + "/webauthn/register";
	}
	getPublicKeyCredentialCreationOptionsAddress() {
		return this.getBaseAddress() + "/options";
	}
	getWebAuthnAuthenticateAddress() {
		return this.getConfig().getUaa() + "/login/webauthn";
	}
	getPublicKeyCredentialRequestOptionsAddress() {
		return this.getConfig().getUaa() + "/webauthn/authenticate/options";
	}
	getIdPath(e) {
		return this.getParamPath(this.getBaseAddress(), e);
	}
	getPublicKeyCredentialCreationOptions() {
		return this.getConfig().getHttp().post(this.getPublicKeyCredentialCreationOptionsAddress(), "");
	}
	webAuthnRegister(e) {
		return this.getConfig().getHttp().post(this.getBaseAddress(), e);
	}
	getPublicKeyCredentialRequestOptions() {
		return this.getConfig().getHttp().post(this.getPublicKeyCredentialRequestOptionsAddress(), "");
	}
	webAuthnAuthenticate(e) {
		return this.getConfig().getHttp().post(this.getWebAuthnAuthenticateAddress(), e);
	}
	delete(e) {
		return this.getConfig().getHttp().delete(this.getIdPath(e));
	}
}, 
// src/lib/api/index.ts
J = class e {
	static _instance = null;
	static _initialized = !1;
	config = {};
	constructor(e) {
		this.config = e;
	}
	static initialize(t) {
		if (e._initialized) throw Error("SecurityApiResources has already been initialized");
		return e._instance = new e(t), e._initialized = !0, e._instance;
	}
	static getInstance() {
		if (!e._instance) throw Error("SecurityApiResources not initialized. Call initialize() first.");
		return e._instance;
	}
	getConfig() {
		return this.config;
	}
	open() {
		return ue.getInstance(this.config);
	}
	oauth2() {
		return le.getInstance(this.config);
	}
	passkey() {
		return de.getInstance(this.config);
	}
}, 
// src/lib/stores/crypto.ts
Y = e("Crypto", {
	state: () => ({
		sessionId: "",
		key: "",
		state: ""
	}),
	actions: {
		setSessionId(e) {
			this.sessionId = e;
		},
		setKey(e) {
			this.key = a.encrypt(e, G.getSecurityKey());
		},
		getKey() {
			return a.decrypt(this.key, G.getSecurityKey());
		},
		encrypt(e) {
			let t = this.getKey();
			return a.encrypt(e, t);
		},
		decrypt(e) {
			let t = this.getKey();
			return a.decrypt(e, t);
		},
		exchange(e = "") {
			return new Promise((t, n) => {
				J.getInstance().open().createSession(e).then((e) => {
					let n = e.data;
					if (n) {
						let e = n.sessionId, r = n.publicKey;
						this.state = n.state;
						let a = i.createKeyPair(), o = i.encrypt(a.publicKey, r);
						J.getInstance().open().exchange(e, o).then((n) => {
							let r = n.data, o = i.decrypt(r, a.privateKey);
							this.setSessionId(e), this.setKey(o), t(o);
						});
					}
				}).catch((e) => {
					n(e);
				});
			});
		}
	},
	persist: { storage: sessionStorage }
}), 
// src/lib/stores/authentication.ts
X = e("Authentication", {
	state: () => ({
		access_token: "",
		expires_in: 0,
		refresh_token: "",
		license: "",
		openid: "",
		idToken: "",
		scope: "",
		token_type: "",
		errorTimes: 0,
		remainTimes: 0,
		locked: !1,
		userId: "",
		username: "",
		employeeId: "",
		avatar: "",
		roles: []
	}),
	getters: {
		isNotExpired: (e) => {
			let t = l().add(e.expires_in, "seconds").valueOf();
			return l(t).add(1, "seconds").diff(l(), "seconds") !== 0;
		},
		token() {
			return G.isAutoRefreshToken() || this.isNotExpired ? this.access_token : "";
		}
	},
	actions: {
		getBearerToken() {
			return T.BEARER + this.token;
		},
		getAuthorizationHeader() {
			return {
				Authorization: this.getBearerToken(),
				"X-Herodotus-Open-Id": this.userId
			};
		},
		saveAccessToken(e) {
			if (this.access_token = e.access_token, this.expires_in = e.expires_in, this.refresh_token = e.refresh_token ? e.refresh_token : "", this.license = e.refresh_token ? e.refresh_token : "", this.scope = e.scope, this.token_type = e.token_type, e.id_token) {
				this.idToken = e.id_token;
				let t = ie(this.idToken);
				this.userId = t.openid, this.username = t.sub, this.avatar = t.avatar, this.employeeId = t.employeeId, this.roles = t.roles;
			} else if (e.openid) {
				let t = Y();
				this.openid = e.openid;
				let n = t.decrypt(this.openid), r = JSON.parse(n);
				this.userId = r.userId, this.username = r.username, this.roles = r.roles, this.avatar = r.avatar, this.employeeId = r.employeeId;
			} else console.warn("There is no id token or openid in the data.");
		},
		setUserErrorStatus(e) {
			this.remainTimes = e.remainTimes, this.errorTimes = e.errorTimes, this.locked = e.locked;
		},
		isAlertMessage(e) {
			return e.code && [40106, 40111].includes(e.code);
		},
		setErrorPrompt(e, t) {
			this.isAlertMessage(e) && J.getInstance().open().getPrompt(t).then((e) => {
				this.setUserErrorStatus(e.data);
			});
		},
		signIn(e, t) {
			let n = Y();
			return G.isUseCrypto() && (e = n.encrypt(e), t = n.encrypt(t)), new Promise((n, r) => {
				J.getInstance().oauth2().passwordFlow(e, t, G.isUseCrypto()).then((e) => {
					e && this.saveAccessToken(e), this.access_token ? n(!0) : n(!1);
				}).catch((t) => {
					this.setErrorPrompt(t, e), r(t);
				});
			});
		},
		refreshToken() {
			return new Promise((e, t) => {
				J.getInstance().oauth2().refreshTokenFlow(this.refresh_token, G.isUseCrypto()).then((t) => {
					t && this.saveAccessToken(t), this.access_token ? e(!0) : e(!1);
				}).catch((e) => {
					t(e);
				});
			});
		},
		signOut() {
			this.access_token && J.getInstance().oauth2().signOut(this.access_token).then(() => {
				console.log("Server side sign out successfully.");
			}).catch((e) => {
				console.log("Server side sign out has error.", e);
			});
		},
		authorizationCode(e, t = "") {
			return new Promise((n, r) => {
				J.getInstance().oauth2().authorizationCodeFlow(e, G.getRedirectUri(), t, G.isUseCrypto()).then((e) => {
					e && this.saveAccessToken(e), this.access_token ? n(!0) : n(!1);
				}).catch((e) => {
					r(e);
				});
			});
		},
		smsSignIn(e, t) {
			let n = Y();
			return G.isUseCrypto() && (e = n.encrypt(e), t = n.encrypt(t)), new Promise((n, r) => {
				J.getInstance().oauth2().socialCredentialsFlowBySms(e, t, G.isUseCrypto()).then((e) => {
					e && this.saveAccessToken(e), this.access_token ? n(!0) : n(!1);
				}).catch((t) => {
					this.setErrorPrompt(t, e), r(t);
				});
			});
		},
		socialSignIn(e, t) {
			return new Promise((n, r) => {
				J.getInstance().oauth2().socialCredentialsFlowByJustAuth(e, t, G.isUseCrypto()).then((e) => {
					e && this.saveAccessToken(e), this.access_token ? n(!0) : n(!1);
				}).catch((e) => {
					e.code && [40106, 40111].includes(e.code) && r(e);
				});
			});
		},
		passkey(e) {
			return new Promise((t, n) => {
				J.getInstance().oauth2().webAuthnCredentialsFlow(e, G.isUseCrypto()).then((e) => {
					e && this.saveAccessToken(e), this.access_token ? t(!0) : t(!1);
				}).catch((e) => {
					e.code && [40106, 40111].includes(e.code) && n(e);
				});
			});
		}
	},
	persist: !0
}), 
// src/lib/stores/helper.ts
et = () => {
	let e = X(), t = Y(), n = e.access_token, r = t.sessionId, i = {};
	n && (i.Authorization = T.BEARER + n), r && (i["X-Herodotus-Session-Id"] = r);
	let a = G.getTenantId();
	return a && (i["X-Herodotus-Tenant-Id"] = a), i["X-Herodotus-Api-Version"] = "v1", i;
}, 
// src/lib/stores/settings.ts
Z = e("SystemSettings", {
	state: () => ({
		library: N.VUETIFY,
		theme: {
			mode: s.SYSTEM,
			dark: { primary: "#2563eb" },
			light: { primary: "#6750A4" }
		},
		layout: O.DEFAULT,
		effect: { isUniqueOpened: !1 },
		display: {
			isTabsView: !0,
			isActivateLeftTab: !0,
			showBreadcrumbs: !0,
			showBreadcrumbsIcon: !0,
			table: {
				dense: !1,
				style: M.LIST
			}
		}
	}),
	getters: {
		isDark: (e) => e.theme.mode === s.DARK,
		isLight: (e) => e.theme.mode === s.LIGHT,
		isSystem: (e) => e.theme.mode === s.SYSTEM,
		isDarkenMode: (e) => e.theme.mode !== s.LIGHT,
		isLightenMode: (e) => e.theme.mode === s.LIGHT,
		density: (e) => e.display.table.dense ? "compact" : "default",
		densitySwitch: (e) => (t, n) => e.display.table.dense ? t : n,
		displayAsCard: (e) => e.display.table.style === M.CARD,
		displayAsList: (e) => e.display.table.style === M.LIST
	},
	actions: {
		toDark() {
			this.theme.mode = s.DARK;
		},
		toLight() {
			this.theme.mode = s.LIGHT;
		},
		toSystem() {
			this.theme.mode = s.SYSTEM;
		},
		changeTableStyle(e) {
			this.display.table.style;
		}
	},
	persist: !0
}), 
// src/lib/stores/element.ts
Q = e("SystemElement", {
	state: () => ({
		appMenus: [],
		personalMenus: [],
		testingMenus: [],
		cachedRoutes: [],
		details: new Map(/* @__PURE__ */ new Map()),
		pushParams: {}
	}),
	getters: {
		isDynamicRouteAdded() {
			return !b(this.appMenus) || !b(this.personalMenus);
		},
		supportTesting() {
			return !b(this.testingMenus);
		}
	},
	actions: {
		getDetailComponent(e) {
			return this.details.get(e);
		},
		getRoutePushParam(e) {
			return this.pushParams[e];
		},
		addCachedRoute(e) {
			if (!e.meta?.isNotKeepAlive) {
				let t = e.name;
				this.cachedRoutes.includes(t) || this.cachedRoutes.push(t);
			}
		},
		addDetailRoute(e) {
			let t = e.name;
			t && this.details.set(t, e.component);
		},
		addMenus(e, t, n) {
			b(e) || (this.appMenus = e), b(t) || (this.personalMenus = t), b(n) || (this.testingMenus = n);
		},
		hasParameter(e) {
			let t = e.name;
			return !!(t && y(this.pushParams, t));
		},
		isDetailRoute(e) {
			return !!(e.meta && e.meta.isDetailContent);
		},
		isValidDetailRoute(e) {
			return this.isDetailRoute(e) && this.hasParameter(e);
		},
		addRoutePushParam(e, t = {}) {
			e && (this.pushParams[e] = t);
		},
		removeRoutePushParam(e) {
			e && delete this.pushParams[e];
		}
	}
}), 
// src/lib/stores/tab-view.ts
$ = e("TabsView", {
	state: () => ({
		tabs: [],
		activatedTab: {},
		activatedTabName: ""
	}),
	getters: {
		isNotLastTab: (e) => (t) => e.tabs.length - 1 !== t,
		getLastTabIndex: (e) => e.tabs.length - 1,
		getTabIndex: (e) => (t) => v(e.tabs, (e) => e.name === t.name),
		getActivatedTabIndex() {
			return this.getTabIndex(this.activatedTab);
		},
		isLastTabActivated() {
			return this.getActivatedTabIndex === this.getLastTabIndex;
		},
		isFirstTabActivated() {
			return this.getActivatedTabIndex === 0;
		},
		disableCloseCurrentTab() {
			return this.isLastTabActivated || this.isFirstTabActivated;
		},
		disableCloseLeftTabs() {
			return this.isFirstTabActivated;
		},
		disableCloseRightTabs() {
			return this.isLastTabActivated;
		},
		disableRefreshCurrentTab() {
			return !!(this.activatedTab.meta && this.activatedTab.meta.isDetailContent);
		}
	},
	actions: {
		convertRouteToTab(e) {
			return {
				name: e.name,
				path: e.path,
				meta: e.meta
			};
		},
		setActivatedTab(e) {
			this.activatedTab = e, this.activatedTabName = e.name;
		},
		isNotExistInStaticRoute(e) {
			return v(G.getRoutes(), (t) => t.path === e.path) === -1;
		},
		isTabNotOpened(e) {
			return this.getTabIndex(e) === -1;
		},
		openTab(e, t = !1) {
			this.isNotExistInStaticRoute(e) && (this.isTabNotOpened(e) && (t ? this.isLastTabActivated ? this.tabs.splice(this.getActivatedTabIndex, 0, e) : this.tabs.splice(this.getActivatedTabIndex + 1, 0, e) : this.tabs.push(e)), this.setActivatedTab(e));
		},
		closeTab(e) {
			S(this.tabs, (t) => t.name === e.name);
		},
		smartTab(e) {
			let t = Q(), n = t.isDetailRoute(e), r = this.convertRouteToTab(e);
			n ? t.hasParameter(e) ? this.openTab(r, n) : (this.closeTab(r), K.getInstance().goBack()) : this.openTab(r, n);
		},
		deleteTab(e) {
			let t = this.convertRouteToTab(e);
			this.closeTab(t);
		},
		deleteTabByName(e) {
			e && this.closeTab({
				name: e,
				path: "",
				meta: {}
			});
		},
		closeCurrentTab() {
			this.closeTab(this.activatedTab);
		},
		closeOtherTabs() {
			S(this.tabs, (e) => e.name !== this.activatedTab.name);
		},
		closeLeftTabs() {
			let e = this.getActivatedTabIndex;
			S(this.tabs, (t, n) => n < e);
		},
		closeRightTabs() {
			let e = this.getActivatedTabIndex;
			S(this.tabs, (t, n) => n > e);
		}
	},
	persist: !0
});
// src/lib/hooks/useDetailPage.ts
function tt() {
	let e = Q(), t = $();
	return {
		parseComponentName: (e, t) => {
			if (e) return e;
			{
				let e = t;
				return b(e) && (e = re()), e && e.name ? e.name : "";
			}
		},
		goBack: (n, r) => {
			!b(n) && !b(r) ? (e.removeRoutePushParam(r), t.deleteTabByName(r), K.getInstance().push({ name: n })) : K.getInstance().goBack();
		}
	};
}
// src/lib/hooks/useDeviceAuthorize.ts
function nt(e, t, n, r = "") {
	let i = m(0), a = m(5), o = m(!1), s = m(!1), c = m({}), l = p([]), u = (e, t = !1) => {
		let n = l.value.length + 1;
		t ? l.value.push({
			id: n,
			icon: "mdi-information",
			color: "green",
			text: e
		}) : l.value.push({
			id: n,
			icon: "mdi-alert-circle",
			color: "error",
			text: e
		});
	}, d = (e) => {
		e === "authorization_pending" ? u("Authorization pending, continuing to poll...") : e === "slow_down" ? (u("Slowing down..."), _()) : e === "token_expired" ? (u("Token expired, stopping..."), g(), s.value = !0) : e === "access_denied" && (u("Access denied, stopping..."), g(), s.value = !0);
	}, f = () => {
		J.getInstance().oauth2().deviceCodeFlow(e.value, t.value, n.value, r, {
			requestBody: D.FORM_URLENCODED,
			withToken: !1
		}).then((e) => {
			u("Authorization successful", !0), g(), o.value = !0, c.value = e;
		}).catch((e) => {
			d(e.error);
		});
	}, h = () => {
		i.value = window.setInterval(f, a.value * 1e3);
	}, g = () => {
		window.clearInterval(i.value);
	}, _ = () => {
		a.value += 5, g(), h();
	};
	return {
		pullingResponse: l,
		successResponse: c,
		isFailed: s,
		isSuccess: o,
		schedule: h,
		clear: g,
		slowDown: _
	};
}
// src/lib/hooks/useFileDownload.ts
function rt() {
	let e = m(0), t = m(!1);
	return {
		process: (e, t) => {
			let n = new Blob([e], { type: "application/x-download" }), r = document.createElement("a");
			r.style.display = "none", r.href = URL.createObjectURL(n), r.setAttribute("download", t), document.body.appendChild(r), r.click(), document.body.removeChild(r), window.URL.revokeObjectURL(r.href);
		},
		loadProgress: e,
		showProgress: t,
		showDownLoadProgress: () => {
			t.value = !0, e.value = 0;
			let n = setInterval(() => {
				e.value === 100 && clearInterval(n);
			}, 500);
		}
	};
}
// src/lib/hooks/usePasskey.ts
function it() {
	let e = X(), t = null, n = () => {
		t &&= null;
	};
	return {
		isSupported: async () => !!(window.PublicKeyCredential && PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable && PublicKeyCredential.isConditionalMediationAvailable && (await Promise.all([PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable(), PublicKeyCredential.isConditionalMediationAvailable()])).every((e) => e === !0)),
		registration: (e) => (t = new AbortController(), new Promise((t, r) => {
			J.getInstance().passkey().getPublicKeyCredentialCreationOptions().then((e) => {
				let t = PublicKeyCredential.parseCreationOptionsFromJSON(e);
				return navigator.credentials.create({ publicKey: t });
			}).then((t) => {
				let n = { publicKey: {
					label: e,
					credential: t
				} };
				return J.getInstance().passkey().webAuthnRegister(n);
			}).then((e) => {
				t(e);
			}).catch((e) => {
				r(e);
			}).finally(() => {
				n();
			});
		})),
		authenticator: () => (t = new AbortController(), new Promise((r, i) => {
			J.getInstance().passkey().getPublicKeyCredentialRequestOptions().then((e) => {
				let n = PublicKeyCredential.parseRequestOptionsFromJSON(e);
				return navigator.credentials.get({
					publicKey: n,
					signal: t?.signal
				});
			}).then((n) => t?.signal.aborted ? !1 : n ? e.passkey(n.toJSON()) : !1).then((e) => {
				r(e);
			}).catch((e) => {
				i(e);
			}).finally(() => {
				n();
			});
		}))
	};
}
// src/lib/hooks/useSystemElement.ts
function at(e, t, n) {
	let r = (e) => e.meta?.title, i = (e) => {
		let t = e.meta?.icon;
		return {
			unactivatedIcon: t,
			activatedIcon: e.meta?.activatedIcon || t
		};
	}, a = (e, n) => {
		let r = {};
		return r.path = e.name, r.component = n[t(e.componentPath)], e.componentName && (r.name = e.componentName), e.redirect && (r.redirect = e.redirect), r.meta = {
			icon: e.meta.icon,
			title: e.meta.title,
			...e.meta.sort && { sort: e.meta.sort },
			...e.meta.activatedIcon && { activatedIcon: e.meta.activatedIcon },
			...e.meta.isHaveChild && { isHaveChild: e.meta.isHaveChild },
			...e.meta.isNotKeepAlive && { isNotKeepAlive: e.meta.isNotKeepAlive },
			...e.meta.isHideAllChild && { isHideAllChild: e.meta.isHideAllChild },
			...e.meta.isDetailContent && { isDetailContent: e.meta.isDetailContent },
			...e.meta.isIgnoreAuth && { isIgnoreAuth: e.meta.isIgnoreAuth }
		}, r;
	}, o = (e) => {
		let t = i(e);
		return {
			title: r(e),
			unactivatedIcon: t.unactivatedIcon,
			activatedIcon: t.activatedIcon,
			to: {
				name: e.name,
				path: e.path
			}
		};
	}, s = (e) => {
		let t = i(e);
		return {
			title: r(e),
			unactivatedIcon: t.unactivatedIcon,
			activatedIcon: t.activatedIcon,
			children: []
		};
	}, c = (e, t) => {
		let n = [];
		switch (e.scenario) {
			case j.PERSONAL:
				n = t.personalMenus;
				break;
			case j.TESTING:
				n = t.testingMenus;
				break;
			default: n = t.appMenus;
		}
		return n;
	}, l = (e, t, n = !1) => {
		let r = Q(), i = [], u = [], d = [], f = [];
		return e.forEach((e) => {
			let p = a(e, t);
			((e) => e.meta?.isDetailContent)(p) && r.addDetailRoute(p);
			let m = {};
			if (e.children && e.children.length > 0) {
				let r = l(e.children, t, e.meta.isHideAllChild);
				if (p.children = r.routeRecords, n) m = o(p);
				else {
					let t = c(e, r);
					b(t) ? m = o(p) : (m = s(p), m.children = t);
				}
			} else n || (m = o(p));
			if (i.push(p), !b(m)) switch (e.scenario) {
				case j.PERSONAL:
					d.push(m);
					break;
				case j.TESTING:
					f.push(m);
					break;
				default: u.push(m);
			}
		}), {
			routeRecords: i,
			appMenus: u,
			personalMenus: d,
			testingMenus: f
		};
	}, u = (e, t) => {
		console.log("[Herodotus] |- Begin add dynamic routes"), Q().addMenus(t.appMenus, t.personalMenus, t.testingMenus), b(t.routeRecords) ? console.warn("[Herodotus] |- Dynamic routes is empty, skip!") : (t.routeRecords.forEach((t) => {
			e.addRoute(t);
		}), console.log("[Herodotus] |- Dynamic routes add success!"));
	};
	return { initBackendSecurity: async (t, r) => {
		let i = (await n(r)).data.menus, a = l(i, e);
		u(t, a);
	} };
}
// src/lib/hooks/useSystemTheme.ts
function ot() {
	let e = Z(), t = m(s.DARK), n = f(() => e.isDarkenMode ? e.theme.dark.primary : e.theme.light.primary), r = f(() => B(n.value, 3)), i = f(() => B(n.value, 6)), a = f(() => {
		let t = e.isDarkenMode ? .5 : .2;
		return U("#ffffff", n.value, t);
	}), o = () => {
		e.isDark ? e.toSystem() : e.isSystem ? e.toLight() : e.isLight && e.toDark();
	}, c = f({
		get() {
			return e.theme.mode;
		},
		set(t) {
			e.theme.mode = t;
		}
	}), l = f(() => e.isSystem ? t.value : e.theme.mode);
	h(() => e.theme.mode, (e) => {
		e === s.SYSTEM ? (d.setTheme(s.DARK), u.setTheme(s.DARK)) : (d.setTheme(e), u.setTheme(e));
	});
	let p = f(() => {
		switch (e.theme.mode) {
			case s.SYSTEM: return "mdi-brightness-5";
			case s.DARK: return "mdi-brightness-auto";
			default: return "mdi-brightness-4";
		}
	});
	return {
		isLightenMode: f(() => e.isLightenMode),
		lightColor: r,
		darkColor: i,
		backgroundColor: a,
		currentTheme: c,
		systemTheme: l,
		cycleChangeThemeIcon: p,
		onCycleThemeChanged: o,
		themeItems: [
			{
				text: "浅色主题",
				icon: "mdi-white-balance-sunny",
				value: "light"
			},
			{
				text: "深色主题",
				icon: "mdi-weather-night",
				value: "dark"
			},
			{
				text: "跟随系统",
				icon: "mdi-desktop-tower-monitor",
				value: "system"
			}
		]
	};
}
// src/lib/main.ts
var st = (e) => {
	let t = Z();
	c(t.theme.mode), G.initialize(e), K.initialize(e.router), J.initialize(e.config), q.initialize(e.signOutExtension);
};
export { k as CaptchaCategoryEnum, O as LayoutModeEnum, N as LibraryEnum, j as MenuScenarioEnum, G as OptionsUtilities, K as RouterUtilities, J as SecurityApiResources, q as SignOutUtilities, A as SocialSourceEnum, M as TableStyleEnum, H as addColorAlpha, V as getAllColorPalette, B as getColorPalette, et as getSystemHeaders, st as initializer, W as isWhiteColor, U as mixColor, r as piniaPluginPersistedstate, F as useApplicationStore, X as useAuthenticationStore, P as useAutocomplete, Y as useCryptoStore, tt as useDetailPage, nt as useDeviceAuthorize, Q as useElementStore, rt as useFileDownload, it as usePasskey, Z as useSettingsStore, at as useSystemElement, ot as useSystemTheme, $ as useTabsViewStore };
