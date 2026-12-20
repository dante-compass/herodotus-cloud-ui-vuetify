// src/resolver.ts
var e = [
	"HDate",
	"HDateTime",
	"HDialog",
	"HDivider",
	"HDownloadProgress",
	"HDuration",
	"HMdiIconSelect",
	"HIconButton",
	"HLabel",
	"HLabelItem",
	"HTime",
	"HTreeSelect"
];
function t() {
	return {
		type: "component",
		resolve: (t) => {
			if (t.startsWith("H") && function(t) {
				return e.includes(t);
			}(t)) {
				let e = t, n = [];
				return {
					name: e,
					from: "@herodotus/components",
					sideEffects: n.length > 0 ? n : void 0
				};
			}
		}
	};
}
export { t as HerodotusComponentResolver, t as default };
