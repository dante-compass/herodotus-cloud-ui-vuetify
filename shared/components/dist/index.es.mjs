import { Fragment as ee, computed as l, createBlock as R, createCommentVNode as $, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, defineComponent as e, mergeModels as t, mergeProps as u, normalizeClass as d, normalizeProps as te, onMounted as ne, openBlock as f, ref as p, renderSlot as m, shallowRef as h, toDisplayString as g, unref as _, useModel as v, watch as y, withCtx as b } from "vue";
import { VAutocomplete as x, VBtn as S, VCard as re, VCardActions as ie, VCardText as ae, VCol as C, VContainer as w, VDatePicker as oe, VDialog as se, VDivider as T, VExpandXTransition as ce, VIcon as E, VIconBtn as D, VLabel as le, VListItem as ue, VMenu as O, VMessages as de, VNumberInput as et, VProgressLinear as k, VRow as A, VSelect as j, VSnackbar as M, VTextField as N, VTimePicker as P, VTooltip as F, VTreeview as tt } from "vuetify/components";
import { useDate as nt } from "vuetify";
import { moment as I } from "@herodotus/core";
import { debounce as rt, find as it, isArray as at, isEmpty as L, kebabCase as ot } from "lodash-es";
import { defineStore as n } from "pinia";
import * as st from "@mdi/js";
// src/HButton/HIconButton.vue
var z = /*@__PURE__*/ e({
	name: "HIconButton",
	components: {
		VTooltip: F,
		VIconBtn: D
	},
	__name: "HIconButton",
	props: {
		color: {},
		tooltip: {},
		location: { default: "bottom" }
	},
	setup(e) {
		return (t, n) => e.tooltip ? (f(), R(_(F), {
			key: 0,
			interactive: "",
			location: e.location
		}, {
			activator: b(({ props: n }) => [c(_(D), u({ color: e.color }, u(n, t.$attrs)), null, 16, ["color"])]),
			default: b(() => [a("span", null, g(e.tooltip), 1)]),
			_: 1
		}, 8, ["location"])) : (f(), R(_(D), te(u({ key: 1 }, t.$attrs)), null, 16));
	}
});
// src/HButton/index.ts
z.install = (e) => {
	e.component(z.name, z);
};
// src/HDateTime/HDatePicker.vue
var B = /*@__PURE__*/ e({
	name: "HDatePicker",
	components: {
		VMenu: O,
		VTooltip: F,
		VIcon: E,
		VDatePicker: oe
	},
	__name: "HDatePicker",
	props: {
		modelValue: {},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue"), n = nt(), r = l({
			get: () => t.value ? n.parseISO(t.value) : "",
			set: (e) => {
				e ? t.value = I(e).format("YYYY-MM-DD") : t.value = e;
			}
		});
		return (e, t) => (f(), R(_(O), u({
			"close-on-content-click": !1,
			activator: "parent"
		}, e.$attrs), {
			activator: b(({ props: e }) => [c(_(F), { location: "bottom" }, {
				activator: b(({ props: t }) => [c(_(E), u({ icon: "mdi-calendar" }, u(e, t)), null, 16)]),
				default: b(() => [t[1] ||= a("span", null, "点击设置日期", -1)]),
				_: 2
			}, 1024)]),
			default: b(() => [c(_(oe), {
				modelValue: r.value,
				"onUpdate:modelValue": t[0] ||= (e) => r.value = e,
				"show-week": "",
				"show-adjacent-months": "",
				"first-day-of-week": "1",
				"weeks-in-month": "dynamic"
			}, null, 8, ["modelValue"])]),
			_: 1
		}, 16));
	}
}), 
// src/HDateTime/HDate.vue
V = /*@__PURE__*/ e({
	name: "HDate",
	components: {
		VTextField: N,
		HDatePicker: B
	},
	__name: "HDate",
	props: {
		modelValue: {},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue");
		return (e, n) => (f(), R(_(N), u({
			modelValue: t.value,
			"onUpdate:modelValue": n[1] ||= (e) => t.value = e,
			glow: ""
		}, e.$attrs), {
			"prepend-inner": b(() => [c(B, {
				modelValue: t.value,
				"onUpdate:modelValue": n[0] ||= (e) => t.value = e
			}, null, 8, ["modelValue"])]),
			_: 1
		}, 16, ["modelValue"]));
	}
}), 
// src/HDateTime/HTimePicker.vue
H = /*@__PURE__*/ e({
	name: "HTimePicker",
	components: {
		VMenu: O,
		VTooltip: F,
		VIcon: E,
		VTimePicker: P
	},
	__name: "HTimePicker",
	props: {
		modelValue: {},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue");
		return (e, n) => (f(), R(_(O), u({
			"close-on-content-click": !1,
			activator: "parent",
			"min-width": "0"
		}, e.$attrs), {
			activator: b(({ props: e }) => [c(_(F), { location: "bottom" }, {
				activator: b(({ props: t }) => [c(_(E), u({ icon: "mdi-clock-time-four-outline" }, u(e, t)), null, 16)]),
				default: b(() => [n[1] ||= a("span", null, "点击设置日期", -1)]),
				_: 2
			}, 1024)]),
			default: b(() => [c(_(P), {
				modelValue: t.value,
				"onUpdate:modelValue": n[0] ||= (e) => t.value = e,
				"use-seconds": "",
				format: "24hr"
			}, null, 8, ["modelValue"])]),
			_: 1
		}, 16));
	}
}), 
// src/HDateTime/HDateTime.vue
U = /*@__PURE__*/ e({
	name: "HDateTime",
	components: {
		VTextField: N,
		HDatePicker: B,
		HTimePicker: H
	},
	__name: "HDateTime",
	props: {
		modelValue: {},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue"), n = h(""), r = h(""), i = (e, t) => {
			let n = e && e.trim() !== "" ? e : "1970-01-01", r = t && t.trim() !== "" ? t : "00:00:00";
			return I(`${n} ${r}`).format("YYYY-MM-DD HH:mm:ss");
		};
		return y(t, (e) => {
			if (e) {
				let t = I(e);
				r.value = t.format("YYYY-MM-DD"), n.value = t.format("HH:mm:ss");
			}
		}), y([r, n], ([e, n]) => {
			t.value = i(e, n);
		}), (e, i) => (f(), R(_(N), u({
			modelValue: t.value,
			"onUpdate:modelValue": i[2] ||= (e) => t.value = e,
			glow: ""
		}, e.$attrs), {
			"prepend-inner": b(() => [c(B, {
				modelValue: r.value,
				"onUpdate:modelValue": i[0] ||= (e) => r.value = e
			}, null, 8, ["modelValue"])]),
			"append-inner": b(() => [c(H, {
				modelValue: n.value,
				"onUpdate:modelValue": i[1] ||= (e) => n.value = e
			}, null, 8, ["modelValue"])]),
			_: 1
		}, 16, ["modelValue"]));
	}
}), 
// src/lib/utils/constants.ts
ct = [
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
], 
// src/HDateTime/HDuration.vue
W = /*@__PURE__*/ e({
	name: "HDuration",
	components: {
		VContainer: w,
		VRow: A,
		VCol: C,
		VNumberInput: et,
		VSelect: j
	},
	__name: "HDuration",
	props: {
		modelValue: { required: !0 },
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue"), n = h(0), r = h(), i = h(ct), a = (e) => {
			if (e) {
				let t = I.duration(e, "seconds");
				if (t) {
					let e = t._data;
					for (let t in e) {
						let i = t, a = e[i];
						a && (n.value = a, r.value = i);
					}
				}
			}
		}, o = (e, n) => {
			if (e && n) {
				let r = I.duration(e, n).toISOString();
				t.value = r;
			}
		};
		return y(() => t.value, (e) => {
			e && a(e);
		}, { immediate: !0 }), y(r, (e) => {
			e && o(n.value, e);
		}), y(n, (e) => {
			e && o(e, r.value);
		}), (e, t) => (f(), R(_(w), { class: "pa-0" }, {
			default: b(() => [c(_(A), null, {
				default: b(() => [c(_(C), null, {
					default: b(() => [c(_(et), {
						modelValue: n.value,
						"onUpdate:modelValue": t[0] ||= (e) => n.value = e,
						label: "数值",
						placeholder: "请输入数值",
						"control-variant": "split",
						inset: ""
					}, null, 8, ["modelValue"])]),
					_: 1
				}), c(_(C), null, {
					default: b(() => [c(_(j), {
						modelValue: r.value,
						"onUpdate:modelValue": t[1] ||= (e) => r.value = e,
						items: i.value,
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
}), 
// src/HDateTime/HTime.vue
G = /*@__PURE__*/ e({
	name: "HTime",
	components: {
		VTextField: N,
		HTimePicker: H
	},
	__name: "HTime",
	props: {
		modelValue: {},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue");
		return (e, n) => (f(), R(_(N), u({
			modelValue: t.value,
			"onUpdate:modelValue": n[1] ||= (e) => t.value = e,
			glow: ""
		}, e.$attrs), {
			"prepend-inner": b(() => [c(H, {
				modelValue: t.value,
				"onUpdate:modelValue": n[0] ||= (e) => t.value = e
			}, null, 8, ["modelValue"])]),
			_: 1
		}, 16, ["modelValue"]));
	}
});
V.install = (e) => {
	e.component(V.name, V);
}, U.install = (e) => {
	e.component(U.name, U);
}, W.install = (e) => {
	e.component(W.name, W);
}, G.install = (e) => {
	e.component(G.name, G);
};
// src/HDialog/HDialog.vue
var K = /*@__PURE__*/ e({
	name: "HDialog",
	components: {
		VDialog: se,
		HIconButton: z
	},
	__name: "HDialog",
	props: /*@__PURE__*/ t({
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
	emits: /*@__PURE__*/ t([
		"close",
		"cancel",
		"confirm"
	], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let n = t, r = v(e, "modelValue"), i = () => {
			r.value = !1, n("close");
		}, a = () => {
			r.value = !1, n("cancel");
		}, s = () => {
			n("confirm");
		};
		return (t, n) => (f(), R(_(se), {
			modelValue: r.value,
			"onUpdate:modelValue": n[0] ||= (e) => r.value = e,
			"max-width": e.maxWidth,
			persistent: "",
			"z-index": 1900
		}, {
			default: b(() => [c(_(re), u({
				disabled: e.loading,
				loading: e.loading
			}, t.$attrs), o({
				loader: b(({ isActive: e }) => [c(_(k), {
					active: e,
					height: "4",
					indeterminate: ""
				}, null, 8, ["active"])]),
				default: b(() => [
					c(_(T)),
					c(_(ae), { class: "pb-2" }, {
						default: b(() => [m(t.$slots, "default")]),
						_: 3
					}),
					e.hideActions ? $("", !0) : (f(), R(_(ie), { key: 0 }, {
						default: b(() => [c(_(S), {
							text: "取消",
							color: "red",
							onClick: a
						}), c(_(S), {
							text: e.confirmLabel,
							onClick: s
						}, null, 8, ["text"])]),
						_: 1
					}))
				]),
				_: 2
			}, [e.closed ? {
				name: "append",
				fn: b(() => [c(_(z), {
					icon: "mdi-close",
					tooltip: "关闭",
					onClick: i,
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
K.install = (e) => {
	e.component(K.name, K);
};
// src/HDivider/HDivider.vue?vue&type=script&setup=true&lang.ts
var lt = { class: "d-flex flex-column gr-4 py-4" }, 
// src/HDivider/HDivider.vue
q = /*@__PURE__*/ e({
	name: "HDivider",
	components: { VDivider: T },
	__name: "HDivider",
	props: { label: {} },
	setup(e) {
		return (t, n) => (f(), i("div", lt, [c(_(T), u({ opacity: ".7" }, t.$attrs), {
			default: b(() => [e.label ? (f(), i(ee, { key: 0 }, [s(g(e.label), 1)], 64)) : m(t.$slots, "default", {}, void 0, void 0, 1)]),
			_: 3
		}, 16)]));
	}
});
// src/HDivider/index.ts
q.install = (e) => {
	e.component(q.name, q);
};
// src/HProgress/HDownloadProgress.vue
var J = /*@__PURE__*/ e({
	name: "HDownloadProgress",
	components: {
		VSnackbar: M,
		VContainer: w,
		VRow: A,
		VCol: C,
		VProgressLinear: k
	},
	__name: "HDownloadProgress",
	props: /*@__PURE__*/ t({ progress: {} }, {
		modelValue: {
			type: Boolean,
			required: !0
		},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue");
		return (n, r) => (f(), R(_(M), u({
			modelValue: t.value,
			"onUpdate:modelValue": r[0] ||= (e) => t.value = e,
			timeout: 2e3,
			location: "center center",
			color: "primary"
		}, n.$attrs), {
			default: b(() => [c(_(w), null, {
				default: b(() => [c(_(A), {
					"align-content": "center",
					justify: "center"
				}, {
					default: b(() => [c(_(C), {
						class: "text-subtitle-1 text-center",
						cols: "12"
					}, {
						default: b(() => [s("文件下载 " + g(`${e.progress}%`), 1)]),
						_: 1
					}), c(_(C), { cols: "6" }, {
						default: b(() => [c(_(k), {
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
J.install = (e) => {
	e.component(J.name, J);
};
// src/HLabel/HLabel.vue?vue&type=script&setup=true&lang.ts
var ut = { class: "flex-1-1-0" }, dt = { class: "d-flex" }, en = {
	key: 0,
	class: "d-flex align-self-center mr-1"
}, tn = {
	key: 1,
	class: "d-flex align-self-center"
}, 
// src/HLabel/HLabel.vue
Y = /*@__PURE__*/ e({
	name: "HLabel",
	components: {
		VIcon: E,
		VBtn: S,
		VTooltip: F,
		VLabel: le,
		VMessages: de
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
		let t = e, n = l(() => !!t.message);
		return (t, r) => (f(), i("div", { class: d(["d-flex w-100", { "mb-3": !e.hideDetails }]) }, [a("div", ut, [a("div", dt, [
			e.required ? (f(), i("div", en, [c(_(E), {
				size: "x-small",
				icon: "mdi-star",
				color: "red"
			})])) : $("", !0),
			c(_(le), {
				text: e.text,
				class: "font-weight-medium"
			}, {
				default: b(() => [m(t.$slots, "text")]),
				_: 3
			}, 8, ["text"]),
			e.tooltip ? (f(), i("div", tn, [c(_(F), { location: "bottom" }, {
				activator: b(({ props: e }) => [c(_(E), u({
					size: "x-small",
					icon: "mdi-progress-question",
					color: "grey"
				}, e), null, 16)]),
				default: b(() => [a("span", null, g(e.tooltip), 1)]),
				_: 1
			})])) : $("", !0)
		]), n.value ? (f(), R(_(de), {
			key: 0,
			messages: e.message,
			active: n.value
		}, null, 8, ["messages", "active"])) : $("", !0)])], 2));
	}
});
// src/HLabel/index.ts
Y.install = (e) => {
	e.component(Y.name, Y);
};
// src/lib/stores/mdiicon.ts
var nn = n("MdiIcon", {
	state: () => ({ icons: [] }),
	getters: { getAllIcons: (e) => e.icons },
	actions: {
		initialize() {
			if (L(this.icons)) {
				let e = Object.keys(st).map((e) => ot(e));
				this.icons = e;
			}
		},
		search(e) {
			if (L(e.trim())) return this.icons;
			let t = e.toLowerCase();
			return this.getAllIcons.filter((e) => e.toLowerCase().match(t));
		}
	}
}), 
// src/HSelect/HMdiIconSelect.vue
X = /*@__PURE__*/ e({
	name: "HMdiIconSelect",
	components: {
		VAutocomplete: x,
		VExpandXTransition: ce,
		VListItem: ue,
		VIcon: E
	},
	__name: "HMdiIconSelect",
	props: {
		modelValue: { required: !0 },
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = v(e, "modelValue"), n = h([]), r = h(!1), i = h(""), a = nn(), o = rt((e, t) => {
			r.value = !0, t(a.search(e)), r.value = !1;
		}, 500);
		return ne(() => {
			r.value = !0, a.initialize(), n.value = a.getAllIcons, r.value = !1;
		}), y(i, (e) => {
			L(e) ? n.value = a.getAllIcons : o(e, (e) => {
				n.value = e;
			});
		}), (e, a) => (f(), R(_(x), u({
			modelValue: t.value,
			"onUpdate:modelValue": a[0] ||= (e) => t.value = e,
			search: i.value,
			"onUpdate:search": a[1] ||= (e) => i.value = e,
			items: n.value,
			loading: r.value,
			clearable: "",
			"single-line": ""
		}, e.$attrs), {
			"prepend-inner": b(() => [c(_(ce), null, {
				default: b(() => [t.value ? (f(), R(_(E), {
					key: 0,
					icon: t.value,
					start: ""
				}, null, 8, ["icon"])) : $("", !0)]),
				_: 1
			})]),
			item: b(({ props: e, internalItem: t }) => [c(_(ue), u(e, {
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
}), 
// src/HSelect/HTreeSelect.vue
Z = /*@__PURE__*/ e({
	name: "HTreeSelect",
	components: {
		VMenu: O,
		VIcon: E,
		VTreeview: tt,
		VTextField: N
	},
	__name: "HTreeSelect",
	props: /*@__PURE__*/ t({ items: {} }, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = v(e, "modelValue"), r = p(), i = h(!1), a = h(!1), o = p([]), s = h(""), ee = () => {
			i.value = !0;
		}, d = (e) => {
			i.value = !i.value;
		}, te = () => {
			a.value && r.value?.focus();
		}, ne = () => {}, m = (e) => {
			let t = [];
			for (let n of e) {
				let { children: e, ...r } = n;
				e && e.length && (t = t.concat(m(e))), t.push(r);
			}
			return t;
		}, g = (e) => {
			let t = it(o.value, (t) => t.id == e);
			t && (s.value = t.name);
		}, x = (e) => {
			!L(e) && L(o.value) && (o.value = m(e), !s.value && n.value && g(n.value));
		}, S = l({
			get: () => n.value ? [n.value] : [],
			set: (e) => {
				e && at(e) && e.length > 0 ? n.value = e[0] : n.value = "";
			}
		});
		return y(() => t.items, (e) => {
			L(e) || x(e);
		}, { immediate: !0 }), y(n, (e, t) => {
			e && (g(e), i.value &&= !1);
		}, { immediate: !0 }), y(a, (e, t) => {
			e || e === t || (i.value = !1);
		}), (t, n) => (f(), R(_(N), u({
			ref_key: "vTextFieldRef",
			ref: r,
			modelValue: s.value,
			"onUpdate:modelValue": n[3] ||= (e) => s.value = e,
			focused: a.value,
			"onUpdate:focused": n[4] ||= (e) => a.value = e,
			class: ["v-combobox", { "v-combobox--active-menu": i.value }],
			"onMousedown:control": ee,
			onAfterLeave: te
		}, t.$attrs), {
			"append-inner": b(() => [c(_(E), {
				icon: "mdi-menu-down",
				onMousedown: d,
				onClick: ne,
				class: "v-combobox__menu-icon",
				tabindex: "-1"
			})]),
			default: b(() => [c(_(O), {
				modelValue: i.value,
				"onUpdate:modelValue": n[2] ||= (e) => i.value = e,
				activator: "parent",
				"content-class": "v-combobox__content",
				"open-on-click": !1,
				"close-on-content-click": !1,
				"max-height": "310"
			}, {
				default: b(() => [c(_(tt), {
					activated: S.value,
					"onUpdate:activated": n[0] ||= (e) => S.value = e,
					items: e.items,
					"item-value": "id",
					"item-title": "name",
					activatable: "",
					"indent-lines": "default",
					"separate-roots": "",
					onMousedown: n[1] ||= (e) => e.preventDefault()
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
X.install = (e) => {
	e.component(X.name, X);
}, Z.install = (e) => {
	e.component(Z.name, Z);
};
// src/HItem/HLabelItem.vue?vue&type=script&setup=true&lang.ts
var rn = { class: "w-20" }, an = { class: "w-50" }, 
// src/HItem/HLabelItem.vue
Q = /*@__PURE__*/ e({
	name: "HLabelItem",
	components: { HLabel: Y },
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
		let t = e, n = l(() => {
			let e = [];
			return t.justify && e.push(`justify-${t.justify}`), t.align && e.push(`align-${t.align}`), e;
		});
		return (t, r) => (f(), i("div", { class: d([
			"d-flex",
			...n.value,
			"ga-4"
		]) }, [
			a("div", rn, [c(_(Y), {
				text: e.label,
				required: e.required,
				"hide-details": "",
				class: d([{ "justify-end": e.right }])
			}, null, 8, [
				"text",
				"required",
				"class"
			])]),
			a("div", an, [m(t.$slots, "default")]),
			a("div", null, [m(t.$slots, "append")])
		], 2));
	}
});
// src/HItem/index.ts
Q.install = (e) => {
	e.component(Q.name, Q);
};
// src/index.ts
var on = [
	V,
	U,
	K,
	q,
	J,
	W,
	X,
	z,
	Y,
	Q,
	G,
	Z
], r = { install: (e) => {
	on.map((t) => t.install(e));
} };
export { V as HDate, U as HDateTime, K as HDialog, q as HDivider, J as HDownloadProgress, W as HDuration, z as HIconButton, Y as HLabel, Q as HLabelItem, X as HMdiIconSelect, G as HTime, Z as HTreeSelect, r as default };
