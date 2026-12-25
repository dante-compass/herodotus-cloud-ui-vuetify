import { AbstractService as e, HttpConfig as t, RequestBodyEnum as n, Service as r } from "@herodotus/core";
// src/enums/application.ts
var i = /* @__PURE__ */ function(e) {
	return e[e.OTHERS = 0] = "OTHERS", e[e.MAN = 1] = "MAN", e[e.WOMAN = 2] = "WOMAN", e;
}({}), a = /* @__PURE__ */ function(e) {
	return e[e.ANNOUNCEMENT = 0] = "ANNOUNCEMENT", e[e.DIALOGUE = 1] = "DIALOGUE", e;
}({}), 
// src/lib/modules/authorize.ts
o = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUaa() + "/authorize/application";
	}
}, s = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUaa() + "/authorize/scope";
	}
	getAssignedAddress() {
		return this.getBaseAddress() + "/assigned";
	}
	getScopeCodePath(e) {
		return this.getParamPath(this.getBaseAddress(), e);
	}
	fetchByScopeCode(e) {
		return this.getConfig().getHttp().get(this.getScopeCodePath(e));
	}
	assigned(e) {
		return this.getConfig().getHttp().post(this.getAssignedAddress(), e);
	}
}, c = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUaa() + "/authorize/authorization";
	}
}, l = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUaa() + "/authorize/compliance";
	}
}, u = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUaa() + "/authorize/audit";
	}
}, d = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUaa() + "/authorize/passkey";
	}
}, f = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUaa() + "/authorize/persistent";
	}
}, p = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUaa() + "/authorize/resource";
	}
	getResourceCodePath(e) {
		return this.getParamPath(this.getBaseAddress(), e);
	}
	fetchByResourceCode(e) {
		return this.getConfig().getHttp().get(this.getResourceCodePath(e));
	}
}, m = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUaa() + "/authorize/supported";
	}
	getScopeCodePath(e) {
		return this.getParamPath(this.getBaseAddress(), e);
	}
	fetchByScopeCode(e) {
		return this.getConfig().getHttp().get(this.getScopeCodePath(e));
	}
}, 
// src/lib/modules/hr.ts
h = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUpms() + "/hr/organization";
	}
}, g = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUpms() + "/hr/department";
	}
}, _ = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUpms() + "/hr/employee";
	}
	getAssignedAddress() {
		return this.getBaseAddress() + "/assigned";
	}
	getAllocatableAddress() {
		return this.getBaseAddress() + "/allocatable";
	}
	getEmployeeNamePath(e) {
		return this.getParamPath(this.getBaseAddress(), e);
	}
	fetchByEmployeeName(e) {
		return this.getConfig().getHttp().get(this.getEmployeeNamePath(e));
	}
	fetchAssignedByPage(e, t = {}) {
		let n = Object.assign(e, t);
		return this.getConfig().getHttp().get(this.getAssignedAddress(), n);
	}
	deleteAllocatable(e) {
		return this.getConfig().getHttp().delete(this.getAllocatableAddress(), e);
	}
	saveAllocatable(e) {
		return this.getConfig().getHttp().post(this.getAllocatableAddress(), e);
	}
	authorizeUser(e) {
		return this.getConfig().getHttp().put(this.getBaseAddress(), e, { requestBody: n.FORM_URLENCODED });
	}
}, v = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUpms() + "/";
	}
}, 
// src/lib/modules/security.ts
y = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUpms() + "/security/permission";
	}
}, b = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUpms() + "/security/role";
	}
	getRoleCodePath(e) {
		return this.getParamPath(this.getBaseAddress(), e);
	}
	fetchByRoleCode(e) {
		return this.getConfig().getHttp().get(this.getRoleCodePath(e));
	}
}, x = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUpms() + "/security/user";
	}
	getUsernameAddress() {
		return this.getBaseAddress() + "/sign-in";
	}
	getChangePasswordAddress() {
		return this.getBaseAddress() + "/change-password";
	}
	getUsernamePath(e) {
		return this.getParamPath(this.getUsernameAddress(), e);
	}
	fetchByUsername(e) {
		return this.getConfig().getHttp().get(this.getUsernamePath(e));
	}
	changePassword(e, t) {
		return this.getConfig().getHttp().put(this.getChangePasswordAddress(), {
			userId: e,
			password: t
		}, { requestBody: n.FORM_URLENCODED });
	}
}, S = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUpms() + "/security/attribute";
	}
}, C = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUpms() + "/security/default-role";
	}
}, w = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUpms() + "/security/element";
	}
	getResourcesAddress() {
		return this.getBaseAddress() + "/resources";
	}
	fetchById(e) {
		return this.getConfig().getHttp().get(this.getIdPath(e));
	}
	findResourcesByRoles(e) {
		return this.getConfig().getHttp().get(this.getResourcesAddress(), { roles: e });
	}
}, T = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUaa() + "/security/tenant/datasource";
	}
	getTenantIdPath(e) {
		return this.getParamPath(this.getBaseAddress(), e);
	}
	fetchByTenantId(e) {
		return this.getConfig().getHttp().get(this.getTenantIdPath(e));
	}
}, E = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUpms() + "/security/dictionary";
	}
	getItemsAddress() {
		return this.getBaseAddress() + "/items";
	}
	getCategoryPath(e) {
		return this.getParamPath(this.getItemsAddress(), e);
	}
	fetchByCategory(e) {
		return this.getConfig().getHttp().get(this.getCategoryPath(e));
	}
	fetchCategories(e) {
		return this.getConfig().getHttp().get(this.getItemsAddress(), { categories: e });
	}
}, D = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getUpms() + "/security/social/binding";
	}
}, 
// src/lib/modules/workflow.ts
O = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getBpmn(!0, !0) + "/task";
	}
	getToDoTasksAddress() {
		return this.getBaseAddress() + "/todo";
	}
	getCompletedTasksAddress() {
		return this.getBaseAddress() + "/completed";
	}
	fetchToDoTasksByPage(e, t = {}) {
		let n = Object.assign(e, t);
		return this.getConfig().getHttp().get(this.getToDoTasksAddress(), n);
	}
	fetchCompletedTasksByPage(e, t = {}) {
		let n = Object.assign(e, t);
		return this.getConfig().getHttp().get(this.getCompletedTasksAddress(), n);
	}
}, 
// src/lib/modules/manage.ts
k = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getManage() + "/manage/pki/certificate";
	}
	getAliasAddress() {
		return this.getBaseAddress() + "/alias";
	}
	getCategoryAddress() {
		return this.getBaseAddress() + "/category";
	}
	findByAlias(e) {
		return this.getConfig().getHttp().get(this.getAliasAddress(), { alias: e });
	}
	findAllByCertificateCategory(e) {
		return this.getConfig().getHttp().get(this.getCategoryAddress(), { certificateCategory: e });
	}
}, A = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getManage() + "/manage/pki/certificate-file";
	}
	getDownloadAddress() {
		return this.getBaseAddress() + "/download";
	}
	download(e, t) {
		return t ? this.getConfig().getHttp().post(this.getDownloadAddress(), e, { requestBody: n.JSON }, {
			responseType: "blob",
			onDownloadProgress: t
		}) : this.getConfig().getHttp().post(this.getDownloadAddress(), e);
	}
}, j = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getManage() + "/manage/task/definition";
	}
	getToggleAddress() {
		return this.getBaseAddress() + "/toggle";
	}
	toggle(e) {
		return this.getConfig().getHttp().put(this.getToggleAddress(), e);
	}
}, M = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getManage() + "/manage/task/execution-history";
	}
}, 
// src/lib/modules/message.ts
N = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getMsg() + "/message/dialogue/contact";
	}
}, P = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getMsg() + "/message/dialogue/detail";
	}
	getDeleteDialoguePath(e) {
		return this.getParamPath(this.getBaseAddress(), e);
	}
	deleteDialogueById(e) {
		return this.getConfig().getHttp().delete(this.getDeleteDialoguePath(e));
	}
}, F = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getMsg() + "/message/notification";
	}
	getAllReadAddress() {
		return this.getBaseAddress() + "/all-read";
	}
	setAllRead(e) {
		return this.getConfig().getHttp().put(this.getAllReadAddress(), { userId: e }, { requestBody: n.FORM_URLENCODED });
	}
}, I = class e {
	static instance;
	config = {};
	constructor(e) {
		this.config = e;
	}
	static getInstance(t) {
		return this.instance ??= new e(t), this.instance;
	}
	getBaseAddress() {
		return this.config.getMsg() + "/message/websocket";
	}
	getStatAddress() {
		return this.getBaseAddress() + "/stat";
	}
	fetchAllStat() {
		return this.config.getHttp().get(this.getStatAddress());
	}
}, 
// src/lib/oss.ts
L = class e extends r {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(t) {
		return this.instance ??= new e(t), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getOss() + "/oss/bucket";
	}
	getListAddress() {
		return this.getBaseAddress() + "/list";
	}
	getPolicyAddress() {
		return this.getBaseAddress() + "/policy";
	}
	listBuckets() {
		return this.getConfig().getHttp().get(this.getListAddress());
	}
	createBucket(e) {
		return this.getConfig().getHttp().post(this.getBaseAddress(), e);
	}
	deleteBucket(e) {
		return this.getConfig().getHttp().delete(this.getBaseAddress(), e);
	}
	setBucketPolicy(e) {
		return this.getConfig().getHttp().put(this.getPolicyAddress(), e);
	}
}, R = class e extends r {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(t) {
		return this.instance ??= new e(t), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getOss() + "/oss/object";
	}
	getListV2Address() {
		return this.getBaseAddress() + "/list";
	}
	getMultiDeleteAddress() {
		return this.getBaseAddress() + "/multi";
	}
	getDownloadAddress() {
		return this.getBaseAddress() + "/download";
	}
	getDisplayAddress() {
		return this.getBaseAddress() + "/display";
	}
	getUploadAddress() {
		return this.getBaseAddress() + "/upload";
	}
	getAttributesAddress() {
		return this.getBaseAddress() + "/attributes";
	}
	getLegalHoldAddress() {
		return this.getBaseAddress() + "/legalhold";
	}
	getRetentionAddress() {
		return this.getBaseAddress() + "/retention";
	}
	getListVersionsAddress() {
		return this.getBaseAddress() + "/versions";
	}
	listObjectsV2(e) {
		return this.getConfig().getHttp().get(this.getListV2Address(), e);
	}
	delete(e) {
		return this.getConfig().getHttp().delete(this.getBaseAddress(), e);
	}
	upload(e, t, r) {
		let i = new FormData();
		return i.append("file", t), i.append("bucketName", e), r ? this.getConfig().getHttp().post(this.getUploadAddress(), i, { requestBody: n.FORM_DATA }, { onUploadProgress: r }) : this.getConfig().getHttp().post(this.getUploadAddress(), i, { requestBody: n.FORM_DATA });
	}
	download(e, t) {
		return t ? this.getConfig().getHttp().post(this.getDownloadAddress(), e, { requestBody: n.JSON }, {
			responseType: "blob",
			onDownloadProgress: t
		}) : this.getConfig().getHttp().post(this.getDownloadAddress(), e);
	}
	display(e) {
		return this.getConfig().getHttp().post(this.getDisplayAddress(), e, { requestBody: n.JSON }, { responseType: "blob" });
	}
	batchDelete(e) {
		return this.getConfig().getHttp().delete(this.getMultiDeleteAddress(), e);
	}
	fetchObjectAttributes(e) {
		return this.getConfig().getHttp().get(this.getAttributesAddress(), e);
	}
	setObjectLegalHold(e) {
		return this.getConfig().getHttp().put(this.getLegalHoldAddress(), e);
	}
	setObjectRetention(e) {
		return this.getConfig().getHttp().put(this.getRetentionAddress(), e);
	}
	listObjectVersions(e) {
		return this.getConfig().getHttp().get(this.getListVersionsAddress(), e);
	}
}, z = class e extends r {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(t) {
		return this.instance ??= new e(t), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getOss() + "/oss/multipart-upload";
	}
	getCreateMultipartUploadAddress() {
		return this.getBaseAddress() + "/create";
	}
	getCompleteMultipartUploadAddress() {
		return this.getBaseAddress() + "/complete";
	}
	createChunkUpload(e) {
		return this.getConfig().getHttp().post(this.getCreateMultipartUploadAddress(), e);
	}
	completeChunkUpload(e) {
		return this.getConfig().getHttp().post(this.getCompleteMultipartUploadAddress(), e);
	}
}, 
// src/lib/iot.ts
B = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getIot() + "/iot/product-category";
	}
}, V = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getIot() + "/iot/product";
	}
	getValidateProductKeyAddress() {
		return this.getBaseAddress() + "/validation";
	}
	getToggleAddress() {
		return this.getBaseAddress() + "/toggle";
	}
	getValidateProductKeyPath(e) {
		return this.getParamPath(this.getValidateProductKeyAddress(), e);
	}
	validateProductKey(e) {
		return this.getConfig().getHttp().get(this.getValidateProductKeyPath(e));
	}
	toggle(e) {
		return this.getConfig().getHttp().put(this.getToggleAddress(), e);
	}
}, H = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getIot() + "/iot/device";
	}
	getToggleAddress() {
		return this.getBaseAddress() + "/toggle";
	}
}, U = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getIot() + "/iot/tsl/unit";
	}
}, W = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getIot() + "/iot/tsl/argument";
	}
}, G = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getIot() + "/iot/tsl/function";
	}
	getSetAddress() {
		return this.getBaseAddress() + "/set";
	}
	getInvokeAddress() {
		return this.getBaseAddress() + "/invoke";
	}
	set(e) {
		return this.getConfig().getHttp().put(this.getSetAddress(), e);
	}
	invoke(e) {
		return this.getConfig().getHttp().put(this.getInvokeAddress(), e);
	}
}, K = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getIot() + "/iot/mqtt/category";
	}
}, q = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getIot() + "/iot/mqtt/authority";
	}
}, J = class t extends e {
	static instance;
	constructor(e) {
		super(e);
	}
	static getInstance(e) {
		return this.instance ??= new t(e), this.instance;
	}
	getBaseAddress() {
		return this.getConfig().getIot() + "/iot/mqtt/account";
	}
}, 
// src/lib/main.ts
Y = class e {
	static instance;
	config = {};
	constructor(e) {
		this.config = e;
	}
	static getInstance(t) {
		return this.instance ??= new e(t), this.instance;
	}
	getConfig() {
		return this.config;
	}
	oauth2Application() {
		return o.getInstance(this.config);
	}
	oauth2Scope() {
		return s.getInstance(this.config);
	}
	oauth2Authorization() {
		return c.getInstance(this.config);
	}
	oauth2CredentialRecord() {
		return d.getInstance(this.config);
	}
	oauth2UserLogging() {
		return l.getInstance(this.config);
	}
	oauth2InterfaceAudit() {
		return u.getInstance(this.config);
	}
	oauth2PersistentToken() {
		return f.getInstance(this.config);
	}
	oauth2Resource() {
		return p.getInstance(this.config);
	}
	oauth2SupportedScope() {
		return m.getInstance(this.config);
	}
	sysOrganization() {
		return h.getInstance(this.config);
	}
	sysDepartment() {
		return g.getInstance(this.config);
	}
	sysEmployee() {
		return _.getInstance(this.config);
	}
	sysEmployeeAllocatable() {
		return v.getInstance(this.config);
	}
	sysPermission() {
		return y.getInstance(this.config);
	}
	sysRole() {
		return b.getInstance(this.config);
	}
	sysUser() {
		return x.getInstance(this.config);
	}
	sysAttribute() {
		return S.getInstance(this.config);
	}
	sysDefaultRole() {
		return C.getInstance(this.config);
	}
	sysElement() {
		return w.getInstance(this.config);
	}
	sysDictionary() {
		return E.getInstance(this.config);
	}
	sysTenantDataSource() {
		return T.getInstance(this.config);
	}
	socialBinding() {
		return D.getInstance(this.config);
	}
	dialogueContact() {
		return N.getInstance(this.config);
	}
	dialogueDetail() {
		return P.getInstance(this.config);
	}
	notification() {
		return F.getInstance(this.config);
	}
	webSocketMessage() {
		return I.getInstance(this.config);
	}
	task() {
		return O.getInstance(this.config);
	}
	pkiCertificate() {
		return k.getInstance(this.config);
	}
	pkiCertificateFile() {
		return A.getInstance(this.config);
	}
	ossBucket() {
		return L.getInstance(this.config);
	}
	ossObject() {
		return R.getInstance(this.config);
	}
	ossMultipartUpload() {
		return z.getInstance(this.config);
	}
	iotProductCategory() {
		return B.getInstance(this.config);
	}
	iotProduct() {
		return V.getInstance(this.config);
	}
	iotDevice() {
		return H.getInstance(this.config);
	}
	iotTslUnit() {
		return U.getInstance(this.config);
	}
	iotTslArgument() {
		return W.getInstance(this.config);
	}
	iotTslFunction() {
		return G.getInstance(this.config);
	}
	iotMqttCategory() {
		return K.getInstance(this.config);
	}
	iotMqttAuthority() {
		return q.getInstance(this.config);
	}
	iotMqttAccount() {
		return J.getInstance(this.config);
	}
	taskDefinition() {
		return j.getInstance(this.config);
	}
	taskExecutionHistory() {
		return M.getInstance(this.config);
	}
}, X = (e, n) => {
	let r = new t(e, n);
	return Y.getInstance(r);
};
export { Y as ApiResources, L as BucketService, H as DeviceService, N as DialogueContactService, P as DialogueDetailService, O as ExtendedTaskService, i as GenderEnum, J as MqttAccountService, q as MqttAuthorityService, K as MqttCategoryService, z as MultipartUploadService, a as NotificationCategoryEnum, F as NotificationService, o as OAuth2ApplicationService, c as OAuth2AuthorizationService, d as OAuth2CredentialRecordService, u as OAuth2InterfaceAuditService, f as OAuth2PersistentTokenService, p as OAuth2ResourceService, s as OAuth2ScopeService, m as OAuth2SupportedScopeService, l as OAuth2UserLoggingService, R as ObjectService, A as PkiCertificateFileService, k as PkiCertificateService, B as ProductCategoryService, V as ProductService, D as SocialBindingService, S as SysAttributeService, C as SysDefaultRoleService, g as SysDepartmentService, E as SysDictionaryService, w as SysElementService, v as SysEmployeeAllocatableService, _ as SysEmployeeService, h as SysOrganizationService, y as SysPermissionService, b as SysRoleService, T as SysTenantDataSourceService, x as SysUserService, j as TaskDefinitionService, M as TaskExecutionHistoryService, W as TslArgumentService, G as TslFunctionService, U as TslUnitService, I as WebSocketMessageService, X as createApi };
