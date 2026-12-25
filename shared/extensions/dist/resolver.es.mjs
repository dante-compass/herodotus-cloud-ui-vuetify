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
				let e = ["@herodotus/extensions/style.css"];
				return {
					name: t,
					from: "@herodotus/extensions",
					sideEffects: e.length > 0 ? e : void 0
				};
			}
		}
	};
}
export { t as HerodotusExtensionResolver, t as default };
