import o from "axios";
import p from "qs";
import { isEmpty as m, isFunction as _, merge as i, replace as a } from "lodash-es";
import e from "moment";
import "moment/dist/locale/zh-cn";
import { generateFromString as s } from "generate-avatar";
import { sm2 as c, sm4 as l } from "sm-crypto-v2";
import { base64urlnopad as u } from "@scure/base";
import d from "sweetalert2";
// src/enums/base.ts
var f = /* @__PURE__ */ function(e) {
	return e.DARK = "dark", e.LIGHT = "light", e.SYSTEM = "system", e;
}({}), t = /* @__PURE__ */ function(e) {
	return e[e.FORBIDDEN = 0] = "FORBIDDEN", e[e.ENABLE = 1] = "ENABLE", e[e.LOCKING = 2] = "LOCKING", e[e.EXPIRED = 3] = "EXPIRED", e;
}({}), n = /* @__PURE__ */ function(e) {
	return e.ALLOCATABLE = "Allocatable", e.AUTHORIZE = "Authorize", e.CREATE = "Create", e.CONTENT = "Content", e.EDIT = "Edit", e.FILE = "File", e.INFO = "Info", e.INVOKE = "Invoke", e.REVOCATION = "Revocation", e.SETUP = "Setup", e;
}({}), 
// src/enums/http.ts
h = /* @__PURE__ */ function(e) {
	return e.GET = "GET", e.POST = "POST", e.PUT = "PUT", e.DELETE = "DELETE", e.PATCH = "PATCH", e;
}({}), g = /* @__PURE__ */ function(e) {
	return e.NONE = "none", e.FORM_DATA = "form-data", e.FORM_URLENCODED = "x-www-form-urlencoded", e.TEXT = "text", e.JSON = "json", e.HTML = "html", e.XML = "xml", e;
}({}), 
// src/enums/oauth2.ts
r = /* @__PURE__ */ function(e) {
	return e.BASIC = "Basic ", e.BEARER = "Bearer ", e;
}({}), ee = /* @__PURE__ */ function(e) {
	return e.AUTHORIZATION_CODE = "authorization_code", e.REFRESH_TOKEN = "refresh_token", e.CLIENT_CREDENTIALS = "client_credentials", e.PASSWORD = "password", e.SOCIAL_CREDENTIALS = "social_credentials", e.WEBAUTHN_CREDENTIALS = "webauthn_credentials", e.DEVICE_CODE = "urn:ietf:params:oauth:grant-type:device_code", e.JWT_BEARER = "urn:ietf:params:oauth:grant-type:jwt-bearer", e.TOKEN_EXCHANGE = "urn:ietf:params:oauth:grant-type:token-exchange", e;
}({}), te = /* @__PURE__ */ function(e) {
	return e.CLIENT_SECRET_BASIC = "client_secret_basic", e.CLIENT_SECRET_POST = "client_secret_post", e.CLIENT_SECRET_JWT = "client_secret_jwt", e.PRIVATE_KEY_JWT = "private_key_jwt", e.NONE = "none", e.TLS_CLIENT_AUTH = "tls_client_auth", e.SELF_SIGNED_TLS_CLIENT_AUTH = "self_signed_tls_client_auth", e;
}({}), ne = /* @__PURE__ */ function(e) {
	return e.OPENID = "openid", e.EMAIL = "email", e.PROFILE = "profile", e.PHONE = "phone", e.ADDRESS = "address", e.ROLES = "roles", e.CLIENT_CREATE = "client.create", e.CLIENT_READ = "client.read", e;
}({}), 
// src/constants/index.ts
re = typeof window < "u", v = {
	[g.FORM_DATA]: "multipart/form-data",
	[g.FORM_URLENCODED]: "application/x-www-form-urlencoded",
	[g.JSON]: "application/json",
	[g.XML]: "application/xml"
}, y = {
	[g.FORM_DATA]: { "Content-Type": v[g.FORM_DATA] },
	[g.FORM_URLENCODED]: { "Content-Type": v[g.FORM_URLENCODED] },
	[g.JSON]: { "Content-Type": v[g.JSON] },
	[g.XML]: { "Content-Type": v[g.XML] }
}, 
// src/lib/definitions/axios/canceler.ts
b = /* @__PURE__ */ new Map(), ie = (e) => {
	let t = "";
	return e && (t = typeof e == "string" ? e : e instanceof URLSearchParams ? e.toString() : typeof e == "object" ? p.stringify(e, { sort: (e, t) => e.localeCompare(t) }) : String(e)), t;
}, ae = (e) => {
	if (!m(e.params)) {
		let t = ie(e.params);
		return [
			e.method,
			e.url,
			t
		].join("|");
	}
	return [e.method, e.url].join("|");
}, oe = class {
	addPending(e) {
		this.removePending(e);
		let t = ae(e);
		e.cancelToken = e.cancelToken || new o.CancelToken((e) => {
			b.has(t) || b.set(t, e);
		});
	}
	removeAllPending() {
		b.forEach((e) => {
			e && _(e) && e();
		}), b.clear();
	}
	removePending(e) {
		let t = ae(e);
		if (b.has(t)) {
			let e = b.get(t);
			e && e(t), b.delete(t);
		}
	}
	reset() {
		b = /* @__PURE__ */ new Map();
	}
}, 
// src/lib/definitions/axios/core.ts
se = class {
	axiosInstance;
	defaultAxiosRequestConfig;
	defaultRequestOptions;
	axiosInstanceHooks;
	constructor(e, t, n) {
		this.defaultAxiosRequestConfig = e, this.defaultRequestOptions = n, this.axiosInstanceHooks = t, this.axiosInstance = this.createAxiosInstance(e), this.setupInterceptors();
	}
	createAxiosInstance(e) {
		return o.create(e);
	}
	getDefaultAxiosRequestConfig() {
		return this.defaultAxiosRequestConfig;
	}
	getDefaultRequestOptions() {
		return this.defaultRequestOptions;
	}
	getAxiosInstanceHooks() {
		return this.axiosInstanceHooks;
	}
	getAxiosInstance() {
		return this.axiosInstance;
	}
	setupInterceptors() {
		let e = this.getAxiosInstanceHooks();
		if (!e) return;
		let { requestInterceptors: t, requestInterceptorsError: n, responseInterceptors: r, responseInterceptorsError: i } = e, a = new oe();
		this.getAxiosInstance().interceptors.request.use((e) => {
			let n = e.effectiveOptions;
			return n.prohibitRepeatRequests && a.addPending(e), t(e, n);
		}, (e) => n(this.getAxiosInstance(), e)), this.getAxiosInstance().interceptors.response.use((e) => (e && a.removePending(e.config), r(e)), (e) => i(this.getAxiosInstance(), e));
	}
	mergeWithDefaultOptions(e) {
		let t = this.getDefaultRequestOptions();
		return m(e) ? t : i({}, t, e);
	}
	mergeWithDefaultConfig(e) {
		let t = this.getDefaultAxiosRequestConfig(), n = i({}, t, { paramsSerializer: { serialize(e) {
			return p.stringify(e, { arrayFormat: "brackets" });
		} } });
		return m(e) ? n : i({}, n, e);
	}
	createHttpHeaderPolicy(e) {
		switch (e) {
			case g.FORM_URLENCODED: return {
				headers: y[g.FORM_URLENCODED],
				dataConvert: (e) => p.stringify(e, { arrayFormat: "brackets" })
			};
			case g.FORM_DATA: return {
				headers: y[g.FORM_DATA],
				dataConvert: (e) => e
			};
			default: return {
				headers: y[g.JSON],
				dataConvert: (e) => JSON.stringify(e)
			};
		}
	}
	setupRequest(e, t, n) {
		let { onRequestHook: r } = this.getAxiosInstanceHooks(), a = this.mergeWithDefaultOptions(n), o = this.mergeWithDefaultConfig(t);
		r && _(r) && (o = r(o, a));
		let s = this.createHttpHeaderPolicy(a.requestBody);
		return o.headers ? o.headers = i(o.headers, s.headers) : o.headers = s.headers, m(o.data) || (o.data = s.dataConvert(o.data)), o.url = e, o.effectiveOptions = a, {
			config: o,
			options: a
		};
	}
	request(e, t) {
		return new Promise((n, r) => {
			let { onResponseErrorHook: i, onResponseSuccessHook: a } = this.getAxiosInstanceHooks();
			this.getAxiosInstance().request(e).then((e) => {
				a && _(a) ? n(a(e, t)) : n(e);
			}).catch((e) => {
				i && _(i) ? r(i(e, t)) : r(e);
			});
		});
	}
	process(e, t, n = {}) {
		let r = this.setupRequest(e, t, n);
		return this.request(r.config, r.options);
	}
	get(e, t = {}, n = { requestBody: g.JSON }) {
		return this.process(e, {
			params: t,
			method: h.GET
		}, n);
	}
	post(e, t, n = { requestBody: g.JSON }, r) {
		return this.process(e, {
			...r,
			data: t,
			method: h.POST
		}, n);
	}
	postWithParams(e, t, n = {}, r = { requestBody: g.JSON }, i) {
		return this.process(e, {
			...i,
			params: t,
			data: n,
			method: h.POST
		}, r);
	}
	put(e, t, n = { requestBody: g.JSON }, r) {
		return this.process(e, {
			...r,
			data: t,
			method: h.PUT
		}, n);
	}
	putWithParams(e, t, n = {}, r = { requestBody: g.JSON }, i) {
		return this.process(e, {
			...i,
			params: t,
			data: n,
			method: h.PUT
		}, r);
	}
	delete(e, t = {}, n = { requestBody: g.JSON }) {
		return this.process(e, {
			data: t,
			method: h.DELETE
		}, n);
	}
	deleteWithParams(e, t, n = {}, r = { requestBody: g.JSON }) {
		return this.process(e, {
			params: t,
			data: n,
			method: h.DELETE
		}, r);
	}
}, 
// src/lib/definitions/axios/response.ts
ce = (e, t) => {
	let n = {};
	n = "statusText" in e ? e.data : e;
	let r = {
		status: e.status,
		code: 0,
		detail: ""
	};
	return r.code = n && n.code ? n.code : 0, r.detail = n.error && n.error.detail ? n.error.detail : "", n.message ? r.message = n.message : n.error && n.error.message ? r.message = n.error.message : t && (r.message = t), r;
}, le = (e) => {
	let t = `rgba(${Math.round(Math.random() * 255)},${Math.round(Math.random() * 255)},${Math.round(Math.random() * 255)})`;
	console.log("%c┍------------------------------------------------------------------------------------------┑", `color:${t};`), "config" in e ? (console.log("| 请求地址：", e.config.url), console.log("| 请求类型：", e.config.method ? e.config.method.toUpperCase() : ""), console.log("| 请求参数：", p.parse(e.config.params)), console.log("| 响应数据：", e.data)) : "status" in e ? console.log("| 响应数据：", e.data) : console.log("| 响应数据：", e), console.log("%c┕------------------------------------------------------------------------------------------┙", `color:${t};`);
}, ue = (e) => e && "statusText" in e ? /^(2|3)\d{2}$/.test(String(e.status)) : !1, 
// src/lib/definitions/config.ts
de = class {
	http = {};
	project = "";
	clientId = "";
	clientSecret = "";
	oidc = !1;
	uaaAddress = "";
	upmsAddress = "";
	msgAddress = "";
	ossAddress = "";
	bpmnAddress = "";
	cmdbAddress = "";
	iotAddress = "";
	manageAddress = "";
	proxy = "";
	constructor(e, t) {
		this.http = e, this.project = t.project, this.clientId = t.clientId, this.clientSecret = t.clientSecret, this.oidc = t.oidc ? t.oidc : !1, this.proxy = t.proxy ? t.proxy : "/api", this.switch(t.project);
	}
	switch(e) {
		switch (e) {
			case "dante":
				this.uaaAddress = "/dante-cloud-uaa", this.upmsAddress = "/dante-cloud-upms", this.msgAddress = "/dante-cloud-message", this.ossAddress = "/dante-cloud-oss-ability", this.bpmnAddress = "/dante-cloud-bpmn-ability/engine-rest", this.cmdbAddress = "/dante-cloud-cmdb-ability", this.iotAddress = "/dante-cloud-iot-ability", this.manageAddress = "/dante-cloud-manage-ability";
				break;
			case "herodotus":
				this.uaaAddress = "/herodotus-cloud-uaa", this.upmsAddress = "/herodotus-cloud-upms", this.msgAddress = "/herodotus-cloud-message", this.ossAddress = "/herodotus-cloud-oss-ability", this.bpmnAddress = "/herodotus-cloud-bpmn-ability/engine-rest", this.cmdbAddress = "/herodotus-cloud-cmdb-ability", this.iotAddress = "/herodotus-cloud-iot-ability", this.manageAddress = "/herodotus-cloud-manage-ability";
				break;
			default: this.uaaAddress = "", this.upmsAddress = "", this.msgAddress = "", this.ossAddress = "", this.bpmnAddress = "/engine-rest", this.cmdbAddress = "", this.iotAddress = "", this.manageAddress = "";
		}
	}
	getProject() {
		return this.project;
	}
	getClientSecret() {
		return this.clientSecret;
	}
	getClientId() {
		return this.clientId;
	}
	isOidc() {
		return this.oidc;
	}
	getProxy() {
		return this.proxy;
	}
	getHttp() {
		return this.http;
	}
	processProxy(e, t = !0) {
		return t ? this.proxy + e : e;
	}
	getUaa(e = !0) {
		return this.processProxy(this.uaaAddress, e);
	}
	getUpms(e = !0) {
		return this.processProxy(this.upmsAddress, e);
	}
	getMsg(e = !0) {
		return this.processProxy(this.msgAddress, e);
	}
	getOss(e = !0) {
		return this.processProxy(this.ossAddress, e);
	}
	getBpmn(e = !0, t = !1) {
		let n = this.processProxy(this.bpmnAddress, e);
		return t ? a(n, "engine-rest", "camunda-extended") : n;
	}
	getCmdb(e = !0) {
		return this.processProxy(this.cmdbAddress, e);
	}
	getIot(e = !0) {
		return this.processProxy(this.iotAddress, e);
	}
	getManage(e = !0) {
		return this.processProxy(this.manageAddress, e);
	}
}, 
// src/lib/definitions/crud.ts
x = class {
	config;
	constructor(e) {
		this.config = e;
	}
	getConfig() {
		return this.config;
	}
	getParamPath(e, t) {
		return e + "/" + t;
	}
	getIdPath(e) {
		return this.getParamPath(this.getBaseAddress(), e);
	}
}, et = class extends x {
	getConditionAddress() {
		return this.getBaseAddress() + "/condition";
	}
	getListAddress() {
		return this.getBaseAddress() + "/list";
	}
	getTreeAddress() {
		return this.getBaseAddress() + "/tree";
	}
	fetch(e = {}) {
		return this.getConfig().getHttp().get(this.getBaseAddress(), e);
	}
	fetchByPage(e, t = {}) {
		if (m(t)) return this.getConfig().getHttp().get(this.getBaseAddress(), e);
		{
			let n = Object.assign(e, t);
			return this.getConfig().getHttp().get(this.getConditionAddress(), n);
		}
	}
	fetchAll(e = {}) {
		return this.getConfig().getHttp().get(this.getListAddress(), e);
	}
	fetchTree(e = {}) {
		return this.getConfig().getHttp().get(this.getTreeAddress(), e);
	}
	deleteById(e) {
		return this.getConfig().getHttp().delete(this.getIdPath(e));
	}
	saveOrUpdate(e) {
		return this.getConfig().getHttp().post(this.getBaseAddress(), e);
	}
	assign(e) {
		return this.getConfig().getHttp().put(this.getBaseAddress(), e, { requestBody: g.FORM_URLENCODED });
	}
};
// src/lib/utils/moment.ts
e.locale("zh-cn");
var tt = class e {
	static instance = new e();
	constructor() {}
	static getInstance() {
		return this.instance;
	}
	generate(e) {
		return `data:image/svg+xml;utf8,${s(e)}`;
	}
}.getInstance(), 
// src/lib/plugins/secure/crypto.ts
nt = class e {
	static instance = new e();
	cipherMode = 1;
	constructor() {}
	static getInstance() {
		return this.instance;
	}
	createKeyPair() {
		return c.generateKeyPairHex();
	}
	encrypt(e, t) {
		return "04" + c.doEncrypt(e, t, this.cipherMode);
	}
	decrypt(e, t) {
		let n = e.substring(2).toLocaleLowerCase();
		return c.doDecrypt(n, t, this.cipherMode, { output: "string" });
	}
}, rt = class e {
	static instance = new e();
	constructor() {}
	static getInstance() {
		return this.instance;
	}
	encrypt(e, t) {
		return l.encrypt(e, t, { output: "string" });
	}
	decrypt(e, t) {
		return l.decrypt(e, t, { output: "string" });
	}
}, it = nt.getInstance(), at = rt.getInstance();
// ../../node_modules/.pnpm/@noble+hashes@2.5.1/node_modules/@noble/hashes/utils.js
function S(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
var C = (e) => e ? `"${e}" ` : "";
function w(e, t = "") {
	if (typeof e != "number") throw TypeError(C(t) + "expected number, got " + typeof e);
	if (!Number.isSafeInteger(e) || e < 0) throw RangeError(C(t) + "expected integer >= 0, got " + e);
	return e;
}
function T(e, t = "outputLen") {
	if (w(e, t), e >= 2 ** 29) throw RangeError(C(t) + "expected fewer than 2^29 bytes");
	return e;
}
function ot(e, t = "") {
	if (typeof e != "boolean") throw TypeError(C(t) + "expected boolean, got type=" + typeof e);
	return e;
}
function E(e, t, n = "") {
	if (S(e) && (t === void 0 || e.length === t)) return e;
	t !== void 0 && w(t, "length");
	let r = S(e), i = t === void 0 ? "" : ` of length ${t}`, a = r ? `length=${e.length}` : `type=${typeof e}`, o = C(n) + "expected Uint8Array" + i + ", got " + a;
	throw r ? RangeError(o) : TypeError(o);
}
function D(e, t = !0) {
	if (t !== !0 && t !== !1) throw TypeError("\"checkFinished\" expected boolean, got type=" + typeof t);
	if (e.destroyed) throw Error("hash was destroyed");
	if (t && e.finished) throw Error("digest() was already called");
}
function O(e, t) {
	E(e, void 0, "output");
	let n = t.outputLen;
	if (!(e.length >= n)) throw RangeError("\"output\" expected length >= " + n);
}
function k(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function A(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
var st = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", ct = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function j(e) {
	if (typeof e != "string") throw TypeError("string expected");
	let t = new TextEncoder().encode(e);
	try {
		return new Uint8Array(t);
	} finally {
		k(t);
	}
}
function lt(e, t, n, r = !1) {
	let i = Uint8Array.prototype, a = Object.getPrototypeOf, o = ArrayBuffer.isView, s = Object.prototype.hasOwnProperty, c = Object.getOwnPropertyDescriptor(a(i), Symbol.toStringTag).get;
	return Object.freeze(Object.assign((l, u) => r && u !== void 0 || !o(l) || a(l) !== i || c.call(l) !== "Uint8Array" || s.call(l, "length") || s.call(l, "buffer") || s.call(l, "byteOffset") || s.call(l, "byteLength") || l.length > t ? e(l, u) : n(l, l.length), e));
}
function M(e, t) {
	return function(e, t, n) {
		let r = t(void 0);
		return e.outputLen = r.outputLen, e.blockLen = r.blockLen, e.canXOF = r.canXOF, e.create = (e) => t(e), n && Object.assign(e, n), Object.freeze(e);
	}((t, n) => {
		let r = e(n);
		try {
			return r.update(t).digest();
		} catch (e) {
			throw r.destroy(), e;
		}
	}, e, t);
}
function ut(e = 32) {
	w(e, "bytesLength");
	let t = typeof globalThis == "object" ? globalThis.crypto : null;
	if (typeof t?.getRandomValues != "function") throw Error("crypto.getRandomValues must be defined");
	if (e > 65536) throw RangeError(`"bytesLength" expected <= 65536, got ${e}`);
	return t.getRandomValues(new Uint8Array(e));
}
// ../../node_modules/.pnpm/@noble+hashes@2.5.1/node_modules/@noble/hashes/hmac.js
var N = class {
	oHash;
	iHash;
	blockLen;
	outputLen;
	canXOF = !1;
	finished = !1;
	destroyed = !1;
	constructor(e, t) {
		if (function(e) {
			if (typeof e != "function" || typeof e.create != "function") throw TypeError("expected hash wrapped by utils.createHasher");
			if (Object.prototype.hasOwnProperty.call(e, "tupleMode") && e.tupleMode) throw TypeError("expected a byte-stream hash");
			if (w(e.outputLen), w(e.blockLen), e.outputLen < 1 || e.blockLen < 1) throw Error("hash blockLen / outputLen must be >= 1");
		}(e), E(t, void 0, "key"), this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("expected Hash instance");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let n = this.blockLen, r = new Uint8Array(n), i, a;
		try {
			if (t.length > n) {
				let n = e.create();
				try {
					i = new Uint8Array(T(n.outputLen)), n.update(t).digestInto(i);
				} finally {
					n.destroy();
				}
			}
			r.set(i ?? t);
			for (let e = 0; e < r.length; e++) r[e] ^= 54;
			this.iHash.update(r), this.oHash = a = e.create();
			for (let e = 0; e < r.length; e++) r[e] ^= 106;
			a.update(r);
		} catch (e) {
			throw this.iHash.destroy(), a?.destroy(), e;
		} finally {
			k(r), i && k(i);
		}
	}
	update(e) {
		return D(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		D(this), O(e, this), this.finished = !0;
		let t = e.subarray(0, this.outputLen);
		this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
	}
	digest() {
		return D(this), function(e) {
			let t;
			try {
				return t = new Uint8Array(T(e.outputLen)), e.digestInto(t), t;
			} catch (n) {
				throw t && k(t), e.destroy(), n;
			}
		}(this);
	}
	_cloneInto(e) {
		let t = e;
		e ||= Object.create(Object.getPrototypeOf(this), {});
		let { oHash: n, iHash: r, finished: i, destroyed: a, blockLen: o, outputLen: s, canXOF: c } = this;
		return e = e, e.finished = i, e.destroyed = a, e.blockLen = o, e.outputLen = s, e.canXOF = c, e.oHash = n._cloneInto(t?.oHash), e.iHash = r._cloneInto(t?.iHash), e;
	}
	clone() {
		return this._cloneInto();
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
}, P = /* @__PURE__ */ (() => {
	let e = ((e, t, n) => function(e, t) {
		try {
			return T(e.outputLen), e.update(t).digest();
		} catch (t) {
			throw e.destroy(), t;
		}
	}(new N(e, t), n));
	return e.create = (e, t) => new N(e, t), e;
})(), 
// ../../node_modules/.pnpm/@noble+hashes@2.5.1/node_modules/@noble/hashes/_u64.js
dt = (e) => e / 2 ** 32 | 0, en = (e) => e >>> 0, 
// ../../node_modules/.pnpm/@noble+hashes@2.5.1/node_modules/@noble/hashes/_md.js
F = class {
	blockLen;
	outputLen;
	canXOF = !1;
	padOffset;
	isLE;
	buffer;
	view;
	finished = !1;
	length = 0;
	pos = 0;
	destroyed = !1;
	constructor(e, t, n, r) {
		w(e, "blockLen"), w(t, "outputLen"), w(n, "padOffset"), ot(r, "isLE"), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = A(this.buffer);
	}
	update(e) {
		D(this), E(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length, a = !1;
		for (let o = 0; o < i;) {
			let s = Math.min(r - this.pos, i - o);
			if (s === r) {
				if (i - o < 2 * r && e.byteLength - o >= r) {
					n.set(i === r ? e : e.subarray(o, o + r)), this.process(t, 0), n.fill(0), o += r, a = !0;
					continue;
				}
				let s = A(e);
				for (; r <= i - o; o += r) this.process(s, o);
				a = !0;
			} else n.set(o === 0 && s === i ? e : e.subarray(o, o + s), this.pos), this.pos += s, o += s, this.pos === r && (this.process(t, 0), this.pos = 0, a = !0);
		}
		return this.length += e.length, a && this.roundClean(), this;
	}
	digestInto(e) {
		D(this), O(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, t.fill(0, a), this.padOffset > r - a && (this.process(n, 0), t.fill(0)), function(e, t, n, r) {
			let i = dt(n), a = en(n);
			e.setUint32(t, r ? a : i, r), e.setUint32(t + 4, r ? i : a, r);
		}(n, r - 8, this.length * 8, i), this.process(n, 0), this.roundClean();
		let o = this.outputLen, s = o / 4, c = this.get();
		if (o % 4 || s > c.length) throw Error("invalid outputLen");
		for (let t = 0, n = 0; t < s; t++, n += 4) {
			let r = c[t];
			i ? (e[n] = r, e[n + 1] = r >>> 8, e[n + 2] = r >>> 16, e[n + 3] = r >>> 24) : (e[n] = r >>> 24, e[n + 1] = r >>> 16, e[n + 2] = r >>> 8, e[n + 3] = r);
		}
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneIntoMeta(e) {
		let { buffer: t, length: n, finished: r, destroyed: i, pos: a } = this;
		return e.destroyed = i, e.finished = r, e.length = n, e.pos = a, a && e.buffer.set(t), e;
	}
	clone() {
		return this._cloneInto();
	}
};
function I(e, t, n) {
	let r = 0;
	for (let n = 2, i = 0; i < e.length; n++) {
		let a = 2;
		for (; n % a;) a++;
		if (a === n) {
			let a = t(n) % 1 * 2 ** 32 | 0;
			e[i++] = a, r = (r << 5) - r + a | 0;
		}
	}
	if (r !== n) throw Error("invalid SHA2 constants");
	return e;
}
var L = /* @__PURE__ */ I(/* @__PURE__ */ new Uint32Array(8), Math.sqrt, -0x5a65adff), 
// ../../node_modules/.pnpm/@noble+hashes@2.5.1/node_modules/@noble/hashes/sha2.js
R = /* @__PURE__ */ I(/* @__PURE__ */ new Int32Array(64), Math.cbrt, -366505483), z = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64)), B = !1;
function tn(e, t, n) {
	e[t] = n >>> 24, e[t + 1] = n >>> 16, e[t + 2] = n >>> 8, e[t + 3] = n;
}
var nn = /* @__PURE__ */ new Int32Array(8);
function V(e, t) {
	let n = e[0], r = e[1], i = e[2], a = e[3], o = e[4], s = e[5], c = e[6], l = e[7], u = 0, d = 0;
	for (let e = 0; e < 64; e += 2) {
		let f = e & 15, p = t[f];
		if (e >= 16) {
			let e = t[f + 1 & 15], n = t[f + 14 & 15];
			p = (p + ((e >>> 7 | e << 25) ^ (e >>> 18 | e << 14) ^ e >>> 3) | 0) + (t[f + 9 & 15] + ((n >>> 17 | n << 15) ^ (n >>> 19 | n << 13) ^ n >>> 10) | 0) | 0, t[f] = p;
		}
		u = ((l + R[e] | 0) + p | 0) + (c ^ o & (s ^ c)) | 0, u = u + ((o >>> 6 | o << 26) ^ (o >>> 11 | o << 21) ^ (o >>> 25 | o << 7)) | 0, d = ((n >>> 2 | n << 30) ^ (n >>> 13 | n << 19) ^ (n >>> 22 | n << 10)) + (n & r ^ i & (n ^ r)) | 0, l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		let m = e + 1 & 15, h = t[m];
		if (e >= 16) {
			let e = t[m + 1 & 15], n = t[m + 14 & 15];
			h = (h + ((e >>> 7 | e << 25) ^ (e >>> 18 | e << 14) ^ e >>> 3) | 0) + (t[m + 9 & 15] + ((n >>> 17 | n << 15) ^ (n >>> 19 | n << 13) ^ n >>> 10) | 0) | 0, t[m] = h;
		}
		u = ((l + R[e + 1] | 0) + h | 0) + (c ^ o & (s ^ c)) | 0, u = u + ((o >>> 6 | o << 26) ^ (o >>> 11 | o << 21) ^ (o >>> 25 | o << 7)) | 0, d = ((n >>> 2 | n << 30) ^ (n >>> 13 | n << 19) ^ (n >>> 22 | n << 10)) + (n & r ^ i & (n ^ r)) | 0, l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
	}
	e[0] = n + e[0] | 0, e[1] = r + e[1] | 0, e[2] = i + e[2] | 0, e[3] = a + e[3] | 0, e[4] = o + e[4] | 0, e[5] = s + e[5] | 0, e[6] = c + e[6] | 0, e[7] = l + e[7] | 0;
}
function rn(e, t, n, r, i, a) {
	a.set(n);
	for (let n = 0;; n += 64) {
		let r = Math.min(64, Math.max(0, t - n)), o = 0;
		for (; o + 4 <= r; o += 4) {
			let t = n + o;
			i[o >>> 2] = e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3];
		}
		for (let e = o >>> 2; e < 16; e++) i[e] = 0;
		let s = 0, c = 24;
		for (; o < r; o++, c -= 8) s |= e[n + o] << c;
		t >= n && r < 64 && (i[o >>> 2] = s | 128 << c);
		let l = t - n < 56;
		if (l && (i[15] = t * 8), V(a, i), l) break;
	}
	let o = new Uint8Array(r);
	for (let e = 0; e < r; e += 4) tn(o, e, a[e >>> 2]);
	return o;
}
var an = class extends F {
	S;
	constructor(e, t) {
		super(64, e, 8, !1);
		let n = /* @__PURE__ */ new Int32Array(8);
		n.set(t), this.S = n;
	}
	get() {
		return this.S;
	}
	_cloneInto(e) {
		return (e ||= new this.constructor()).S.set(this.S), this._cloneIntoMeta(e);
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) z[n] = e.getInt32(t, !1);
		V(this.S, z);
	}
	roundClean() {
		for (let e = 0; e < 16; e++) z[e] = 0;
	}
	destroy() {
		this.destroyed = !0, this.buffer.fill(0);
		for (let e = 0; e < 8; e++) this.S[e] = 0;
	}
}, on = class extends an {
	constructor() {
		super(32, L);
	}
}, H = /* @__PURE__ */ function(e, t) {
	let n = e.outputLen;
	return lt(e, 119, (e, r) => function(e, t, n, r) {
		let i = !B, a = i ? z : /* @__PURE__ */ new Int32Array(16), o = i ? nn : /* @__PURE__ */ new Int32Array(8);
		i && (B = !0);
		try {
			return rn(e, t, n, r, a, o);
		} finally {
			for (let e = 0; e < 16; e++) a[e] = 0;
			for (let e = 0; e < 8; e++) o[e] = 0;
			i && (B = !1);
		}
	}(e, r, t, n));
}(/* @__PURE__ */ M(() => new on(), { oid: Uint8Array.from([
	6,
	9,
	96,
	134,
	72,
	1,
	101,
	3,
	4,
	2,
	1
]) }), L), 
// ../../node_modules/.pnpm/@noble+hashes@2.5.1/node_modules/@noble/hashes/legacy.js
U = /* @__PURE__ */ Uint32Array.from([
	0x67452301,
	0xefcdab89,
	0x98badcfe,
	271733878,
	0xc3d2e1f0
]), W = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64)), sn = class extends F {
	A = U[0] | 0;
	B = U[1] | 0;
	C = U[2] | 0;
	D = U[3] | 0;
	E = U[4] | 0;
	constructor() {
		super(64, 20, 8, !1);
	}
	get() {
		let { A: e, B: t, C: n, D: r, E: i } = this;
		return [
			e,
			t,
			n,
			r,
			i
		];
	}
	set(e, t, n, r, i) {
		this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0, this.E = i | 0;
	}
	_cloneInto(e) {
		return (e ||= new this.constructor()).set(...this.get()), this._cloneIntoMeta(e);
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) W[n] = e.getInt32(t, !1);
		let { A: n, B: r, C: i, D: a, E: o } = this, s, c;
		for (let e = 0; e < 15; e += 5) o = (((o + 0x5a827999 | 0) + W[e] | 0) + (a ^ r & (i ^ a)) | 0) + (n << 5 | n >>> 27) | 0, r = r << 30 | r >>> 2, a = (((a + 0x5a827999 | 0) + W[e + 1] | 0) + (i ^ n & (r ^ i)) | 0) + (o << 5 | o >>> 27) | 0, n = n << 30 | n >>> 2, i = (((i + 0x5a827999 | 0) + W[e + 2] | 0) + (r ^ o & (n ^ r)) | 0) + (a << 5 | a >>> 27) | 0, o = o << 30 | o >>> 2, r = (((r + 0x5a827999 | 0) + W[e + 3] | 0) + (n ^ a & (o ^ n)) | 0) + (i << 5 | i >>> 27) | 0, a = a << 30 | a >>> 2, n = (((n + 0x5a827999 | 0) + W[e + 4] | 0) + (o ^ i & (a ^ o)) | 0) + (r << 5 | r >>> 27) | 0, i = i << 30 | i >>> 2;
		o = (((o + 0x5a827999 | 0) + W[15] | 0) + (a ^ r & (i ^ a)) | 0) + (n << 5 | n >>> 27) | 0, r = r << 30 | r >>> 2, s = W[13] ^ W[8] ^ W[2] ^ W[0], c = W[0] = s << 1 | s >>> 31, a = (((a + 0x5a827999 | 0) + c | 0) + (i ^ n & (r ^ i)) | 0) + (o << 5 | o >>> 27) | 0, n = n << 30 | n >>> 2, s = W[14] ^ W[9] ^ W[3] ^ W[1], c = W[1] = s << 1 | s >>> 31, i = (((i + 0x5a827999 | 0) + c | 0) + (r ^ o & (n ^ r)) | 0) + (a << 5 | a >>> 27) | 0, o = o << 30 | o >>> 2, s = W[15] ^ W[10] ^ W[4] ^ W[2], c = W[2] = s << 1 | s >>> 31, r = (((r + 0x5a827999 | 0) + c | 0) + (n ^ a & (o ^ n)) | 0) + (i << 5 | i >>> 27) | 0, a = a << 30 | a >>> 2, s = W[0] ^ W[11] ^ W[5] ^ W[3], c = W[3] = s << 1 | s >>> 31, n = (((n + 0x5a827999 | 0) + c | 0) + (o ^ i & (a ^ o)) | 0) + (r << 5 | r >>> 27) | 0, i = i << 30 | i >>> 2;
		for (let e = 20; e < 40; e += 5) s = W[e + 13 & 15] ^ W[e + 8 & 15] ^ W[e + 2 & 15] ^ W[e & 15], c = W[e & 15] = s << 1 | s >>> 31, o = (((o + 0x6ed9eba1 | 0) + c | 0) + (r ^ i ^ a) | 0) + (n << 5 | n >>> 27) | 0, r = r << 30 | r >>> 2, s = W[e + 14 & 15] ^ W[e + 9 & 15] ^ W[e + 3 & 15] ^ W[e + 1 & 15], c = W[e + 1 & 15] = s << 1 | s >>> 31, a = (((a + 0x6ed9eba1 | 0) + c | 0) + (n ^ r ^ i) | 0) + (o << 5 | o >>> 27) | 0, n = n << 30 | n >>> 2, s = W[e + 15 & 15] ^ W[e + 10 & 15] ^ W[e + 4 & 15] ^ W[e + 2 & 15], c = W[e + 2 & 15] = s << 1 | s >>> 31, i = (((i + 0x6ed9eba1 | 0) + c | 0) + (o ^ n ^ r) | 0) + (a << 5 | a >>> 27) | 0, o = o << 30 | o >>> 2, s = W[e & 15] ^ W[e + 11 & 15] ^ W[e + 5 & 15] ^ W[e + 3 & 15], c = W[e + 3 & 15] = s << 1 | s >>> 31, r = (((r + 0x6ed9eba1 | 0) + c | 0) + (a ^ o ^ n) | 0) + (i << 5 | i >>> 27) | 0, a = a << 30 | a >>> 2, s = W[e + 1 & 15] ^ W[e + 12 & 15] ^ W[e + 6 & 15] ^ W[e + 4 & 15], c = W[e + 4 & 15] = s << 1 | s >>> 31, n = (((n + 0x6ed9eba1 | 0) + c | 0) + (i ^ a ^ o) | 0) + (r << 5 | r >>> 27) | 0, i = i << 30 | i >>> 2;
		for (let e = 40; e < 60; e += 5) s = W[e + 13 & 15] ^ W[e + 8 & 15] ^ W[e + 2 & 15] ^ W[e & 15], c = W[e & 15] = s << 1 | s >>> 31, o = (((o + -0x70e44324 | 0) + c | 0) + (r & i | a & (r | i)) | 0) + (n << 5 | n >>> 27) | 0, r = r << 30 | r >>> 2, s = W[e + 14 & 15] ^ W[e + 9 & 15] ^ W[e + 3 & 15] ^ W[e + 1 & 15], c = W[e + 1 & 15] = s << 1 | s >>> 31, a = (((a + -0x70e44324 | 0) + c | 0) + (n & r | i & (n | r)) | 0) + (o << 5 | o >>> 27) | 0, n = n << 30 | n >>> 2, s = W[e + 15 & 15] ^ W[e + 10 & 15] ^ W[e + 4 & 15] ^ W[e + 2 & 15], c = W[e + 2 & 15] = s << 1 | s >>> 31, i = (((i + -0x70e44324 | 0) + c | 0) + (o & n | r & (o | n)) | 0) + (a << 5 | a >>> 27) | 0, o = o << 30 | o >>> 2, s = W[e & 15] ^ W[e + 11 & 15] ^ W[e + 5 & 15] ^ W[e + 3 & 15], c = W[e + 3 & 15] = s << 1 | s >>> 31, r = (((r + -0x70e44324 | 0) + c | 0) + (a & o | n & (a | o)) | 0) + (i << 5 | i >>> 27) | 0, a = a << 30 | a >>> 2, s = W[e + 1 & 15] ^ W[e + 12 & 15] ^ W[e + 6 & 15] ^ W[e + 4 & 15], c = W[e + 4 & 15] = s << 1 | s >>> 31, n = (((n + -0x70e44324 | 0) + c | 0) + (i & a | o & (i | a)) | 0) + (r << 5 | r >>> 27) | 0, i = i << 30 | i >>> 2;
		for (let e = 60; e < 80; e += 5) s = W[e + 13 & 15] ^ W[e + 8 & 15] ^ W[e + 2 & 15] ^ W[e & 15], c = W[e & 15] = s << 1 | s >>> 31, o = (((o + -899497514 | 0) + c | 0) + (r ^ i ^ a) | 0) + (n << 5 | n >>> 27) | 0, r = r << 30 | r >>> 2, s = W[e + 14 & 15] ^ W[e + 9 & 15] ^ W[e + 3 & 15] ^ W[e + 1 & 15], c = W[e + 1 & 15] = s << 1 | s >>> 31, a = (((a + -899497514 | 0) + c | 0) + (n ^ r ^ i) | 0) + (o << 5 | o >>> 27) | 0, n = n << 30 | n >>> 2, s = W[e + 15 & 15] ^ W[e + 10 & 15] ^ W[e + 4 & 15] ^ W[e + 2 & 15], c = W[e + 2 & 15] = s << 1 | s >>> 31, i = (((i + -899497514 | 0) + c | 0) + (o ^ n ^ r) | 0) + (a << 5 | a >>> 27) | 0, o = o << 30 | o >>> 2, s = W[e & 15] ^ W[e + 11 & 15] ^ W[e + 5 & 15] ^ W[e + 3 & 15], c = W[e + 3 & 15] = s << 1 | s >>> 31, r = (((r + -899497514 | 0) + c | 0) + (a ^ o ^ n) | 0) + (i << 5 | i >>> 27) | 0, a = a << 30 | a >>> 2, s = W[e + 1 & 15] ^ W[e + 12 & 15] ^ W[e + 6 & 15] ^ W[e + 4 & 15], c = W[e + 4 & 15] = s << 1 | s >>> 31, n = (((n + -899497514 | 0) + c | 0) + (i ^ a ^ o) | 0) + (r << 5 | r >>> 27) | 0, i = i << 30 | i >>> 2;
		this.set(n + this.A | 0, r + this.B | 0, i + this.C | 0, a + this.D | 0, o + this.E | 0);
	}
	roundClean() {
		for (let e = 0; e < 16; e++) W[e] = 0;
	}
	destroy() {
		this.destroyed = !0, this.set(0, 0, 0, 0, 0), this.buffer.fill(0);
	}
}, cn = /* @__PURE__ */ M(() => new sn()), G = /* @__PURE__ */ new Int32Array([
	0xd76aa478,
	0xe8c7b756,
	606105819,
	0xc1bdceee,
	0xf57c0faf,
	0x4787c62a,
	0xa8304613,
	0xfd469501,
	0x698098d8,
	0x8b44f7af,
	0xffff5bb1,
	0x895cd7be,
	0x6b901122,
	0xfd987193,
	0xa679438e,
	0x49b40821,
	0xf61e2562,
	0xc040b340,
	643717713,
	0xe9b6c7aa,
	0xd62f105d,
	38016083,
	0xd8a1e681,
	0xe7d3fbc8,
	568446438,
	0xc33707d6,
	0xf4d50d87,
	0x455a14ed,
	0xa9e3e905,
	0xfcefa3f8,
	0x676f02d9,
	0x8d2a4c8a,
	0xfffa3942,
	0x8771f681,
	0x6d9d6122,
	0xfde5380c,
	0xa4beea44,
	0x4bdecfa9,
	0xf6bb4b60,
	0xbebfbc70,
	681279174,
	0xeaa127fa,
	0xd4ef3085,
	76029189,
	0xd9d4d039,
	0xe6db99e5,
	530742520,
	0xc4ac5665,
	0xf4292244,
	0x432aff97,
	0xab9423a7,
	0xfc93a039,
	0x655b59c3,
	0x8f0ccc92,
	0xffeff47d,
	0x85845dd1,
	0x6fa87e4f,
	0xfe2ce6e0,
	0xa3014314,
	0x4e0811a1,
	0xf7537e82,
	0xbd3af235,
	718787259,
	0xeb86d391
]), K = (e, t, n, r, i, a) => {
	let o = (e + i | 0) + (r ^ t & (n ^ r)) | 0;
	return t + (o << a | o >>> 32 - a) | 0;
}, q = (e, t, n, r, i, a) => {
	let o = (e + i | 0) + (t & r ^ n & ~r) | 0;
	return t + (o << a | o >>> 32 - a) | 0;
}, J = (e, t, n, r, i, a) => {
	let o = (e + i | 0) + (t ^ n ^ r) | 0;
	return t + (o << a | o >>> 32 - a) | 0;
}, Y = (e, t, n, r, i, a) => {
	let o = (e + i | 0) + (n ^ (t | ~r)) | 0;
	return t + (o << a | o >>> 32 - a) | 0;
}, X = /* @__PURE__ */ U.slice(0, 4), Z = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64)), ln = class extends F {
	A = X[0] | 0;
	B = X[1] | 0;
	C = X[2] | 0;
	D = X[3] | 0;
	constructor() {
		super(64, 16, 8, !0);
	}
	get() {
		let { A: e, B: t, C: n, D: r } = this;
		return [
			e,
			t,
			n,
			r
		];
	}
	set(e, t, n, r) {
		this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0;
	}
	_cloneInto(e) {
		return (e ||= new this.constructor()).set(...this.get()), this._cloneIntoMeta(e);
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) Z[n] = e.getInt32(t, !0);
		let { A: n, B: r, C: i, D: a } = this;
		for (let e = 0; e < 16; e += 4) n = K(n, r, i, a, G[e] + Z[e] | 0, 7), a = K(a, n, r, i, G[e + 1] + Z[e + 1] | 0, 12), i = K(i, a, n, r, G[e + 2] + Z[e + 2] | 0, 17), r = K(r, i, a, n, G[e + 3] + Z[e + 3] | 0, 22);
		for (let e = 16; e < 32; e += 4) n = q(n, r, i, a, G[e] + Z[5 * e + 1 & 15] | 0, 5), a = q(a, n, r, i, G[e + 1] + Z[5 * (e + 1) + 1 & 15] | 0, 9), i = q(i, a, n, r, G[e + 2] + Z[5 * (e + 2) + 1 & 15] | 0, 14), r = q(r, i, a, n, G[e + 3] + Z[5 * (e + 3) + 1 & 15] | 0, 20);
		for (let e = 32; e < 48; e += 4) n = J(n, r, i, a, G[e] + Z[3 * e + 5 & 15] | 0, 4), a = J(a, n, r, i, G[e + 1] + Z[3 * (e + 1) + 5 & 15] | 0, 11), i = J(i, a, n, r, G[e + 2] + Z[3 * (e + 2) + 5 & 15] | 0, 16), r = J(r, i, a, n, G[e + 3] + Z[3 * (e + 3) + 5 & 15] | 0, 23);
		for (let e = 48; e < 64; e += 4) n = Y(n, r, i, a, G[e] + Z[7 * e & 15] | 0, 6), a = Y(a, n, r, i, G[e + 1] + Z[7 * (e + 1) & 15] | 0, 10), i = Y(i, a, n, r, G[e + 2] + Z[7 * (e + 2) & 15] | 0, 15), r = Y(r, i, a, n, G[e + 3] + Z[7 * (e + 3) & 15] | 0, 21);
		this.set(n + this.A | 0, r + this.B | 0, i + this.C | 0, a + this.D | 0);
	}
	roundClean() {
		for (let e = 0; e < 16; e++) Z[e] = 0;
	}
	destroy() {
		this.destroyed = !0, this.set(0, 0, 0, 0), this.buffer.fill(0);
	}
}, un = /* @__PURE__ */ M(() => new ln()), dn = class e {
	static instance = new e();
	constructor() {}
	static getInstance() {
		return this.instance;
	}
	calculate(e, t, n) {
		let r = j(t), i = j(n), a;
		switch (e) {
			case "hmacsha1":
				a = P(cn, r, i);
				break;
			case "hmacsha256":
				a = P(H, r, i);
				break;
			default: a = P(un, r, i);
		}
		return function(e) {
			if (E(e), st) return e.toHex();
			let t = [], n = "";
			for (let r of e) t.push(ct[r]), t.length === 4096 && (n += t.join(""), t.length = 0);
			return n + t.join("");
		}(a);
	}
}.getInstance(), er = class e {
	static instance = new e();
	constructor() {}
	static getInstance() {
		return this.instance;
	}
	bytesToVerifierString(e) {
		let t = "";
		for (let n = 0; n < e.length; n++) t += "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-._~"[e[n] % 66];
		return t;
	}
	generateVerifier(e) {
		let t = ut(e);
		return this.bytesToVerifierString(t);
	}
	generateChallenge(e) {
		let t = H(j(e));
		return u.encode(t);
	}
	generateCodePair(e = 43) {
		if (e < 43 || e > 128) throw `Expected a length between 43 and 128. Received ${e}.`;
		let t = this.generateVerifier(e);
		return {
			codeVerifier: t,
			codeChallenge: this.generateChallenge(t)
		};
	}
	verifyChallenge(e, t) {
		return this.generateChallenge(e) === t;
	}
}.getInstance(), 
// src/lib/plugins/message.ts
tr = d.mixin({
	toast: !0,
	position: "top",
	showConfirmButton: !1,
	timer: 2e3,
	timerProgressBar: !1,
	didOpen: (e) => {
		e.addEventListener("mouseenter", d.stopTimer), e.addEventListener("mouseleave", d.resumeTimer);
	}
}), Q = (e) => e === f.SYSTEM ? "auto" : e, nr = class e {
	static _instance = null;
	static _initialized = !1;
	theme;
	constructor(e) {
		this.theme = Q(e);
	}
	static initialize(t) {
		if (e._initialized) throw Error("RouterUtilities has already been initialized");
		return e._instance = new e(t), e._initialized = !0, e._instance;
	}
	static getInstance() {
		if (!e._instance) throw Error("RouterUtilities not initialized. Call initialize() first.");
		return e._instance;
	}
	setTheme(e) {
		this.theme = Q(e);
	}
	information(e, t, n) {
		return d.fire({
			title: e,
			text: t,
			position: "top",
			icon: n,
			theme: this.theme,
			timer: 5e3,
			showConfirmButton: !1,
			showClass: { popup: "animate__animated animate__fadeIn" },
			hideClass: { popup: "animate__animated animate__fadeOut" }
		});
	}
	info(e, t = "") {
		return this.information(e, t, "info");
	}
	error(e, t = "") {
		return this.information(e, t, "error");
	}
	warning(e, t = "") {
		return this.information(e, t, "warning");
	}
	success(e, t = "") {
		return this.information(e, t, "success");
	}
	question(e, t = "") {
		return this.information(e, t, "question");
	}
	getConfirmButtonColor() {
		return this.theme === "light" ? "#6750A4" : "#2563eb";
	}
	standardDeleteNotify(e, t) {
		d.fire({
			title: "确定删除?",
			text: "您将无法恢复此操作！",
			icon: "warning",
			theme: this.theme,
			showCancelButton: !0,
			confirmButtonColor: this.getConfirmButtonColor(),
			cancelButtonColor: "#d33",
			confirmButtonText: "是的, 删除!",
			cancelButtonText: "取消"
		}).then((n) => {
			n.value ? e() : t && t();
		});
	}
	signOutNotify(e, t) {
		d.fire({
			title: "要走了么?",
			text: "您确定要退出系统！",
			icon: "warning",
			theme: this.theme,
			showCancelButton: !0,
			confirmButtonColor: this.getConfirmButtonColor(),
			cancelButtonColor: "#d33",
			confirmButtonText: "是的",
			cancelButtonText: "取消"
		}).then((n) => {
			n.value ? e() : t && t();
		});
	}
	tokenExpiresNotify(e, t, n, r) {
		d.fire({
			title: e,
			text: t,
			icon: n,
			theme: this.theme,
			showClass: { popup: "animate__animated animate__fadeInDown" },
			hideClass: { popup: "animate__animated animate__fadeOutUp" },
			confirmButtonText: "已阅!",
			willClose: () => {
				r();
			}
		});
	}
}.initialize(f.LIGHT), $ = class e {
	static _instance = null;
	static _initialized = !1;
	theme;
	constructor(e) {
		this.theme = Q(e);
	}
	static initialize(t) {
		if (e._initialized) throw Error("RouterUtilities has already been initialized");
		return e._instance = new e(t), e._initialized = !0, e._instance;
	}
	static getInstance() {
		if (!e._instance) throw Error("RouterUtilities not initialized. Call initialize() first.");
		return e._instance;
	}
	setTheme(e) {
		this.theme = Q(e);
	}
	information(e, t) {
		return tr.fire({
			icon: t,
			title: e,
			theme: this.theme
		});
	}
	info(e) {
		return this.information(e, "info");
	}
	error(e) {
		return this.information(e, "error");
	}
	warning(e) {
		return this.information(e, "warning");
	}
	success(e) {
		return this.information(e, "success");
	}
	question(e) {
		return this.information(e, "question");
	}
}.initialize(f.LIGHT), rr = (e) => {
	nr.setTheme(e), $.setTheme(e);
};
export { et as AbstractService, ee as AuthorizationGrantTypeEnum, r as AuthorizationTokenEnum, tt as AvatarUtils, se as Axios, ne as BuildInScopeEnum, te as ClientAuthenticationMethodEnum, y as ContentTypes, de as HttpConfig, h as HttpMethodEnum, re as IN_BROWSER, v as MediaTypes, n as OperationEnum, er as PKCE, g as RequestBodyEnum, it as SM2Utils, at as SM4Utils, x as Service, dn as SignatureUtils, t as StatusEnum, d as Swal, f as ThemeModeEnum, rr as changeSwalTheme, ue as isSuccess, le as logResponse, e as moment, nr as notify, ce as parseResponseStatus, $ as toast };
