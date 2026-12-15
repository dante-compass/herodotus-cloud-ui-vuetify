import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, defineComponent as l, mergeModels as u, mergeProps as d, normalizeClass as f, normalizeProps as ee, onMounted as te, openBlock as p, ref as ne, renderSlot as m, shallowRef as h, toDisplayString as g, unref as _, useModel as v, watch as y, withCtx as b } from "vue";
import { VAutocomplete as x, VBtn as S, VCard as C, VCardActions as re, VCardText as ie, VCol as w, VContainer as T, VDatePicker as E, VDialog as ae, VDivider as D, VExpandXTransition as oe, VIcon as O, VIconBtn as k, VLabel as se, VListItem as ce, VMenu as A, VMessages as le, VNumberInput as ue, VProgressLinear as j, VRow as M, VSelect as N, VSnackbar as P, VTextField as F, VTimePicker as I, VTooltip as L, VTreeview as de } from "vuetify/components";
import { useDate as fe } from "vuetify";
import { moment as R } from "@herodotus/core";
import { debounce as pe, find as me, isArray as he, isEmpty as z, kebabCase as ge } from "lodash-es";
import { defineStore as _e } from "pinia";
import * as ve from "@mdi/js";
// src/HButton/HIconButton.vue
var B = /* @__PURE__ */ l({
	name: "HIconButton",
	components: {
		VTooltip: L,
		VIconBtn: k
	},
	__name: "HIconButton",
	props: {
		color: {},
		tooltip: {},
		location: { default: "bottom" }
	},
	setup(e) {
		return (t, r) => e.tooltip ? (p(), n(_(L), {
			key: 0,
			interactive: "",
			location: e.location
		}, {
			activator: b(({ props: n }) => [c(_(k), d({ color: e.color }, d(n, t.$attrs)), null, 16, ["color"])]),
			default: b(() => [a("span", null, g(e.tooltip), 1)]),
			_: 1
		}, 8, ["location"])) : (p(), n(_(k), ee(d({ key: 1 }, t.$attrs)), null, 16));
	}
});
// src/HButton/index.ts
B.install = (e) => {
	e.component(B.name, B);
};
// src/HDateTime/HDatePicker.vue
var V = /* @__PURE__ */ l({
	name: "HDatePicker",
	components: {
		VMenu: A,
		VTooltip: L,
		VIcon: O,
		VDatePicker: E
	},
	__name: "HDatePicker",
	props: {
		modelValue: {},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let r = v(e, "modelValue"), i = fe(), o = t({
			get: () => r.value ? i.parseISO(r.value) : "",
			set: (e) => {
				e ? r.value = R(e).format("YYYY-MM-DD") : r.value = e;
			}
		});
		return (e, t) => (p(), n(_(A), d({
			"close-on-content-click": !1,
			activator: "parent"
		}, e.$attrs), {
			activator: b(({ props: e }) => [c(_(L), { location: "bottom" }, {
				activator: b(({ props: t }) => [c(_(O), d({ icon: "mdi-calendar" }, d(e, t)), null, 16)]),
				default: b(() => [t[1] ||= a("span", null, "点击设置日期", -1)]),
				_: 2
			}, 1024)]),
			default: b(() => [c(_(E), {
				modelValue: o.value,
				"onUpdate:modelValue": t[0] ||= (e) => o.value = e,
				"show-week": "",
				"show-adjacent-months": "",
				"first-day-of-week": "1",
				"weeks-in-month": "dynamic"
			}, null, 8, ["modelValue"])]),
			_: 1
		}, 16));
	}
}), H = /* @__PURE__ */ l({
	name: "HDate",
	components: {
		VTextField: F,
		HDatePicker: V
	},
	__name: "HDate",
	props: {
		modelValue: {},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue");
		return (e, r) => (p(), n(_(F), d({
			modelValue: t.value,
			"onUpdate:modelValue": r[1] ||= (e) => t.value = e,
			glow: ""
		}, e.$attrs), {
			"prepend-inner": b(() => [c(V, {
				modelValue: t.value,
				"onUpdate:modelValue": r[0] ||= (e) => t.value = e
			}, null, 8, ["modelValue"])]),
			_: 1
		}, 16, ["modelValue"]));
	}
}), U = /* @__PURE__ */ l({
	name: "HTimePicker",
	components: {
		VMenu: A,
		VTooltip: L,
		VIcon: O,
		VTimePicker: I
	},
	__name: "HTimePicker",
	props: {
		modelValue: {},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue");
		return (e, r) => (p(), n(_(A), d({
			"close-on-content-click": !1,
			activator: "parent",
			"min-width": "0"
		}, e.$attrs), {
			activator: b(({ props: e }) => [c(_(L), { location: "bottom" }, {
				activator: b(({ props: t }) => [c(_(O), d({ icon: "mdi-clock-time-four-outline" }, d(e, t)), null, 16)]),
				default: b(() => [r[1] ||= a("span", null, "点击设置日期", -1)]),
				_: 2
			}, 1024)]),
			default: b(() => [c(_(I), {
				modelValue: t.value,
				"onUpdate:modelValue": r[0] ||= (e) => t.value = e,
				"use-seconds": "",
				format: "24hr"
			}, null, 8, ["modelValue"])]),
			_: 1
		}, 16));
	}
}), W = /* @__PURE__ */ l({
	name: "HDateTime",
	components: {
		VTextField: F,
		HDatePicker: V,
		HTimePicker: U
	},
	__name: "HDateTime",
	props: {
		modelValue: {},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue"), r = h(""), i = h(""), a = (e, t) => {
			let n = e && e.trim() !== "" ? e : "1970-01-01", r = t && t.trim() !== "" ? t : "00:00:00";
			return R(`${n} ${r}`).format("YYYY-MM-DD HH:mm:ss");
		};
		return y(t, (e) => {
			if (e) {
				let t = R(e);
				i.value = t.format("YYYY-MM-DD"), r.value = t.format("HH:mm:ss");
			}
		}), y([i, r], ([e, n]) => {
			t.value = a(e, n);
		}), (e, a) => (p(), n(_(F), d({
			modelValue: t.value,
			"onUpdate:modelValue": a[2] ||= (e) => t.value = e,
			glow: ""
		}, e.$attrs), {
			"prepend-inner": b(() => [c(V, {
				modelValue: i.value,
				"onUpdate:modelValue": a[0] ||= (e) => i.value = e
			}, null, 8, ["modelValue"])]),
			"append-inner": b(() => [c(U, {
				modelValue: r.value,
				"onUpdate:modelValue": a[1] ||= (e) => r.value = e
			}, null, 8, ["modelValue"])]),
			_: 1
		}, 16, ["modelValue"]));
	}
}), ye = [
	{
		title: "天",
		value: "days"
	},
	{
		title: "小时",
		value: "hours"
	},
	{
		title: "分",
		value: "minutes"
	},
	{
		title: "秒",
		value: "seconds"
	}
], G = /* @__PURE__ */ l({
	name: "HDuration",
	components: {
		VContainer: T,
		VRow: M,
		VCol: w,
		VNumberInput: ue,
		VSelect: N
	},
	__name: "HDuration",
	props: {
		modelValue: { required: !0 },
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue"), r = h(0), i = h(), a = h(ye), o = (e) => {
			if (e) {
				let t = R.duration(e, "seconds");
				if (t) {
					let e = t._data;
					for (let t in e) {
						let n = t, a = e[n];
						a && (r.value = a, i.value = n);
					}
				}
			}
		}, s = (e, n) => {
			if (e && n) {
				let r = n, i = R.duration(e, r).toISOString();
				t.value = i;
			}
		};
		return y(() => t.value, (e) => {
			e && o(e);
		}, { immediate: !0 }), y(i, (e) => {
			e && s(r.value, e);
		}), y(r, (e) => {
			e && s(e, i.value);
		}), (e, t) => (p(), n(_(T), { class: "pa-0" }, {
			default: b(() => [c(_(M), null, {
				default: b(() => [c(_(w), null, {
					default: b(() => [c(_(ue), {
						modelValue: r.value,
						"onUpdate:modelValue": t[0] ||= (e) => r.value = e,
						label: "数值",
						placeholder: "请输入数值",
						"control-variant": "split",
						inset: ""
					}, null, 8, ["modelValue"])]),
					_: 1
				}), c(_(w), null, {
					default: b(() => [c(_(N), {
						modelValue: i.value,
						"onUpdate:modelValue": t[1] ||= (e) => i.value = e,
						items: a.value,
						label: "单位",
						clearable: ""
					}, null, 8, ["modelValue", "items"])]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		}));
	}
}), K = /* @__PURE__ */ l({
	name: "HTime",
	components: {
		VTextField: F,
		HTimePicker: U
	},
	__name: "HTime",
	props: {
		modelValue: {},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue");
		return (e, r) => (p(), n(_(F), d({
			modelValue: t.value,
			"onUpdate:modelValue": r[1] ||= (e) => t.value = e,
			glow: ""
		}, e.$attrs), {
			"prepend-inner": b(() => [c(U, {
				modelValue: t.value,
				"onUpdate:modelValue": r[0] ||= (e) => t.value = e
			}, null, 8, ["modelValue"])]),
			_: 1
		}, 16, ["modelValue"]));
	}
});
H.install = (e) => {
	e.component(H.name, H);
}, W.install = (e) => {
	e.component(W.name, W);
}, G.install = (e) => {
	e.component(G.name, G);
}, K.install = (e) => {
	e.component(K.name, K);
};
// src/HDialog/HDialog.vue
var q = /* @__PURE__ */ l({
	name: "HDialog",
	components: {
		VDialog: ae,
		HIconButton: B
	},
	__name: "HDialog",
	props: /*@__PURE__*/ u({
		loading: {
			type: Boolean,
			default: !1
		},
		closed: {
			type: Boolean,
			default: !1
		},
		hideActions: {
			type: Boolean,
			default: !1
		},
		maxWidth: { default: 500 },
		confirmLabel: { default: "确认" }
	}, {
		modelValue: {
			type: Boolean,
			default: !1,
			required: !0
		},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ u([
		"close",
		"cancel",
		"confirm"
	], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let i = t, a = v(e, "modelValue"), s = () => {
			a.value = !1, i("close");
		}, l = () => {
			a.value = !1, i("cancel");
		}, u = () => {
			i("confirm");
		};
		return (t, i) => (p(), n(_(ae), {
			modelValue: a.value,
			"onUpdate:modelValue": i[0] ||= (e) => a.value = e,
			"max-width": e.maxWidth,
			persistent: "",
			"z-index": 1900
		}, {
			default: b(() => [c(_(C), d({
				disabled: e.loading,
				loading: e.loading
			}, t.$attrs), o({
				loader: b(({ isActive: e }) => [c(_(j), {
					active: e,
					height: "4",
					indeterminate: ""
				}, null, 8, ["active"])]),
				default: b(() => [
					c(_(D)),
					c(_(ie), { class: "pb-2" }, {
						default: b(() => [m(t.$slots, "default")]),
						_: 3
					}),
					e.hideActions ? r("", !0) : (p(), n(_(re), { key: 0 }, {
						default: b(() => [c(_(S), {
							text: "取消",
							color: "red",
							onClick: l
						}), c(_(S), {
							text: e.confirmLabel,
							onClick: u
						}, null, 8, ["text"])]),
						_: 1
					}))
				]),
				_: 2
			}, [e.closed ? {
				name: "append",
				fn: b(() => [c(_(B), {
					icon: "mdi-close",
					tooltip: "关闭",
					onClick: s,
					variant: "text",
					color: "medium-emphasis"
				})]),
				key: "0"
			} : void 0]), 1040, ["disabled", "loading"])]),
			_: 3
		}, 8, ["modelValue", "max-width"]));
	}
});
// src/HDialog/index.ts
q.install = (e) => {
	e.component(q.name, q);
};
// src/HDivider/HDivider.vue?vue&type=script&setup=true&lang.ts
var be = { class: "d-flex flex-column gr-4 py-4" }, J = /* @__PURE__ */ l({
	name: "HDivider",
	components: { VDivider: D },
	__name: "HDivider",
	props: { label: {} },
	setup(t) {
		return (n, r) => (p(), i("div", be, [c(_(D), d({ opacity: ".7" }, n.$attrs), {
			default: b(() => [t.label ? (p(), i(e, { key: 0 }, [s(g(t.label), 1)], 64)) : m(n.$slots, "default", {}, void 0, void 0, 1)]),
			_: 3
		}, 16)]));
	}
});
// src/HDivider/index.ts
J.install = (e) => {
	e.component(J.name, J);
};
// src/HProgress/HDownloadProgress.vue
var Y = /* @__PURE__ */ l({
	name: "HDownloadProgress",
	components: {
		VSnackbar: P,
		VContainer: T,
		VRow: M,
		VCol: w,
		VProgressLinear: j
	},
	__name: "HDownloadProgress",
	props: /*@__PURE__*/ u({ progress: {} }, {
		modelValue: {
			type: Boolean,
			required: !0
		},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue");
		return (r, i) => (p(), n(_(P), d({
			modelValue: t.value,
			"onUpdate:modelValue": i[0] ||= (e) => t.value = e,
			timeout: 2e3,
			location: "center center",
			color: "primary"
		}, r.$attrs), {
			default: b(() => [c(_(T), null, {
				default: b(() => [c(_(M), {
					"align-content": "center",
					justify: "center"
				}, {
					default: b(() => [c(_(w), {
						class: "text-subtitle-1 text-center",
						cols: "12"
					}, {
						default: b(() => [s("文件下载 " + g(`${e.progress}%`), 1)]),
						_: 1
					}), c(_(w), { cols: "6" }, {
						default: b(() => [c(_(j), {
							"model-value": e.progress,
							"chunk-width": "4",
							color: "purple",
							height: "15",
							rounded: "lg"
						}, null, 8, ["model-value"])]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		}, 16, ["modelValue"]));
	}
});
// src/HProgress/index.ts
Y.install = (e) => {
	e.component(Y.name, Y);
};
// src/HLabel/HLabel.vue?vue&type=script&setup=true&lang.ts
var xe = { class: "flex-1-1-0" }, Se = { class: "d-flex" }, Ce = {
	key: 0,
	class: "d-flex align-self-center mr-1"
}, we = {
	key: 1,
	class: "d-flex align-self-center"
}, X = /* @__PURE__ */ l({
	name: "HLabel",
	components: {
		VIcon: O,
		VBtn: S,
		VTooltip: L,
		VLabel: se,
		VMessages: le
	},
	__name: "HLabel",
	props: {
		required: {
			type: Boolean,
			default: !1
		},
		text: {},
		message: {},
		tooltip: {},
		hideDetails: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let o = e, s = t(() => !!o.message);
		return (t, o) => (p(), i("div", { class: f(["d-flex w-100", { "mb-3": !e.hideDetails }]) }, [a("div", xe, [a("div", Se, [
			e.required ? (p(), i("div", Ce, [c(_(O), {
				size: "x-small",
				icon: "mdi-star",
				color: "red"
			})])) : r("", !0),
			c(_(se), {
				text: e.text,
				class: "font-weight-medium"
			}, {
				default: b(() => [m(t.$slots, "text")]),
				_: 3
			}, 8, ["text"]),
			e.tooltip ? (p(), i("div", we, [c(_(L), { location: "bottom" }, {
				activator: b(({ props: e }) => [c(_(O), d({
					size: "x-small",
					icon: "mdi-progress-question",
					color: "grey"
				}, e), null, 16)]),
				default: b(() => [a("span", null, g(e.tooltip), 1)]),
				_: 1
			})])) : r("", !0)
		]), s.value ? (p(), n(_(le), {
			key: 0,
			messages: e.message,
			active: s.value
		}, null, 8, ["messages", "active"])) : r("", !0)])], 2));
	}
});
// src/HLabel/index.ts
X.install = (e) => {
	e.component(X.name, X);
};
// src/lib/stores/mdiicon.ts
var Te = _e("MdiIcon", {
	state: () => ({ icons: [] }),
	getters: { getAllIcons: (e) => e.icons },
	actions: {
		initialize() {
			if (z(this.icons)) {
				let e = Object.keys(ve).map((e) => ge(e));
				this.icons = e;
			}
		},
		search(e) {
			if (z(e.trim())) return this.icons;
			let t = e.toLowerCase();
			return this.getAllIcons.filter((e) => e.toLowerCase().match(t));
		}
	}
}), Z = /* @__PURE__ */ l({
	name: "HMdiIconSelect",
	components: {
		VAutocomplete: x,
		VExpandXTransition: oe,
		VListItem: ce,
		VIcon: O
	},
	__name: "HMdiIconSelect",
	props: {
		modelValue: { required: !0 },
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue"), i = h([]), a = h(!1), o = h(""), s = Te(), l = pe((e, t) => {
			a.value = !0, t(s.search(e)), a.value = !1;
		}, 500);
		return te(() => {
			a.value = !0, s.initialize(), i.value = s.getAllIcons, a.value = !1;
		}), y(o, (e) => {
			z(e) ? i.value = s.getAllIcons : l(e, (e) => {
				i.value = e;
			});
		}), (e, s) => (p(), n(_(x), d({
			modelValue: t.value,
			"onUpdate:modelValue": s[0] ||= (e) => t.value = e,
			search: o.value,
			"onUpdate:search": s[1] ||= (e) => o.value = e,
			items: i.value,
			loading: a.value,
			clearable: "",
			"single-line": ""
		}, e.$attrs), {
			"prepend-inner": b(() => [c(_(oe), null, {
				default: b(() => [t.value ? (p(), n(_(O), {
					key: 0,
					icon: t.value,
					start: ""
				}, null, 8, ["icon"])) : r("", !0)]),
				_: 1
			})]),
			item: b(({ props: e, internalItem: t }) => [c(_(ce), d(e, {
				"prepend-icon": t.value,
				title: t.value
			}), null, 16, ["prepend-icon", "title"])]),
			_: 1
		}, 16, [
			"modelValue",
			"search",
			"items",
			"loading"
		]));
	}
}), Q = /* @__PURE__ */ l({
	name: "HTreeSelect",
	components: {
		VMenu: A,
		VIcon: O,
		VTreeview: de,
		VTextField: F
	},
	__name: "HTreeSelect",
	props: /*@__PURE__*/ u({ items: {} }, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let r = e, i = v(e, "modelValue"), a = ne(), o = h(!1), s = h(!1), l = ne([]), u = h(""), f = () => {
			o.value = !0;
		}, ee = (e) => {
			o.value = !o.value;
		}, te = () => {
			s.value && a.value?.focus();
		}, m = () => {}, g = (e) => {
			let t = [];
			for (let n of e) {
				let { children: e, ...r } = n;
				e && e.length && (t = t.concat(g(e))), t.push(r);
			}
			return t;
		}, x = (e) => {
			let t = me(l.value, (t) => t.id == e);
			t && (u.value = t.name);
		}, S = (e) => {
			!z(e) && z(l.value) && (l.value = g(e), !u.value && i.value && x(i.value));
		}, C = t({
			get: () => i.value ? [i.value] : [],
			set: (e) => {
				e && he(e) && e.length > 0 ? i.value = e[0] : i.value = "";
			}
		});
		return y(() => r.items, (e) => {
			z(e) || S(e);
		}, { immediate: !0 }), y(i, (e, t) => {
			e && (x(e), o.value &&= !1);
		}, { immediate: !0 }), y(s, (e, t) => {
			e || e === t || (o.value = !1);
		}), (t, r) => (p(), n(_(F), d({
			ref_key: "vTextFieldRef",
			ref: a,
			modelValue: u.value,
			"onUpdate:modelValue": r[3] ||= (e) => u.value = e,
			focused: s.value,
			"onUpdate:focused": r[4] ||= (e) => s.value = e,
			class: ["v-combobox", { "v-combobox--active-menu": o.value }],
			"onMousedown:control": f,
			onAfterLeave: te
		}, t.$attrs), {
			"append-inner": b(() => [c(_(O), {
				icon: "mdi-menu-down",
				onMousedown: ee,
				onClick: m,
				class: "v-combobox__menu-icon",
				tabindex: "-1"
			})]),
			default: b(() => [c(_(A), {
				modelValue: o.value,
				"onUpdate:modelValue": r[2] ||= (e) => o.value = e,
				activator: "parent",
				"content-class": "v-combobox__content",
				"open-on-click": !1,
				"close-on-content-click": !1,
				"max-height": "310"
			}, {
				default: b(() => [c(_(de), {
					activated: C.value,
					"onUpdate:activated": r[0] ||= (e) => C.value = e,
					items: e.items,
					"item-value": "id",
					"item-title": "name",
					activatable: "",
					"indent-lines": "default",
					"separate-roots": "",
					onMousedown: r[1] ||= (e) => e.preventDefault()
				}, null, 8, ["activated", "items"])]),
				_: 1
			}, 8, ["modelValue"])]),
			_: 1
		}, 16, [
			"modelValue",
			"focused",
			"class"
		]));
	}
});
Z.install = (e) => {
	e.component(Z.name, Z);
}, Q.install = (e) => {
	e.component(Q.name, Q);
};
// src/HItem/HLabelItem.vue?vue&type=script&setup=true&lang.ts
var Ee = { class: "w-20" }, De = { class: "w-50" }, $ = /* @__PURE__ */ l({
	name: "HLabelItem",
	components: { HLabel: X },
	__name: "HLabelItem",
	props: {
		label: {},
		required: {
			type: Boolean,
			default: !1
		},
		justify: { default: "center" },
		align: { default: "center" },
		right: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let n = e, r = t(() => {
			let e = [];
			return n.justify && e.push(`justify-${n.justify}`), n.align && e.push(`align-${n.align}`), e;
		});
		return (t, n) => (p(), i("div", { class: f([
			"d-flex",
			...r.value,
			"ga-4"
		]) }, [
			a("div", Ee, [c(_(X), {
				text: e.label,
				required: e.required,
				"hide-details": "",
				class: f([{ "justify-end": e.right }])
			}, null, 8, [
				"text",
				"required",
				"class"
			])]),
			a("div", De, [m(t.$slots, "default")]),
			a("div", null, [m(t.$slots, "append")])
		], 2));
	}
});
// src/HItem/index.ts
$.install = (e) => {
	e.component($.name, $);
};
// src/index.ts
var Oe = [
	H,
	W,
	q,
	J,
	Y,
	G,
	Z,
	B,
	X,
	$,
	K,
	Q
], ke = { install: (e) => {
	Oe.map((t) => t.install(e));
} };
export { H as HDate, W as HDateTime, q as HDialog, J as HDivider, Y as HDownloadProgress, G as HDuration, B as HIconButton, X as HLabel, $ as HLabelItem, Z as HMdiIconSelect, K as HTime, Q as HTreeSelect, ke as default };
