// src/resolver.ts
var e = [
	"HBitsGalaxy",
	"HBitsGhostFibers",
	"HBitsPrismaticBurst",
	"HBitsThreads",
	"HParticles",
	"HSignInBackground"
];
function t() {
	return {
		type: "component",
		resolve: (t) => {
			if (t.startsWith("H") && function(t) {
				return e.includes(t);
			}(t)) {
				let e = t, n = ["@herodotus/extensions/style.css"];
				return {
					name: e,
					from: "@herodotus/extensions",
					sideEffects: n.length > 0 ? n : void 0
				};
			}
		}
	};
}
export { t as HerodotusExtensionResolver, t as default };
