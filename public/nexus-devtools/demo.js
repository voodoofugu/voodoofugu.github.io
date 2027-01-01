// ../../npm/nexus-state/dist/development/nexus-core-C2niT0dy.js
var e = function() {
	return e = Object.assign || function(e) {
		for (var r, t = 1, n = arguments.length; n > t; t++) for (var o in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, o) && (e[o] = r[o]);
		return e;
	}, e.apply(this, arguments);
};
function r(e) {
	var r = "function" == typeof Symbol && Symbol.iterator, t = r && e[r], n = 0;
	if (t) return t.call(e);
	if (e && "number" == typeof e.length) return { next: function() {
		return e && n >= e.length && (e = void 0), {
			value: e && e[n++],
			done: !e
		};
	} };
	throw new TypeError(r ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function t(e, r) {
	var t = "function" == typeof Symbol && e[Symbol.iterator];
	if (!t) return e;
	var n, o, i = t.call(e), a = [];
	try {
		for (; (void 0 === r || r-- > 0) && !(n = i.next()).done;) a.push(n.value);
	} catch (e) {
		o = { error: e };
	} finally {
		try {
			n && !n.done && (t = i.return) && t.call(i);
		} finally {
			if (o) throw o.error;
		}
	}
	return a;
}
function n(e, r, t) {
	if (t || 2 === arguments.length) for (var n, o = 0, i = r.length; i > o; o++) !n && o in r || (n || (n = Array.prototype.slice.call(r, 0, o)), n[o] = r[o]);
	return e.concat(n || Array.prototype.slice.call(r));
}
var o;
var i;
var a;
var l = Symbol.for("nexus-state.devtools.id.v1");
var c = Symbol.for("nexus-state.devtools.v1");
var u = Symbol.for("nexus-state.devtools.available.v1");
var f = Symbol.for("nexus-state.devtools.record.v1");
var d = function(e) {
	return "string" == typeof e && /^[a-zA-Z_$][\w$.-]{0,63}$/.test(e) ? e : "anonymous";
};
function s(a, s, v, y, p) {
	var h;
	if ("undefined" != typeof window && (Object.getOwnPropertyDescriptor(window, u) || Reflect.defineProperty(window, u, {
		value: !0,
		configurable: !0
	}), !0 === (null === (h = Object.getOwnPropertyDescriptor(window, f)) || void 0 === h ? void 0 : h.value))) {
		var b = window.WeakRef;
		if (b && (i || !Object.getOwnPropertyDescriptor(window, c))) {
			var w = null != i ? i : i = function() {
				o = /* @__PURE__ */ new WeakMap();
				var r = /* @__PURE__ */ new Map(), t = [], n = 0, a = 0, u = 0, s = 0;
				function v() {
					window.clearTimeout(s), r.forEach(function(e) {
						var r;
						return null === (r = e.probe.deref()) || void 0 === r ? void 0 : r.stop();
					}), r.clear(), t.length = 0, Reflect.deleteProperty(window, c), Reflect.deleteProperty(window, f), i = void 0, o = void 0;
				}
				function y() {
					window.clearTimeout(s), s = window.setTimeout(v, 3e4);
				}
				return Object.defineProperty(window, c, {
					configurable: !0,
					value: Object.freeze({
						version: 1,
						read: function(n, o) {
							void 0 === n && (n = 0), void 0 === o && (o = 0), y();
							var i = [], a = [];
							r.forEach(function(e, t) {
								var n = e.probe.deref();
								n ? 500 > i.length && (i.push({
									id: t,
									changes: e.changes
								}), t === o && (a = n.fields())) : r.delete(t);
							});
							var l = Number.isSafeInteger(n) && n >= 0 ? n : 0;
							return {
								stores: i,
								fields: a,
								selected: o,
								cursor: u,
								dropped: Math.max(0, u - 256 - l),
								events: t.filter(function(e) {
									return e.seq > l;
								}).map(function(r) {
									return e(e({}, r), { keys: r.keys.slice() });
								})
							};
						},
						stop: v,
						cursor: function() {
							return u;
						},
						get active() {
							return n;
						}
					})
				}), y(), function(o, i) {
					var c = ++a;
					Object.defineProperty(i, l, {
						value: c,
						configurable: !0
					});
					var f = {
						probe: o,
						changes: 0
					};
					return r.set(c, f), function(r, o, i) {
						f.changes++, 256 === t.length && t.shift(), t.push(e(e({
							id: c,
							seq: ++u
						}, o ? { action: d(o) } : {}), {
							total: r.length,
							keys: "*" === r ? ["all-fields"] : r.slice(0, 64).map(d)
						}));
						var a = n;
						n = u;
						try {
							i();
						} finally {
							n = a;
						}
					};
				};
			}(), g = {
				stop: function() {
					y(v), Reflect.deleteProperty(a, l);
				},
				fields: function() {
					var e, i, l, c, u, f, v, y, h = a();
					try {
						var b = Object.keys(h).slice(0, 500).map(function(e) {
							var r, t, n = Object.getOwnPropertyDescriptor(h, e), o = n && "value" in n ? null === n.value ? "null" : Array.isArray(n.value) ? "array" : typeof n.value : "accessor";
							return {
								key: d(e),
								kind: o,
								subscriptions: null !== (t = null === (r = s.get(e)) || void 0 === r ? void 0 : r.size) && void 0 !== t ? t : 0
							};
						});
						if (p && 500 > b.length) try {
							for (var w = r(Object.keys(p)), g = w.next(); !g.done; g = w.next()) {
								var O = g.value;
								if (500 === b.length) break;
								var m = null === (l = Object.getOwnPropertyDescriptor(p, O)) || void 0 === l ? void 0 : l.value, j = m && (null === (c = Object.getOwnPropertyDescriptor(m, "get")) || void 0 === c ? void 0 : c.value);
								b.push({
									key: d(O),
									kind: "computed",
									subscriptions: null !== (f = null === (u = null == o ? void 0 : o.get(j)) || void 0 === u ? void 0 : u()) && void 0 !== f ? f : 0
								});
							}
						} catch (r) {
							e = { error: r };
						} finally {
							try {
								g && !g.done && (i = w.return) && i.call(w);
							} finally {
								if (e) throw e.error;
							}
						}
						return n(n([], t(b), !1), [{
							key: "all-fields",
							kind: "wildcard",
							subscriptions: null !== (y = null === (v = s.get("*")) || void 0 === v ? void 0 : v.size) && void 0 !== y ? y : 0
						}], !1);
					} catch (e) {
						return [];
					}
				}
			}, O = w(new b(g), a);
			y(Object.assign(function(e, r, t) {
				O(e, t, function() {
					return v(e, r);
				});
			}, { probe: g }));
		}
	}
}
function v(e, r, t) {
	return void 0 === t && (t = Error), Object.assign(new t("[".concat(e, "] ").concat(r)), {
		name: "nexus-state",
		code: e
	});
}
function y(e, r) {
	var t = /* @__PURE__ */ new Set(), n = !1;
	return {
		value: r(new Proxy(e, {
			get: function(e, r, n) {
				return "string" == typeof r && t.add(r), Reflect.get(e, r, n);
			},
			has: function(e, r) {
				return "string" == typeof r && t.add(r), Reflect.has(e, r);
			},
			ownKeys: function(e) {
				return n = !0, Reflect.ownKeys(e);
			}
		})),
		keys: n ? ["*"] : Array.from(t)
	};
}
var h = 0;
function b(e, n, i) {
	var l, c, u, f, d, s = [], p = !1, b = -1, w = {
		read: O,
		collect: g
	};
	function g(t, n) {
		var o, i;
		if (!n.has(w)) {
			if (n.add(w), s.length) {
				var a = t.get(e);
				a || (a = {
					watch: e.subscribe,
					keys: []
				}, t.set(e, a));
				try {
					for (var l = r(s), c = l.next(); !c.done; c = l.next()) {
						var u = c.value;
						"*" === u ? a.keys = ["*"] : "*" === a.keys[0] || a.keys.includes(u + "") || a.keys.push(u + "");
					}
				} catch (e) {
					o = { error: e };
				} finally {
					try {
						c && !c.done && (i = l.return) && i.call(l);
					} finally {
						if (o) throw o.error;
					}
				}
			}
			f?.forEach(function(e, r) {
				return r.collect(t, n);
			});
		}
	}
	function O() {
		var o, w;
		if (p) throw v("COMPUTED_CYCLE", "Computed cycle at \"".concat(i, "\"."));
		if (b === h) return u;
		if ((null == d ? void 0 : d.traversal) === h) throw d.error;
		d = void 0;
		var g = e.get(), O = a;
		p = !0;
		try {
			var m = (null == c ? void 0 : c.has(g)) || (null == l ? void 0 : l.every(function(e, r) {
				return Object.is(e, g[s[r]]);
			}));
			if (m && f) try {
				for (var j = r(f), x = j.next(); !x.done; x = j.next()) {
					var k = t(x.value, 2), E = k[0], P = k[1];
					try {
						if (Object.is(P, E.read())) continue;
					} catch (e) {}
					m = !1;
					break;
				}
			} catch (e) {
				o = { error: e };
			} finally {
				try {
					x && !x.done && (w = j.return) && w.call(j);
				} finally {
					if (o) throw o.error;
				}
			}
			if (!m) {
				f = void 0, a = function(e, r) {
					(null != f ? f : f = /* @__PURE__ */ new Map()).set(e, r);
				};
				var S = y(g, function(e) {
					var r = n(e);
					return r !== e ? r : (Object.keys(e), g);
				});
				s = S.keys, c = "*" === s[0] ? new WeakSet([g]) : void 0, l = c ? void 0 : s.map(function(e) {
					return g[e];
				}), u = S.value;
			}
			return b = h, u;
		} catch (e) {
			throw d = {
				traversal: h,
				error: e
			}, s = ["*"], l = void 0, c = void 0, e;
		} finally {
			p = !1, a = O;
		}
	}
	function m() {
		if (!a) return h++, O();
		var e = a;
		try {
			var r = O();
			return e(w, r), r;
		} catch (r) {
			throw e(w, Symbol()), r;
		}
	}
	var j, x, k, E, P = 0, S = !1, A = 0;
	function C() {
		var e = /* @__PURE__ */ new Map();
		g(e, /* @__PURE__ */ new Set()), k ??= /* @__PURE__ */ new Map(), k.forEach(function(r, t) {
			var n, o = r.keys, i = r.off, a = null === (n = e.get(t)) || void 0 === n ? void 0 : n.keys;
			a && o.length === a.length && o.every(function(e) {
				return a.includes(e);
			}) ? e.delete(t) : (i(), k.delete(t));
		}), e.forEach(function(e, r) {
			var t = e.keys, n = e.watch;
			k.set(r, {
				keys: t,
				off: n(R, t)
			});
		});
	}
	function D(e, r, t) {
		try {
			e(r, t);
		} catch (e) {
			console.error("[nexus-state] Observer of \"".concat(i, "\" failed"), e);
		}
	}
	function M(e, n) {
		var o, a, l;
		void 0 === n && (n = !1);
		try {
			var c = m();
			C();
			var u = S || !Object.is(E, c);
			if (S = !1, E = c, u && !n) {
				var f = ++A;
				try {
					for (var d = r(Array.from(j)), s = d.next(); !s.done; s = d.next()) {
						var v = t(s.value, 2), y = v[0], p = v[1];
						if (A !== f) break;
						null != j && j.has(y) && D(p, c, e);
					}
				} catch (e) {
					o = { error: e };
				} finally {
					try {
						s && !s.done && (a = d.return) && a.call(d);
					} finally {
						if (o) throw o.error;
					}
				}
			}
		} catch (r) {
			A++, S = !0, C(), (null !== (l = null == x ? void 0 : x.size) && void 0 !== l ? l : 0) < j.size && console.error("[nexus-state] Computed field \"".concat(i, "\" failed"), r), x && Array.from(x.values()).forEach(function(t) {
				return D(t, r, e);
			});
		}
	}
	function R(e, r) {
		null != j && j.size && M(r);
	}
	return o && o.set(m, function() {
		var e;
		return null !== (e = null == j ? void 0 : j.size) && void 0 !== e ? e : 0;
	}), {
		get: m,
		subscribe: function(e, r) {
			var t = ++P;
			return (null != j ? j : j = /* @__PURE__ */ new Map()).set(t, e), r && (null != x ? x : x = /* @__PURE__ */ new Map()).set(t, r), 1 === j.size && M(void 0, !0), function() {
				x?.delete(t), null != j && j.delete(t) && !j.size && (E = void 0, x = void 0, k?.forEach(function(e) {
					return e.off();
				}), k = void 0, j = void 0);
			};
		}
	};
}
function w(r) {
	try {
		if ("function" == typeof structuredClone) return structuredClone(r);
	} catch (e) {}
	return Array.isArray(r) ? r.slice() : r && "object" == typeof r ? e({}, r) : r;
}
function g(t) {
	var n, o, i, a, l, c = t, u = c.state, f = c.acts, d = w(u), y = w(u), p = /* @__PURE__ */ new Map(), h = [], g = 0, O = /* @__PURE__ */ new Set(), m = function(e, r) {
		var t, n = /* @__PURE__ */ new Set();
		"*" === e ? p.forEach(function(e) {
			return e.forEach(function(e) {
				return n.add(e);
			});
		}) : (e.forEach(function(e) {
			var r;
			return null === (r = p.get(e)) || void 0 === r ? void 0 : r.forEach(function(e) {
				return n.add(e);
			});
		}), null === (t = p.get("*")) || void 0 === t || t.forEach(function(e) {
			return n.add(e);
		})), n.forEach(function(e) {
			return e(y, r);
		});
	};
	function j(e) {
		return void 0 !== e ? y[e] : y;
	}
	var x = function(t, n) {
		var o, i, c = y, u = function(e) {
			if (void 0 !== e) return "string" == typeof e ? { source: e } : e;
		}(n), f = null != u ? u : l ? { source: l } : void 0, d = "function" == typeof t ? t(c) : t, s = e(e({}, y), d);
		try {
			for (var p = r(h), b = p.next(); !b.done; b = p.next()) {
				var w = (0, b.value)(c, s, f);
				void 0 !== w && (s = w);
			}
		} catch (e) {
			o = { error: e };
		} finally {
			try {
				b && !b.done && (i = p.return) && i.call(p);
			} finally {
				if (o) throw o.error;
			}
		}
		var j = [];
		for (var x in s) if (Object.prototype.hasOwnProperty.call(s, x)) {
			if (P && x in P) throw v("READ_ONLY_COMPUTED", "Read-only computed field \"".concat(x, "\". Update its inputs instead."));
			c[x] !== s[x] && j.push(x);
		}
		if (j.length) {
			if (y = s, g > 0) return j.forEach(function(e) {
				return O.add(e);
			}), void (u && (a = u));
			m(j, f);
		}
	};
	var k = function(e, r) {
		return void 0 === r && (r = ["*"]), 0 === r.length ? function() {} : "*" === r[0] ? (p.has("*") || p.set("*", /* @__PURE__ */ new Set()), p.get("*").add(e), function() {
			var r;
			null === (r = p.get("*")) || void 0 === r || r.delete(e);
		}) : (r.forEach(function(r) {
			p.has(r) || p.set(r, /* @__PURE__ */ new Set()), p.get(r).add(e);
		}), function() {
			r.forEach(function(r) {
				var t;
				return null === (t = p.get(r)) || void 0 === t ? void 0 : t.delete(e);
			});
		});
	}, E = c.computed || c.deps ? function(e, t, n) {
		var o, i, a, l, c = Object.create(null), u = Object.create(null), f = function(e) {
			var t, n, o, i = Object.create(null), a = function(t) {
				var n, a, l, c, u = e[t], f = Object.create(null), d = function(e) {
					var r;
					Object.defineProperty(f, e, {
						enumerable: !0,
						get: function() {
							return (null != r ? r : r = b(u, function(r) {
								return r[e];
							})).get();
						}
					});
				};
				try {
					for (var s = (n = void 0, r(Object.keys(u.get()))), v = s.next(); !v.done; v = s.next()) d(v.value);
				} catch (e) {
					n = { error: e };
				} finally {
					try {
						v && !v.done && (a = s.return) && a.call(s);
					} finally {
						if (n) throw n.error;
					}
				}
				var y = function(e) {
					Object.defineProperty(f, e, {
						enumerable: !0,
						get: function() {
							return u.computed[e].get();
						}
					});
				};
				try {
					for (var p = (l = void 0, r(Object.keys(null !== (o = u.computed) && void 0 !== o ? o : {}))), h = p.next(); !h.done; h = p.next()) y(h.value);
				} catch (e) {
					l = { error: e };
				} finally {
					try {
						h && !h.done && (c = p.return) && c.call(p);
					} finally {
						if (l) throw l.error;
					}
				}
				i[t] = f;
			};
			try {
				for (var l = r(Object.keys(e)), c = l.next(); !c.done; c = l.next()) a(c.value);
			} catch (e) {
				t = { error: e };
			} finally {
				try {
					c && !c.done && (n = l.return) && n.call(l);
				} finally {
					if (t) throw t.error;
				}
			}
			return i;
		}(null != n ? n : {}), d = Array.isArray(t) ? t : [t];
		try {
			for (var s = r(d), y = s.next(); !y.done; y = s.next()) {
				var p = y.value, h = function(r) {
					if ("*" === r || r in c || r in e.get()) throw v("COMPUTED_CONFLICT", "Conflicting computed field \"".concat(r, "\". Use a unique name outside state."));
					var t = p[r];
					if ("function" != typeof t) throw v("INVALID_COMPUTED", "Expected a function for computed field \"".concat(r, "\"."), TypeError);
					Object.defineProperty(c, r, {
						enumerable: !0,
						configurable: !0,
						get: function() {
							var n = Object.freeze(b(e, function(e) {
								return t.call({
									state: e,
									computed: u,
									deps: f
								}, e, u, f);
							}, r));
							return Object.defineProperty(c, r, {
								value: n,
								enumerable: !0,
								configurable: !1
							}), n;
						}
					}), Object.defineProperty(u, r, {
						enumerable: !0,
						get: function() {
							return c[r].get();
						}
					});
				};
				try {
					for (var w = (a = void 0, r(Object.keys(p))), g = w.next(); !g.done; g = w.next()) h(g.value);
				} catch (e) {
					a = { error: e };
				} finally {
					try {
						g && !g.done && (l = w.return) && l.call(w);
					} finally {
						if (a) throw a.error;
					}
				}
			}
		} catch (e) {
			o = { error: e };
		} finally {
			try {
				y && !y.done && (i = s.return) && i.call(s);
			} finally {
				if (o) throw o.error;
			}
		}
		return {
			handles: c,
			deps: f
		};
	}({
		get: j,
		subscribe: k
	}, null !== (i = c.computed) && void 0 !== i ? i : {}, c.deps) : void 0, P = c.computed ? null == E ? void 0 : E.handles : void 0;
	s && s(j, p, m, function(e) {
		m = e;
	}, P);
	var S = {};
	c.deps && Object.defineProperty(S, "deps", { value: E.deps });
	var A = function(e) {
		var r = E ? e.call(S, j, x, E.handles, E.deps) : e.call(S, j, x);
		if (r && "object" == typeof r) {
			if (c.deps && Object.prototype.hasOwnProperty.call(r, "deps")) throw v("RESERVED_ACTION", "Rename the action \"deps\". This name is reserved when the store declares deps.", TypeError);
			Object.assign(S, r);
		}
	};
	Array.isArray(f) ? f.forEach(function(e) {
		return A(e);
	}) : "function" == typeof f && A(f);
	var C = function(e) {
		var r = S[e];
		"function" == typeof r && (S[e] = function() {
			for (var t = [], n = 0; arguments.length > n; n++) t[n] = arguments[n];
			return function(e, r) {
				0 === g && (l = e), g++;
				try {
					return r();
				} finally {
					if (0 === --g) try {
						(function() {
							if (0 === g && O.size) {
								var e = [];
								O.forEach(function(r) {
									return e.push(r);
								});
								var r = null != a ? a : l ? { source: l } : void 0;
								O.clear(), a = void 0, m(e, r, l);
							}
						})();
					} finally {
						l = void 0;
					}
				}
			}(e, function() {
				return r.apply(S, t);
			});
		});
	};
	try {
		for (var D = r(Object.keys(S)), M = D.next(); !M.done; M = D.next()) C(M.value);
	} catch (e) {
		n = { error: e };
	} finally {
		try {
			M && !M.done && (o = D.return) && o.call(D);
		} finally {
			if (n) throw n.error;
		}
	}
	return e({
		get: j,
		set: x,
		reset: function() {
			for (var e, t, n = [], o = 0; arguments.length > o; o++) n[o] = arguments[o];
			if (0 !== n.length) {
				var i = {};
				try {
					for (var a = r(n), l = a.next(); !l.done; l = a.next()) {
						var c = l.value;
						c in d && (i[c] = w(d[c]));
					}
				} catch (r) {
					e = { error: r };
				} finally {
					try {
						l && !l.done && (t = a.return) && t.call(a);
					} finally {
						if (e) throw e.error;
					}
				}
				x(i, "reset");
			} else x(w(d), "reset");
		},
		subscribe: k,
		middleware: function(e) {
			return h.push(e), function() {
				var r = h.indexOf(e);
				-1 !== r && h.splice(r, 1);
			};
		},
		acts: S
	}, P ? { computed: P } : {});
}
// ../../npm/nexus-dom/dist/development/chunks/types-CGmfomPV.js
var LIVE_VALUE = Symbol.for("nexus-dom.live-value");
var FRAGMENT = Symbol.for("nexus-dom.fragment");
// ../../npm/nexus-dom/dist/development/chunks/store-view-DSQ6YQS1.js
function runDisposal(run) {
	let errors;
	const attempt = (cleanup) => {
		try {
			cleanup();
		} catch (error) {
			(errors ?? (errors = [])).push(error);
		}
	};
	attempt(() => run(attempt));
	if (errors?.length === 1) throw errors[0];
	if (errors) throw new AggregateError(errors, "nexus-dom: Multiple errors during cleanup.");
}
function disposeAfterFailure(error, cleanup) {
	try {
		cleanup();
	} catch (cleanupError) {
		throw new AggregateError([error, cleanupError], "nexus-dom: Rendering and cleanup failed.");
	}
}
function throwAfterDisposal(error, cleanup) {
	disposeAfterFailure(error, cleanup);
	throw error;
}
function disposeNodes(owner, nodes) {
	try {
		owner?.dispose();
	} finally {
		for (const node of nodes) node.parentNode?.removeChild(node);
	}
}
/**---
* ## ![logo](https://raw.githubusercontent.com/voodoofugu/nexus-dom/main/src/assets/nexus-dom-logo.png)
* ### ***NexusDOMError***:
* describes a renderer or application contract failure.
* @description
* Use `code` to handle a particular library failure. Errors thrown by
* application components keep their original type and message.
*/
var NexusDOMError = class extends Error {
	constructor(code, message) {
		super(`[${code}]\n${message}`);
		this.code = code;
		this.name = "nexus-dom";
	}
};
function nexusDOMError(code, message) {
	return new NexusDOMError(code, message);
}
var apiKey = Symbol.for("nexus-dom.devtools.v1");
var requestKey = Symbol.for("nexus-dom.devtools.record.v1");
var limit = 512;
function label(value) {
	return /^[a-zA-Z_$][\w$.-]{0,63}$/.test(value) ? value : "anonymous";
}
function domName(node) {
	const tag = label(node.localName);
	const first = Element.prototype.getAttribute.call(node, "class")?.split(" ", 1)[0];
	return first && /^[a-zA-Z_-][\w-]*$/.test(first) && tag.length + first.length < 64 ? tag + "." + first : tag;
}
var Recording = class {
	constructor() {
		this.checkWrites = false;
		this.stores = /* @__PURE__ */ new WeakMap();
		this.jobs = /* @__PURE__ */ new WeakMap();
		this.jobStack = [];
		this.nextJob = 0;
		this.sequence = 0;
		this.batch = 0;
		this.batches = [];
		this.sources = /* @__PURE__ */ new WeakMap();
		this.targets = /* @__PURE__ */ new Map();
		this.byOwner = /* @__PURE__ */ new WeakMap();
		this.details = /* @__PURE__ */ new Map();
		this.nextId = 1;
		this.events = [];
		this.owners = /* @__PURE__ */ new WeakMap();
		this.components = /* @__PURE__ */ new Map();
		this.nodes = /* @__PURE__ */ new WeakMap();
		this.heat = /* @__PURE__ */ new WeakMap();
	}
	before(node, field) {
		if (!this.checkWrites) return;
		if (node instanceof Text) return node.data;
		if (node instanceof Element && (field === "style" || field.startsWith("style."))) return Element.prototype.getAttribute.call(node, "style");
	}
	get activeJob() {
		return this.jobStack.at(-1);
	}
	find(owner) {
		while (owner) {
			const match = this.owners.get(owner);
			if (match) return match.id;
			owner = owner.parent;
		}
		return 0;
	}
	mount(owner, type, output, container) {
		let name = "Root";
		if (!type && container instanceof Element) {
			const id = Element.prototype.getAttribute.call(container, "id");
			if (id && /^[a-zA-Z_][\w-]{0,57}$/.test(id)) name += "." + id;
		}
		if (type) {
			name = "anonymous";
			try {
				const read = (fn, key) => {
					const value = Object.getOwnPropertyDescriptor(fn, key)?.value;
					return typeof value === "string" && label(value) === value ? value : void 0;
				};
				const explicit = read(type, "displayName");
				const inferred = read(type, "name");
				name = explicit ?? inferred ?? name;
				if (!explicit && !inferred && output && typeof output === "object" && Object.getOwnPropertyDescriptor(output, "kind")?.value === "store-view") {
					const render = Object.getOwnPropertyDescriptor(output, "render")?.value;
					if (typeof render === "function") name = read(render, "displayName") ?? read(render, "name") ?? name;
				}
			} catch {}
		}
		const item = {
			id: this.nextId++,
			parent: this.find(owner.parent),
			name
		};
		this.details.set(item.id, {
			targets: /* @__PURE__ */ new Set(),
			stores: [],
			reads: [],
			writes: 0,
			patches: 0,
			replacements: 0
		});
		this.owners.set(owner, item);
		this.components.set(item.id, item);
		this.emit("mount", item.id, item.name);
	}
	dispose(owner) {
		const ids = this.byOwner.get(owner);
		if (ids) {
			const component = this.details.get(this.find(owner));
			for (const id of ids) {
				const node = this.targets.get(id)?.deref();
				if (node && this.nodes.get(node)?.id === id) this.nodes.delete(node);
				component?.targets.delete(id);
				this.targets.delete(id);
			}
			this.byOwner.delete(owner);
		}
		const item = this.owners.get(owner);
		if (!item) return;
		this.emit("dispose", item.id, item.name);
		this.components.delete(item.id);
		this.details.delete(item.id);
		this.owners.delete(owner);
	}
	node(owner, node) {
		const info = {
			id: this.nextId++,
			component: this.find(owner),
			bindings: /* @__PURE__ */ new Map()
		};
		if (typeof WeakRef !== "undefined") {
			this.targets.set(info.id, new WeakRef(node));
			this.details.get(info.component)?.targets.add(info.id);
			let ids = this.byOwner.get(owner);
			if (!ids) this.byOwner.set(owner, ids = /* @__PURE__ */ new Set());
			ids.add(info.id);
		}
		this.nodes.set(node, info);
		return info;
	}
	inspect(node) {
		const info = this.nodes.get(node);
		return info && this.components.has(info.component) ? {
			component: info.component,
			id: info.id
		} : null;
	}
	bounds(id) {
		const node = this.targets.get(id)?.deref();
		if (!node?.isConnected) return null;
		const element = node instanceof Element ? node : node.parentElement;
		if (!element) return null;
		const { x, y, width, height } = element.getBoundingClientRect();
		return {
			x,
			y,
			width,
			height
		};
	}
	source(live) {
		let source = this.sources.get(live);
		if (!source) {
			source = {
				id: this.nextId++,
				keys: []
			};
			this.sources.set(live, source);
		}
		return source;
	}
	derive(live, base) {
		this.sources.set(live, this.source(base));
	}
	keys(keys) {
		return keys.slice(0, 16).map((key) => key === "*" ? "all-fields" : typeof key === "string" ? label(key) : "anonymous");
	}
	dependencies(live, keys) {
		this.source(live).keys = this.keys(keys);
	}
	scope(source, items) {
		const ids = [];
		for (const item of items) {
			const id = Object.getOwnPropertyDescriptor(item.nexus.get, Symbol.for("nexus-state.devtools.id.v1"))?.value;
			if (Number.isSafeInteger(id) && id > 0) ids.push(id);
		}
		this.stores.set(source, ids);
	}
	namespace(source, child) {
		const ids = this.stores.get(source) ?? [];
		for (const id of this.stores.get(child) ?? []) if (!ids.includes(id)) ids.push(id);
		this.stores.set(source, ids);
	}
	reads(owner, keys, source) {
		const stats = this.details.get(this.find(owner));
		if (stats) {
			stats.reads = this.keys(keys);
			stats.stores = this.stores.get(source) ?? [];
		}
	}
	connect(node, field, live) {
		this.nodes.get(node)?.bindings.set(label(field), this.source(live));
	}
	disconnect(node, field) {
		this.nodes.get(node)?.bindings.delete(label(field));
	}
	resolve(id) {
		const node = this.targets.get(id)?.deref();
		return node?.isConnected ? node : null;
	}
	describe(component, selected = 0, page = 0) {
		const stats = this.details.get(component);
		if (!stats) return null;
		const { writes, patches, replacements, reads, targets } = stats;
		const nodes = [];
		const preview = (id) => {
			const node = this.resolve(id);
			const info = node && this.nodes.get(node);
			if (!info || info.component !== component || info.id !== id) return;
			const tag = node instanceof Element ? domName(node) : "text";
			const bindings = Array.from(info.bindings).slice(0, 16).map(([field, source]) => ({
				field,
				source: source.id,
				keys: [...source.keys]
			}));
			nodes.push({
				id,
				tag,
				bindings
			});
		};
		const pages = Math.max(1, Math.ceil(targets.size / 100));
		page = Number.isSafeInteger(page) ? Math.min(Math.max(0, page), pages - 1) : 0;
		if (targets.has(selected)) {
			let index = 0;
			for (const id of targets) {
				if (id === selected) break;
				index++;
			}
			page = Math.floor(index / 100);
			preview(selected);
		}
		let index = 0;
		for (const id of targets) {
			if (index >= (page + 1) * 100) break;
			if (index++ >= page * 100 && id !== selected) preview(id);
		}
		return {
			component,
			writes,
			patches,
			replacements,
			stores: stats.stores.slice(0, 64),
			reads: [...reads],
			total: targets.size,
			page,
			nodes
		};
	}
	begin() {
		return performance.now();
	}
	binding(owner, node, field, live, start, before) {
		if (start === void 0) return;
		this.emit("binding", this.find(owner), label(field), node, start, this.source(live), before);
	}
	view(owner, operation, node, start, reason) {
		if (start === void 0) return;
		this.emit(operation, this.find(owner), reason ?? "tracked", node, start);
	}
	comparing() {
		this.mismatch = void 0;
	}
	reject(reason) {
		this.mismatch ?? (this.mismatch = reason);
	}
	comparison(node, matched, reason) {
		const info = this.nodes.get(node);
		if (!matched) this.failure = reason ?? this.mismatch ?? "structure";
		this.emit("compare", info?.component ?? 0, matched ? "retained" : reason ?? this.mismatch ?? "structure", node);
	}
	pendingJob(previous) {
		return previous && this.jobs.get(previous);
	}
	enqueue(update, previous) {
		const job = previous ?? {
			id: ++this.nextJob,
			causes: [],
			incomplete: false
		};
		let notification = 0;
		try {
			const active = (Object.getOwnPropertyDescriptor(window, Symbol.for("nexus-state.devtools.v1"))?.value)?.active;
			if (Number.isSafeInteger(active) && active > 0) notification = active;
		} catch {}
		const causes = notification ? [notification] : this.activeJob?.causes;
		if (!causes?.length || !notification && this.activeJob?.incomplete) job.incomplete = true;
		for (const id of causes ?? []) {
			if (job.causes.includes(id)) continue;
			if (job.causes.length >= 32) {
				job.incomplete = true;
				break;
			}
			job.causes.push(id);
		}
		this.jobs.set(update, job);
		const run = update.run;
		const stack = this.jobStack;
		update.run = () => {
			stack.push(job);
			try {
				run.call(update);
			} finally {
				stack.pop();
			}
		};
	}
	openBatch() {
		this.batches.push(++this.batch);
	}
	closeBatch(jobs) {
		this.emit("commit", 0, String(jobs));
		this.batches.pop();
	}
	emit(operation, component, detail, node, start, source, before) {
		const stats = this.details.get(component);
		if (stats) {
			if (operation === "binding") stats.writes++;
			if (operation === "patch") stats.patches++;
			if (operation === "replace") stats.replacements++;
		}
		const at = performance.now();
		const duration = start === void 0 ? 0 : Math.max(0, at - start);
		const id = node ? this.nodes.get(node)?.id ?? 0 : 0;
		const element = node instanceof Element ? node : node?.parentElement;
		const tag = element ? domName(element) : "";
		let heat = "green";
		if (node && id && operation !== "compare") {
			let sample = this.heat.get(node);
			if (!sample || at - sample.start >= 250) {
				sample = {
					start: at,
					count: 0,
					cost: 0
				};
				this.heat.set(node, sample);
			}
			sample.count++;
			sample.cost += duration;
			if (sample.count >= 3) heat = sample.cost / sample.count >= 8 ? "red" : "yellow";
		}
		const seq = ++this.sequence;
		const job = operation === "commit" ? void 0 : this.activeJob;
		this.events[(seq - 1) % limit] = {
			...before !== void 0 && node ? { unchanged: this.before(node, detail) === before } : {},
			job: job?.id ?? 0,
			causes: job?.causes ?? [],
			incomplete: job?.incomplete ?? false,
			seq,
			at,
			operation,
			component,
			node: id,
			tag,
			detail,
			duration,
			heat,
			batch: this.batches[this.batches.length - 1] ?? 0,
			source: source?.id ?? 0,
			keys: source?.keys ?? (operation === "patch" || operation === "replace" ? stats?.reads ?? [] : [])
		};
	}
	read(after) {
		const first = Math.max(0, this.sequence - limit);
		const events = [];
		for (let i = Math.max(first, after); i < this.sequence; i++) {
			const event = this.events[i % limit];
			events.push({
				...event,
				causes: [...event.causes],
				keys: [...event.keys]
			});
		}
		return {
			cursor: this.sequence,
			dropped: Math.max(0, first - after),
			events
		};
	}
	tree() {
		return Array.from(this.components.values(), (item) => ({ ...item }));
	}
};
var trace;
function installDiagnostics() {
	if (typeof window === "undefined" || Object.getOwnPropertyDescriptor(window, apiKey)) return;
	let timer;
	const stop = () => {
		window.clearTimeout(timer);
		trace = void 0;
	};
	const keepAlive = () => {
		window.clearTimeout(timer);
		timer = window.setTimeout(stop, 3e4);
	};
	const start = () => {
		trace ?? (trace = new Recording());
		keepAlive();
	};
	const api = Object.freeze({
		version: 1,
		start,
		stop,
		read(after = 0, checkWrites = false) {
			if (trace) {
				keepAlive();
				trace.checkWrites = checkWrites === true;
			}
			return trace?.read(Number.isSafeInteger(after) && after >= 0 ? after : 0) ?? null;
		},
		tree: () => trace?.tree() ?? [],
		inspect: (node) => trace?.inspect(node) ?? null,
		describe: (component, node, page) => trace?.describe(component, node, page) ?? null,
		bounds: (id) => trace?.bounds(id) ?? null
	});
	if (!Reflect.defineProperty(window, apiKey, {
		value: api,
		configurable: true
	})) return;
	if (Object.getOwnPropertyDescriptor(window, requestKey)?.value === true) start();
}
/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
function __classPrivateFieldGet(receiver, state, kind, f) {
	if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
	if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
	return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
}
function __classPrivateFieldSet(receiver, state, value, kind, f) {
	if (kind === "m") throw new TypeError("Private method is not writable");
	if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
	if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
	return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
}
var noSubscription = () => {};
function trackSelector(state, selector, readCurrent) {
	let keys = /* @__PURE__ */ new Set();
	let all = false;
	const proxy = new Proxy(state, {
		get(target, property, receiver) {
			if (keys && property in target) keys.add(property);
			if (!keys && readCurrent && Object.hasOwn(target, property)) return readCurrent(property);
			return Reflect.get(target, property, receiver);
		},
		has(target, property) {
			if (property in target) keys?.add(property);
			return Reflect.has(target, property);
		},
		ownKeys(target) {
			if (keys) all = true;
			return Reflect.ownKeys(target);
		}
	});
	try {
		return {
			value: selector(proxy),
			dependencies: all ? ["*"] : Array.from(keys)
		};
	} finally {
		keys = void 0;
	}
}
function sameDependencies(left, right) {
	if (left.length !== right.length) return false;
	const rightKeys = right;
	return left.every((key) => rightKeys.includes(key));
}
var _a;
var _b;
var _RowContext_ownerOrId;
var bindingCache = /* @__PURE__ */ new WeakMap();
var sourceKeys = /* @__PURE__ */ new WeakMap();
var selectorSources = /* @__PURE__ */ new WeakMap();
function sameListSource(previous, next) {
	if (previous === next) return true;
	const source = selectorSources.get(previous);
	return source !== void 0 && source === selectorSources.get(next);
}
var RENDER_SUBSCRIBE = Symbol("nexus-dom.render-subscribe");
function supportsRenderErrors(source) {
	return RENDER_SUBSCRIBE in source;
}
function subscribeForRender(source, listener, onError) {
	const subscribe = source[RENDER_SUBSCRIBE];
	return typeof subscribe === "function" ? subscribe.call(source, listener, onError) : source.subscribe(listener);
}
function trackLiveUpdates(current, project, isEqual, listener, onError) {
	let failed = false;
	const fail = (error, context) => {
		if (!onError) throw error;
		failed = true;
		onError(error, context);
	};
	return {
		fail,
		update(input, context) {
			let next;
			try {
				next = project(input);
				if (!failed && isEqual(current, next)) return;
			} catch (error) {
				fail(error, context);
				return;
			}
			failed = false;
			current = next;
			listener(next, context);
		}
	};
}
function conditionalLive(source, truthy, fallback) {
	return {
		...branchLive(source, (visible) => visible ? truthy : fallback, { key: Boolean }),
		choices: [truthy, fallback]
	};
}
var MappedLiveValue = class {
	constructor(source, project, isEqual) {
		this.source = source;
		this.project = project;
		this.isEqual = isEqual;
		this[_a] = true;
	}
	get() {
		return this.project(this.source.get());
	}
	subscribe(listener) {
		return this[RENDER_SUBSCRIBE](listener);
	}
	[(_a = LIVE_VALUE, RENDER_SUBSCRIBE)](listener, onError) {
		const { update, fail } = trackLiveUpdates(this.project(this.source.get()), this.project, this.isEqual, listener, onError);
		return subscribeForRender(this.source, update, onError ? fail : void 0);
	}
	map(nextProject, nextEqual) {
		return mapLive(this, nextProject, nextEqual);
	}
	choose(truthy, fallback) {
		return conditionalLive(this, truthy, fallback);
	}
	branch(project, options) {
		return branchLive(this, project, options);
	}
	each(project) {
		return eachLive(this, project);
	}
};
var readField = (value, property) => value === null || value === void 0 ? void 0 : value[property];
var FieldLiveValue = class {
	constructor(source, property) {
		this.source = source;
		this.property = property;
	}
	get [LIVE_VALUE]() {
		return true;
	}
	get() {
		return readField(this.source.get(), this.property);
	}
	subscribe(listener) {
		this.addListener(listener);
		let active = true;
		return () => {
			if (!active) return;
			active = false;
			this.removeListener(listener);
		};
	}
	addListener(listener) {
		const current = this.listeners;
		if (!current) this.listeners = listener;
		else if (current instanceof Set) current.add(listener);
		else this.listeners = /* @__PURE__ */ new Set([current, listener]);
	}
	removeListener(listener) {
		const listeners = this.listeners;
		if (listeners === listener) this.listeners = void 0;
		else if (listeners instanceof Set) {
			listeners.delete(listener);
			if (listeners.size === 1) this.listeners = listeners.values().next().value;
		}
	}
	update(previous, next, context) {
		const previousField = readField(previous, this.property);
		const nextField = readField(next, this.property);
		if (Object.is(previousField, nextField)) return;
		const listeners = this.listeners;
		if (!listeners) return;
		if (listeners instanceof Set) for (const listener of Array.from(listeners)) if (typeof listener === "function") listener(nextField, context);
		else listener.notify(nextField, context);
		else if (typeof listeners === "function") listeners(nextField, context);
		else listeners.notify(nextField, context);
	}
	map(project, isEqual) {
		return mapLive(this, project, isEqual);
	}
	choose(truthy, fallback) {
		return conditionalLive(this, truthy, fallback);
	}
	branch(project, options) {
		return branchLive(this, project, options);
	}
	each(project) {
		return eachLive(this, project);
	}
};
function getRowField(live) {
	return live instanceof FieldLiveValue ? live : void 0;
}
function mapLive(source, project, isEqual = Object.is) {
	const mapped = new MappedLiveValue(source, project, isEqual);
	trace?.derive(mapped, source);
	return mapped;
}
var MUTABLE_CURRENT = Symbol("nexus-dom.mutable-current");
var MUTABLE_LISTENERS = Symbol("nexus-dom.mutable-listeners");
var MUTABLE_FIELDS = Symbol("nexus-dom.mutable-fields");
var INLINE_FIELD_LIMIT = 4;
var MutableLiveValue = class {
	constructor(initial) {
		this[_b] = true;
		this[MUTABLE_CURRENT] = initial;
	}
	get() {
		return this[MUTABLE_CURRENT];
	}
	subscribe(listener) {
		const current = this[MUTABLE_LISTENERS];
		if (!current) this[MUTABLE_LISTENERS] = listener;
		else if (current instanceof Set) current.add(listener);
		else this[MUTABLE_LISTENERS] = /* @__PURE__ */ new Set([current, listener]);
		let active = true;
		return () => {
			if (!active) return;
			active = false;
			const listeners = this[MUTABLE_LISTENERS];
			if (listeners === listener) this[MUTABLE_LISTENERS] = void 0;
			else if (listeners instanceof Set) {
				listeners.delete(listener);
				if (listeners.size === 1) this[MUTABLE_LISTENERS] = listeners.values().next().value;
			}
		};
	}
	map(project, isEqual) {
		return mapLive(this, project, isEqual);
	}
	choose(truthy, fallback) {
		return conditionalLive(this, truthy, fallback);
	}
	branch(project, options) {
		return branchLive(this, project, options);
	}
	each(project) {
		return eachLive(this, project);
	}
	$field(property) {
		const fields = this[MUTABLE_FIELDS];
		if (!fields) {
			const field = new FieldLiveValue(this, property);
			this[MUTABLE_FIELDS] = field;
			return field;
		}
		if (fields instanceof Map) {
			let field = fields.get(property);
			if (!field) {
				field = new FieldLiveValue(this, property);
				fields.set(property, field);
			}
			return field;
		}
		let last = fields;
		let count = 1;
		while (last.property !== property && last.next) {
			last = last.next;
			count++;
		}
		if (last.property === property) return last;
		const field = new FieldLiveValue(this, property);
		last.next = field;
		if (count === INLINE_FIELD_LIMIT) {
			const cache = /* @__PURE__ */ new Map();
			for (let entry = fields; entry; entry = entry.next) cache.set(entry.property, entry);
			this[MUTABLE_FIELDS] = cache;
		}
		return field;
	}
	set(value, context) {
		const previous = this[MUTABLE_CURRENT];
		if (Object.is(previous, value)) return;
		this[MUTABLE_CURRENT] = value;
		const listeners = this[MUTABLE_LISTENERS];
		if (listeners instanceof Set) for (const listener of Array.from(listeners)) listener(value, context);
		else if (listeners) listeners(value, context);
		const fields = this[MUTABLE_FIELDS];
		if (!fields) return;
		if (fields instanceof Map) for (const field of fields.values()) field.update(previous, value, context);
		else for (let field = fields; field; field = field.next) field.update(previous, value, context);
	}
};
_b = LIVE_VALUE;
var mutableItemProxyHandler = { get(target, property, receiver) {
	if (property === RENDER_SUBSCRIBE) return void 0;
	if (property === MUTABLE_LISTENERS || property === MUTABLE_FIELDS || property in target) return Reflect.get(target, property, receiver);
	return target.$field(property);
} };
var RowContext = class {
	constructor(owner) {
		_RowContext_ownerOrId.set(this, void 0);
		__classPrivateFieldSet(this, _RowContext_ownerOrId, owner, "f");
	}
	get id() {
		const ownerOrId = __classPrivateFieldGet(this, _RowContext_ownerOrId, "f");
		return typeof ownerOrId === "string" ? ownerOrId : __classPrivateFieldSet(this, _RowContext_ownerOrId, ownerOrId.id(), "f");
	}
};
_RowContext_ownerOrId = /* @__PURE__ */ new WeakMap();
var forwardedLists = /* @__PURE__ */ new WeakSet();
function keyedChildren(children, identity, visit) {
	const keys = /* @__PURE__ */ new Set();
	const rows = [];
	for (const child of children) {
		if (!child || typeof child !== "object" || !("key" in child) || child.kind !== "element" && child.kind !== "component" && child.kind !== "fragment" || child.key === void 0 || keys.has(child.key)) return children;
		keys.add(child.key);
		rows.push({
			id: child.key,
			child
		});
	}
	for (const row of rows) row.child = visit(row.child, true);
	const source = new MutableLiveValue(rows);
	forwardedLists.add(source);
	selectorSources.set(source, identity);
	return source.each((item) => item.get().child);
}
function createMutableLiveItem(initial, owner) {
	const mutable = new MutableLiveValue(initial);
	return {
		live: new Proxy(mutable, mutableItemProxyHandler),
		controller: mutable,
		row: new RowContext(owner)
	};
}
function branchLive(source, project, options) {
	return {
		kind: "dynamic",
		source,
		project,
		...options?.key ? { key: options.key } : {}
	};
}
function eachLive(source, project) {
	const stateKey = sourceKeys.get(source);
	return {
		kind: "keyed",
		source,
		...stateKey === void 0 ? {} : { stateKey },
		project
	};
}
function selectorLive(nexus, selector, isEqual = Object.is, sourceKey, track = (state) => trackSelector(state, selector)) {
	const live = {
		[LIVE_VALUE]: true,
		get: () => selector(nexus.get()),
		subscribe(listener) {
			return live[RENDER_SUBSCRIBE](listener);
		},
		[RENDER_SUBSCRIBE](listener, onError) {
			const initial = nexus.get();
			if (sourceKey !== void 0 && Object.hasOwn(initial, sourceKey)) {
				const keys = [sourceKey];
				trace?.dependencies(live, keys);
				const { update } = trackLiveUpdates(selector(initial), selector, isEqual, listener, onError);
				let active = true;
				const stop = nexus.subscribe((state, context) => {
					if (active) update(state, context);
				}, keys);
				return () => {
					if (!active) return;
					active = false;
					stop();
				};
			}
			const tracked = track(initial);
			let dependencies = tracked.dependencies;
			trace?.dependencies(live, dependencies);
			let disposed = false;
			let unsubscribe = () => {};
			const project = (state) => {
				const next = track(state);
				if (!sameDependencies(dependencies, next.dependencies)) {
					const previousUnsubscribe = unsubscribe;
					unsubscribe = nexus.subscribe((state, ctx) => handle(state, ctx), next.dependencies);
					dependencies = next.dependencies;
					trace?.dependencies(live, dependencies);
					previousUnsubscribe();
				}
				return next.value;
			};
			const { update } = trackLiveUpdates(tracked.value, project, isEqual, listener, onError);
			const handle = (state, context) => {
				if (!disposed) update(state, context);
			};
			unsubscribe = nexus.subscribe(handle, dependencies);
			return () => {
				if (disposed) return;
				disposed = true;
				unsubscribe();
			};
		},
		map(project, nextEqual) {
			return mapLive(live, project, nextEqual);
		},
		choose(truthy, fallback) {
			return conditionalLive(live, truthy, fallback);
		},
		branch(project, options) {
			return branchLive(live, project, options);
		},
		each(project) {
			return eachLive(live, project);
		}
	};
	if (sourceKey !== void 0) sourceKeys.set(live, sourceKey);
	return live;
}
function createStoreField(source, key) {
	return selectorLive(source, (state) => state[key], Object.is, key);
}
function bind(nexus) {
	const existing = bindingCache.get(nexus);
	if (existing) return existing;
	const cache = /* @__PURE__ */ new Map();
	const binding = new Proxy(Object.create(null), { get(_target, property) {
		let value = cache.get(property);
		if (!value) {
			value = selectorLive(nexus, (state) => state[property]);
			sourceKeys.set(value, property);
			cache.set(property, value);
		}
		return value;
	} });
	bindingCache.set(nexus, binding);
	return binding;
}
/**---
* ## ![logo](https://raw.githubusercontent.com/voodoofugu/nexus-dom/main/src/assets/nexus-dom-logo.png)
* ### ***isLiveValue***:
* checks whether a value is a Nexus DOM live binding.
* @param value the value to narrow.
* @returns whether the value implements the live-value protocol.
*/
function isLiveValue(value) {
	return typeof value === "object" && value !== null && value[LIVE_VALUE] === true;
}
function createTrackedSelector(source, selector, isEqual, track) {
	const live = selectorLive(source, selector, isEqual, void 0, track);
	selectorSources.set(live, source);
	return live;
}
var rawHTML = /* @__PURE__ */ new Set([
	"innerhtml",
	"outerhtml",
	"srcdoc",
	"dangerouslysetinnerhtml"
]);
var urlAttributes = /* @__PURE__ */ new Set([
	"href",
	"src",
	"action",
	"formaction",
	"poster",
	"xlink:href",
	"xlinkhref"
]);
var allowedProtocols = /* @__PURE__ */ new Set([
	"http:",
	"https:",
	"mailto:",
	"tel:"
]);
var validationBase = "https://nexus.invalid/";
var isEventProperty = (property) => /^on[A-Z]/.test(property);
function checkedDOMValue(element, property, value) {
	const name = property.toLowerCase();
	if (rawHTML.has(name) || name.startsWith("on")) throw nexusDOMError("UNSAFE_DOM_PROPERTY", `Cannot use "${property}" as a DOM property. Use JSX children or a function event handler.`);
	if (typeof value === "boolean" && name.startsWith("aria-")) return String(value);
	if (value === null || value === void 0 || value === false || value === true || !urlAttributes.has(name) && !(name === "data" && element.toLowerCase() === "object")) return value;
	const url = String(value);
	let protocol;
	try {
		protocol = new URL(url, validationBase).protocol;
	} catch {}
	if (!protocol || !allowedProtocols.has(protocol)) throw nexusDOMError("UNSAFE_DOM_URL", `"${property}" requires a relative URL or an http, https, mailto or tel URL.`);
	return url;
}
function hasTextareaValue(type, props) {
	return type === "textarea" && ("value" in props || "defaultValue" in props);
}
function selectionValues(value, multiple) {
	return new Set(multiple && Array.isArray(value) ? value.map(String) : [String(value ?? "")]);
}
function defaultSelectedOptions(select) {
	const options = Array.from(select.options);
	const defaults = options.filter((option) => option.defaultSelected);
	if (select.multiple) return defaults;
	if (defaults.length) return defaults.slice(-1);
	if (select.size > 1) return [];
	const first = options.find((option) => !option.disabled && !(option.parentElement?.localName === "optgroup" && option.parentElement.hasAttribute("disabled")));
	return first ? [first] : [];
}
function hasEditedValue(element, property) {
	if (property === "checked" && element.localName === "input") {
		const input = element;
		return input.checked !== input.defaultChecked;
	}
	if (property !== "value") return false;
	if (element.localName === "input" || element.localName === "textarea") {
		const field = element;
		return field.value !== field.defaultValue;
	}
	if (element.localName === "select") {
		const select = element;
		const defaults = defaultSelectedOptions(select);
		const selected = select.selectedOptions;
		return selected.length !== defaults.length || defaults.some((option, index) => option !== selected[index]);
	}
	return false;
}
var MOUNTED = Symbol("nexus-dom.owner-mounted");
var disposeCleanup = (cleanup) => {
	if (typeof cleanup === "function") cleanup();
	else cleanup.dispose();
};
var ID_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
var hashIdentity = (value) => {
	let first = 3735928559;
	let second = 1103547991;
	for (let index = 0; index < value.length; index++) {
		const code = value.charCodeAt(index);
		first = Math.imul(first ^ code, 2654435761);
		second = Math.imul(second ^ code, 1597334677);
	}
	first = Math.imul(first ^ first >>> 16, 2246822507) ^ Math.imul(second ^ second >>> 13, 3266489909);
	second = Math.imul(second ^ second >>> 16, 2246822507) ^ Math.imul(first ^ first >>> 13, 3266489909);
	let hash = (second & 2097151) * 4294967296 + (first >>> 0);
	let encoded = "";
	for (let index = 0; index < 7; index++) {
		encoded = ID_ALPHABET[hash % 62] + encoded;
		hash = Math.floor(hash / 62);
	}
	return encoded;
};
var encodeKey = (key, ids) => {
	if (typeof key === "string") return `s${key.length}:${key}`;
	if (typeof key === "number") {
		if (Object.is(key, -0)) return "n:-0";
		return `n:${String(key)}`;
	}
	const globalKey = Symbol.keyFor(key);
	if (globalKey !== void 0) return `g${globalKey.length}:${globalKey}`;
	const symbolIds = ids.symbolIds ?? (ids.symbolIds = /* @__PURE__ */ new Map());
	let symbolId = symbolIds.get(key);
	if (symbolId === void 0) {
		symbolId = ids.nextSymbolId++;
		symbolIds.set(key, symbolId);
	}
	return `y:${symbolId.toString(36)}`;
};
var Owner = class {
	constructor(parent, tracked = true, identity) {
		this.parent = parent;
		this.disposed = false;
		this.nextIdChild = 0;
		this.localStoreIndex = 0;
		this.ids = parent?.ids ?? {
			prefix: identity ?? "r0",
			symbolIds: void 0,
			nextSymbolId: 0,
			claims: void 0,
			localStores: void 0
		};
		this.idPath = parent ? `${parent.idPath}/${identity ?? parent.reserveIdSegment("o")}` : "";
		if (parent && tracked) (parent.children ?? (parent.children = /* @__PURE__ */ new Set())).add(this);
	}
	setComponentIdentity(type, key) {
		this.componentIdentity = {
			type,
			key
		};
	}
	hasComponentIdentity() {
		return this.componentIdentity !== void 0;
	}
	acquireLocalStore(create, release) {
		var _a;
		const identity = this.componentIdentity;
		if (!identity) return create();
		const stores = (_a = this.ids).localStores ?? (_a.localStores = /* @__PURE__ */ new Map());
		const entries = stores.get(this.idPath) ?? [];
		let entry = entries.find((item) => item.type === identity.type && Object.is(item.key, identity.key));
		if (!entry) {
			entry = {
				...identity,
				slots: []
			};
			entries.push(entry);
			stores.set(this.idPath, entries);
		}
		const slotIndex = this.localStoreIndex++;
		let slot = entry.slots[slotIndex];
		if (!slot) {
			slot = {
				value: create(),
				claims: 0,
				release: (value) => release(value)
			};
			entry.slots[slotIndex] = slot;
		}
		slot.claims++;
		const claimedSlot = slot;
		const claimedEntry = entry;
		this.addCleanup(() => {
			if (--claimedSlot.claims > 0) return;
			claimedEntry.slots[slotIndex] = void 0;
			try {
				claimedSlot.release(claimedSlot.value);
			} finally {
				if (claimedEntry.slots.every((item) => !item)) {
					const index = entries.indexOf(claimedEntry);
					if (index >= 0) entries.splice(index, 1);
					if (entries.length === 0) stores.delete(this.idPath);
				}
			}
		});
		return slot.value;
	}
	reserveIdSegment(kind) {
		return `${kind}${(this.nextIdChild++).toString(36)}`;
	}
	keyedIdSegment(region, key) {
		if (typeof key === "object") return `${region}/a${key.slot.toString(36)}`;
		return `${region}/k${encodeKey(key, this.ids)}`;
	}
	id() {
		var _a;
		const identity = `v2\0${this.ids.prefix}\0${this.idPath}`;
		const token = hashIdentity(identity);
		const claims = (_a = this.ids).claims ?? (_a.claims = /* @__PURE__ */ new Map());
		const existing = claims.get(token);
		if (existing !== void 0 && existing.identity !== identity) throw nexusDOMError("ID_HASH_COLLISION", "Component id hash collision.");
		const claim = existing ?? {
			identity,
			owners: this
		};
		if (existing) {
			if (existing.owners instanceof Set) existing.owners.add(this);
			else if (existing.owners !== this) existing.owners = /* @__PURE__ */ new Set([existing.owners, this]);
		} else claims.set(token, claim);
		this.addCleanup(() => {
			if (claims.get(token) !== claim) return;
			if (claim.owners instanceof Set) {
				claim.owners.delete(this);
				if (claim.owners.size === 0) claims.delete(token);
				else if (claim.owners.size === 1) claim.owners = claim.owners.values().next().value;
			} else if (claim.owners === this) claims.delete(token);
		});
		return `nxs-${token}`;
	}
	addCleanup(cleanup) {
		if (this.disposed) {
			disposeCleanup(cleanup);
			return;
		}
		const cleanups = this.cleanups;
		if (!cleanups) this.cleanups = cleanup;
		else if (Array.isArray(cleanups)) cleanups.push(cleanup);
		else this.cleanups = [cleanups, cleanup];
	}
	addMount(mount) {
		if (this.disposed) return;
		if (this.mounts === MOUNTED) {
			mount();
			return;
		}
		const mounts = this.mounts;
		if (!mounts) this.mounts = mount;
		else if (Array.isArray(mounts)) mounts.push(mount);
		else this.mounts = [mounts, mount];
	}
	afterRefs(callback) {
		if (!this.disposed && !this.isMounted()) (this.afterMount ?? (this.afterMount = [])).push(callback);
	}
	isMounted() {
		return this.mounts === MOUNTED;
	}
	mount() {
		if (this.disposed || this.mounts === MOUNTED) return;
		const mounts = this.mounts;
		this.mounts = MOUNTED;
		if (Array.isArray(mounts)) for (const mount of mounts) mount();
		else mounts?.();
		if (this.children) for (const child of this.children) child.mount();
		const callbacks = this.afterMount;
		this.afterMount = void 0;
		if (callbacks) for (const callback of callbacks) {
			if (this.disposed) break;
			callback();
		}
	}
	setErrorHandler(handler) {
		this.errorHandler = handler;
	}
	handleError(error) {
		if (this.errorHandler) try {
			this.errorHandler(error);
			return true;
		} catch (nextError) {
			if (this.parent) return this.parent.handleError(nextError);
			throw nextError;
		}
		return this.parent?.handleError(error) ?? false;
	}
	dispose() {
		if (this.disposed) return;
		this.disposed = true;
		trace?.dispose(this);
		this.mounts = void 0;
		this.afterMount = void 0;
		const cleanups = this.cleanups;
		if (!this.children?.size && !Array.isArray(cleanups)) {
			this.children = void 0;
			this.cleanups = void 0;
			this.parent?.children?.delete(this);
			if (cleanups) disposeCleanup(cleanups);
			return;
		}
		runDisposal((attempt) => {
			if (this.children) {
				for (const child of Array.from(this.children)) attempt(() => child.dispose());
				this.children.clear();
				this.children = void 0;
			}
			if (Array.isArray(cleanups)) {
				for (let index = cleanups.length - 1; index >= 0; index--) {
					const cleanup = cleanups[index];
					if (typeof cleanup === "function") attempt(cleanup);
					else if (cleanup) attempt(() => cleanup.dispose());
				}
				cleanups.length = 0;
			} else if (typeof cleanups === "function") attempt(cleanups);
			else if (cleanups) attempt(() => cleanups.dispose());
			this.cleanups = void 0;
			this.parent?.children?.delete(this);
		});
	}
};
var currentOwner;
var childrenBindings = /* @__PURE__ */ new WeakMap();
var lifecycleOwner;
function withLifecycle(owner, run) {
	const previous = lifecycleOwner;
	lifecycleOwner = owner;
	try {
		return run();
	} finally {
		lifecycleOwner = previous;
	}
}
function withOwner(owner, run) {
	const previous = currentOwner;
	currentOwner = owner;
	try {
		return withLifecycle(owner, run);
	} finally {
		currentOwner = previous;
	}
}
function withLocalStore(create, release) {
	return currentOwner?.hasComponentIdentity() ? currentOwner.acquireLocalStore(() => create(true), release) : create(false);
}
function captureOwnerId() {
	if (!currentOwner) throw nexusDOMError("ID_OUTSIDE_COMPONENT", "Component ids can only be created while a component is mounting.");
	const owner = currentOwner;
	let value;
	return () => value ?? (value = owner.id());
}
function inferredRowKey(item) {
	if (item === null || typeof item !== "object") return;
	const id = item.id;
	if (typeof id === "string" || typeof id === "number" || typeof id === "symbol") return id;
}
function resolveRowKeys(items, anonymousKey) {
	const keys = items.map(inferredRowKey);
	const seen = /* @__PURE__ */ new Set();
	const duplicates = /* @__PURE__ */ new Set();
	for (const value of keys) {
		if (value === void 0) continue;
		if (seen.has(value)) duplicates.add(value);
		seen.add(value);
	}
	return keys.map((value, index) => value === void 0 || duplicates.has(value) ? anonymousKey(items[index]) : value);
}
var contextFor = (operation) => ({
	source: `list.${operation.type}`,
	meta: { nexusDOM: { list: operation } }
});
var nextOperationId = 1;
var operationPayloads = /* @__PURE__ */ new WeakMap();
var arrayRevisions = /* @__PURE__ */ new WeakMap();
var operationRanges = /* @__PURE__ */ new WeakMap();
var nextArrayRevision = 1;
var noPayload = Symbol("nexus-dom.no-list-payload");
function arrayRevision(items) {
	let revision = arrayRevisions.get(items);
	if (revision === void 0) arrayRevisions.set(items, revision = nextArrayRevision++);
	return revision;
}
function createOperation(operation, payload = noPayload) {
	const created = {
		...operation,
		id: nextOperationId++
	};
	if (payload !== noPayload) operationPayloads.set(created, payload);
	return created;
}
function assertIndex(index, length, allowEnd = false) {
	const maximum = allowEnd ? length : length - 1;
	if (!Number.isInteger(index) || index < 0 || index > maximum) throw nexusDOMError("INVALID_LIST_INDEX", maximum < 0 ? `List index ${index} is invalid. The list is empty.` : `List index ${index} is outside 0..${maximum}.`);
}
function createListHelpers(get, set) {
	const controllers = /* @__PURE__ */ new Map();
	return { list(key) {
		const cached = controllers.get(key);
		if (cached) return cached;
		let transaction;
		const read = () => {
			const items = transaction?.items ?? get(key);
			if (!Array.isArray(items)) throw nexusDOMError("INVALID_LIST_FIELD", `The state field "${String(key)}" must be an array to use list().`);
			return items;
		};
		const write = (before, items, operation) => {
			if (transaction) {
				transaction.items = items;
				transaction.operations.push(operation);
				return;
			}
			commit(before, items, operation);
		};
		const commit = (before, after, operation) => {
			operationRanges.set(operation, {
				before: arrayRevision(before),
				after: arrayRevision(after)
			});
			set({ [key]: after }, contextFor(operation));
		};
		const controller = {
			append(...items) {
				if (items.length === 0) return;
				const current = read();
				write(current, [...current, ...items], createOperation({
					key,
					type: "insert",
					index: current.length,
					count: items.length
				}, [...items]));
			},
			insert(index, ...items) {
				if (items.length === 0) return;
				const current = read();
				assertIndex(index, current.length, true);
				write(current, [
					...current.slice(0, index),
					...items,
					...current.slice(index)
				], createOperation({
					key,
					type: "insert",
					index,
					count: items.length
				}, [...items]));
			},
			remove(index, count = 1) {
				const current = read();
				assertIndex(index, current.length);
				if (!Number.isInteger(count) || count < 1 || index + count > current.length) throw nexusDOMError("INVALID_LIST_REMOVE_COUNT", `Cannot remove ${count} item(s) from index ${index} in a list of ${current.length}.`);
				write(current, [...current.slice(0, index), ...current.slice(index + count)], createOperation({
					key,
					type: "remove",
					index,
					count
				}));
			},
			move(from, to) {
				const before = read();
				assertIndex(from, before.length);
				assertIndex(to, before.length);
				if (from === to) return;
				const current = [...before];
				const [item] = current.splice(from, 1);
				current.splice(to, 0, item);
				write(before, current, createOperation({
					key,
					type: "move",
					from,
					to
				}));
			},
			replace(index, item) {
				const before = read();
				assertIndex(index, before.length);
				const current = [...before];
				current[index] = item;
				write(before, current, createOperation({
					key,
					type: "replace",
					index
				}, item));
			},
			reverse() {
				const current = read();
				if (current.length < 2) return;
				write(current, [...current].reverse(), createOperation({
					key,
					type: "reorder"
				}));
			},
			batch(run) {
				if (transaction) {
					run(controller, read);
					return;
				}
				const before = read();
				const completed = {
					items: [...before],
					operations: []
				};
				transaction = completed;
				try {
					run(controller, read);
				} finally {
					transaction = void 0;
				}
				if (completed.operations.length === 0) return;
				if (read() !== before) throw nexusDOMError("LIST_BATCH_CONFLICT", `The "${String(key)}" array changed during list.batch(). Update it using the batch commands, or call set() outside the batch.`);
				const operation = createOperation({
					key,
					type: "batch",
					operations: completed.operations
				});
				commit(before, completed.items, operation);
			}
		};
		controllers.set(key, controller);
		return controller;
	} };
}
function readListOperation(context, stateKey, before, after) {
	if (stateKey === void 0 || !context || typeof context !== "object") return;
	const meta = context.meta;
	if (!meta || typeof meta !== "object") return;
	const nexusDOM = meta.nexusDOM;
	if (!nexusDOM || typeof nexusDOM !== "object") return;
	const operation = nexusDOM.list;
	if (!operation || typeof operation !== "object") return;
	const candidate = operation;
	const range = operationRanges.get(candidate);
	return range && candidate.key === stateKey && range.before === arrayRevisions.get(before) && range.after === arrayRevisions.get(after) ? candidate : void 0;
}
function readListOperationPayload(operation) {
	return operationPayloads.get(operation);
}
function hasListOperationPayload(operation) {
	return operationPayloads.has(operation);
}
var TEXT_START = "nxs:t";
var TEXT_END = "nxs:/";
var STATE_PREFIX = "nxs:s";
var isSnapshot = (value) => {
	if (!value || typeof value !== "object") return false;
	const snapshot = value;
	if (Array.isArray(snapshot.keys) && snapshot.keys.every((key) => typeof key === "string") && !!snapshot.state && typeof snapshot.state === "object" && !Array.isArray(snapshot.state)) {
		const keys = [...snapshot.keys].sort();
		const stateKeys = Object.keys(snapshot.state).sort();
		return keys.length === stateKeys.length && keys.every((key, index) => key === stateKeys[index]);
	}
	return false;
};
var parsePayload = (value) => {
	let payload;
	try {
		payload = JSON.parse(value);
	} catch {
		throw nexusDOMError("HYDRATION_STATE_INVALID", "Hydration state is not valid JSON.");
	}
	if (!payload || typeof payload !== "object" || payload.v !== 1 || "idPrefix" in payload && typeof payload.idPrefix !== "string" || !Array.isArray(payload.stores) || !payload.stores.every(isSnapshot)) throw nexusDOMError("HYDRATION_STATE_INVALID", "Hydration state does not match the supported versioned payload.");
	return payload;
};
var takeHydrationState = (target, expectedIdPrefix) => {
	const markers = Array.from(target.childNodes).filter((node) => node.nodeType === 8 && (node.nodeValue ?? "").startsWith(STATE_PREFIX));
	if (markers.length === 0) return void 0;
	if (markers.length !== 1) throw nexusDOMError("HYDRATION_STATE_INVALID", "Hydration root must contain at most one nxs:s payload.");
	const marker = markers[0];
	const payload = parsePayload((marker.nodeValue ?? "").slice(5));
	if (expectedIdPrefix !== void 0 && payload.idPrefix !== void 0 && expectedIdPrefix !== payload.idPrefix) throw nexusDOMError("HYDRATION_STATE_INVALID", "The client idPrefix does not match the server's. Omit it to use the server prefix.");
	marker.parentNode?.removeChild(marker);
	return payload;
};
var STORE_OPTIONS = Symbol("nexus-dom.store-options");
var STORE_RELEASE = Symbol("nexus-dom.store-release");
var STORE_LOCAL = Symbol("nexus-dom.store-local");
function store(options, dependencies = []) {
	return withLocalStore((local) => ({
		[STORE_OPTIONS]: options,
		dependencies,
		[STORE_LOCAL]: local
	}), (definition) => definition[STORE_RELEASE]?.());
}
function forwardChildren(view, children, identity) {
	if (!children || typeof children !== "object") return view;
	function visit(value, forwarded) {
		if (!value || typeof value !== "object") return value;
		forwarded || (forwarded = value === children);
		if (Array.isArray(value)) {
			if (forwarded) {
				const keyed = keyedChildren(value, identity, visit);
				if (keyed !== value) return keyed;
			}
			let copy;
			for (let i = 0; i < value.length; i++) {
				const next = visit(value[i], forwarded);
				if (next !== value[i]) (copy ?? (copy = value.slice()))[i] = next;
			}
			return copy ?? value;
		}
		if (!("kind" in value) || value.kind !== "element" && value.kind !== "fragment") return value;
		const nested = value.props.children;
		const next = visit(nested, forwarded);
		return next === nested ? value : {
			...value,
			props: {
				...value.props,
				children: next
			}
		};
	}
	return visit(view, false);
}
function component(render, dependencies = []) {
	const flat = Array.isArray(dependencies);
	const registry = flat ? void 0 : extendRegistry(/* @__PURE__ */ new Map(), dependencies);
	return (input) => ({
		kind: "store-view",
		dependencies: flat ? dependencies : [],
		...registry ? { registry } : {},
		input,
		render,
		getId: captureOwnerId()
	});
}
function extendRegistry(registry, stores) {
	if (Array.isArray(stores)) throw nexusDOMError("STORE_DEPENDENCY_CONFLICT", "Use an object with named store dependencies.");
	for (const [name, store] of Object.entries(stores)) {
		if (name === "") throw nexusDOMError("STORE_DEPENDENCY_CONFLICT", `Store namespace "${name}" is reserved.`);
		if (registry.has(name)) throw nexusDOMError("STORE_DEPENDENCY_CONFLICT", `Store namespace "${name}" is already defined.`);
		registry.set(name, [store]);
	}
	return registry;
}
var createRefs = (values) => Object.fromEntries(Object.entries(values).map(([key, current]) => [key, { current }]));
var createWritableBinding = (source, ownerForKey) => {
	const cache = /* @__PURE__ */ new Map();
	return new Proxy(Object.create(null), { get(_target, property) {
		if (typeof property !== "string") return void 0;
		let value = cache.get(property);
		if (value) return value;
		const owner = ownerForKey(property);
		if (!owner) return bind(source)[property];
		value = Object.assign(createStoreField(owner.nexus, property), { set(next, context = "$.set") {
			if (typeof next === "function") owner.nexus.set((state) => ({ [property]: next(state[property]) }), context);
			else owner.nexus.set({ [property]: next }, context);
		} });
		cache.set(property, value);
		return value;
	} });
};
function createStoreViewRegistry(registryOptions = {}) {
	const stores = /* @__PURE__ */ new Map();
	const scopes = /* @__PURE__ */ new WeakMap();
	const resolving = /* @__PURE__ */ new Set();
	const cleanups = [];
	let restoreSnapshots;
	let restoreIndex = 0;
	let disposed = false;
	const sortedKeys = (value) => Object.keys(value).sort();
	const sameKeys = (left, right) => left.length === right.length && left.every((key, index) => key === right[index]);
	const resolveStore = (definition) => {
		const existing = stores.get(definition);
		if (existing) return existing;
		if (resolving.has(definition)) throw nexusDOMError("STORE_DEPENDENCY_CYCLE", "Store dependencies contain a cycle. Move shared state into a third store or remove one dependency.");
		resolving.add(definition);
		const options = definition[STORE_OPTIONS];
		let consumedSnapshot = false;
		try {
			const dependencyScope = definition.dependencies.length || options.acts || options.setup || options.mount ? resolveScope(definition.dependencies) : void 0;
			const dependencies = dependencyScope && {
				get: ((key) => {
					return key === void 0 ? dependencyScope.source.get() : dependencyScope.readField(key);
				}),
				$: dependencyScope.$,
				select: dependencyScope.select,
				acts: dependencyScope.acts,
				refs: dependencyScope.refs
			};
			const refs = options.refs ? createRefs(options.refs) : {};
			const snapshot = restoreSnapshots?.[restoreIndex];
			let initialState = options.state;
			if (restoreSnapshots) {
				const expectedKeys = sortedKeys(options.state);
				if (!snapshot || !snapshot.state || typeof snapshot.state !== "object" || Array.isArray(snapshot.state) || !sameKeys(expectedKeys, [...snapshot.keys].sort()) || !sameKeys(expectedKeys, sortedKeys(snapshot.state))) throw nexusDOMError("HYDRATION_STATE_INVALID", `Hydration snapshot ${restoreIndex} does not match store keys ${JSON.stringify(expectedKeys)}.`);
				initialState = snapshot.state;
				restoreIndex++;
				consumedSnapshot = true;
			}
			const factories = typeof options.acts === "function" ? [options.acts] : options.acts;
			const actionNames = factories && factories.length > 1 ? /* @__PURE__ */ new Map() : void 0;
			let listHelpers;
			let nexus;
			nexus = factories && dependencies ? g({
				state: initialState,
				acts: factories.map((factory, index) => function(get, set) {
					listHelpers ?? (listHelpers = createListHelpers(get, set));
					const actions = factory.call(this, {
						get,
						set,
						reset: (...keys) => nexus.reset(...keys),
						refs,
						list: listHelpers.list,
						dependencies
					});
					if (actionNames && actions) for (const name of Object.keys(actions)) {
						const previous = actionNames.get(name);
						if (previous !== void 0) throw nexusDOMError("DUPLICATE_ACTION", `Action "${name}" appears in slices ${previous + 1} and ${index + 1}. Give each action in store({ acts }) a unique name.`);
						actionNames.set(name, index);
					}
					return actions;
				})
			}) : g({ state: initialState });
			const resolved = {
				nexus,
				refs
			};
			stores.set(definition, resolved);
			let disposeSetup;
			if (definition[STORE_LOCAL]) definition[STORE_RELEASE] = () => {
				delete definition[STORE_RELEASE];
				if (!stores.delete(definition)) return;
				disposeSetup?.();
			};
			if (dependencies && registryOptions.runSetup !== false && (options.setup || options.mount)) {
				const ownCleanups = /* @__PURE__ */ new Set();
				const onCleanup = (cleanup) => {
					ownCleanups.add(cleanup);
					return () => ownCleanups.delete(cleanup);
				};
				disposeSetup = () => {
					runDisposal((attempt) => {
						for (const cleanup of Array.from(ownCleanups).reverse()) attempt(cleanup);
						ownCleanups.clear();
					});
				};
				const context = () => ({
					nexus,
					$: createWritableBinding(nexus, () => resolved),
					select: (project, isEqual) => createTrackedSelector(nexus, project, isEqual),
					acts: nexus.acts,
					refs,
					dependencies,
					onCleanup
				});
				try {
					const setupCleanup = options.setup?.(context());
					if (setupCleanup) ownCleanups.add(setupCleanup);
					if (!definition[STORE_LOCAL]) cleanups.push(disposeSetup);
				} catch (error) {
					stores.delete(definition);
					delete definition[STORE_RELEASE];
					throwAfterDisposal(error, disposeSetup);
				}
				let mount = options.mount;
				if (mount || dependencyScope?.mount) resolved.mount = () => {
					if (disposed) return;
					dependencyScope?.mount?.();
					if (disposed) return;
					const connect = mount;
					mount = void 0;
					if (!connect) return;
					const mountCleanups = /* @__PURE__ */ new Set();
					const disposeMount = () => {
						runDisposal((attempt) => {
							for (const stop of Array.from(mountCleanups).reverse()) attempt(stop);
							mountCleanups.clear();
						});
					};
					try {
						const cleanup = connect({
							...context(),
							onCleanup(cleanup) {
								mountCleanups.add(cleanup);
								return () => mountCleanups.delete(cleanup);
							}
						});
						if (cleanup) mountCleanups.add(cleanup);
					} catch (error) {
						throwAfterDisposal(error, disposeMount);
					}
					if (disposed) disposeMount();
					else ownCleanups.add(disposeMount);
				};
			} else if (dependencyScope?.mount) resolved.mount = dependencyScope.mount;
			return resolved;
		} catch (error) {
			if (consumedSnapshot) restoreIndex--;
			throw error;
		} finally {
			resolving.delete(definition);
		}
	};
	const mergeDomain = (target, values, domain) => {
		for (const key of Object.keys(values)) {
			if (Object.prototype.hasOwnProperty.call(target, key)) throw nexusDOMError("STORE_DEPENDENCY_CONFLICT", `Store dependencies define the same ${domain} key "${key}".`);
			target[key] = values[key];
		}
	};
	const resolveScope = (dependencies) => {
		const existing = scopes.get(dependencies);
		if (existing) return existing;
		const resolved = dependencies.map((dependency) => resolveStore(dependency));
		const acts = {};
		const refs = {};
		const stateOwners = /* @__PURE__ */ new Map();
		for (const item of resolved) {
			const state = item.nexus.get();
			for (const key of Object.keys(state)) {
				if (stateOwners.has(key)) throw nexusDOMError("STORE_DEPENDENCY_CONFLICT", `Store dependencies define the same state key "${key}".`);
				stateOwners.set(key, item);
			}
			mergeDomain(acts, item.nexus.acts, "acts");
			mergeDomain(refs, item.refs, "refs");
		}
		const source = {
			get() {
				if (resolved.length === 1) {
					const values = resolved[0].nexus.get();
					if (!Object.getOwnPropertySymbols(values).length) return { ...values };
					const snapshot = {};
					mergeDomain(snapshot, values, "state");
					return snapshot;
				}
				const state = {};
				for (const item of resolved) mergeDomain(state, item.nexus.get(), "state");
				return state;
			},
			subscribe(listener, dependenciesToWatch) {
				if (!dependenciesToWatch.length) return noSubscription;
				const unsubscribes = resolved.flatMap((item) => {
					const keys = dependenciesToWatch[0] === "*" ? ["*"] : dependenciesToWatch.filter((key) => stateOwners.get(String(key)) === item);
					if (keys.length === 0) return [];
					return [item.nexus.subscribe((_state, context) => listener(source.get(), context), keys)];
				});
				return () => unsubscribes.forEach((unsubscribe) => unsubscribe());
			}
		};
		trace?.scope(source, resolved);
		const mounts = resolved.flatMap((item) => item.mount ? [item.mount] : []);
		const scope = {
			source,
			readField(property) {
				if (typeof property !== "string") return void 0;
				const owner = stateOwners.get(property);
				if (owner) return owner.nexus.get(property);
				const snapshot = source.get();
				return Object.prototype.hasOwnProperty.call(snapshot, property) ? snapshot[property] : void 0;
			},
			$: createWritableBinding(source, (key) => stateOwners.get(key)),
			select: (project, isEqual) => createTrackedSelector(source, project, isEqual),
			acts,
			refs
		};
		if (mounts.length) scope.mount = () => mounts.forEach((mount) => mount());
		scopes.set(dependencies, scope);
		return scope;
	};
	const resolveWorkspace = (vnode, registry) => {
		const scopes = /* @__PURE__ */ new Map();
		let mounted = false;
		const read = (name) => {
			let scope = scopes.get(name);
			if (scope) return scope;
			if (disposed) throw nexusDOMError("APP_DISPOSED", "Cannot resolve a store after app disposal.");
			scope = resolveScope(registry.get(name));
			trace?.namespace(source, scope.source);
			scopes.set(name, scope);
			if (mounted) scope.mount?.();
			return scope;
		};
		const namespace = (get, target = Object.create(null)) => new Proxy(target, {
			get(_target, name) {
				if (typeof name === "string" && registry.has(name)) return get(name);
				return Reflect.get(_target, name);
			},
			has: (_target, name) => typeof name === "string" && registry.has(name) || Reflect.has(_target, name),
			ownKeys: (_target) => [...registry.keys(), ...Reflect.ownKeys(_target)],
			getOwnPropertyDescriptor(_target, name) {
				if (typeof name === "string" && registry.has(name)) return {
					enumerable: true,
					configurable: true,
					get: () => get(name)
				};
				return Reflect.getOwnPropertyDescriptor(_target, name);
			}
		});
		const snapshot = (readState = (name) => read(name).source.get(), isRendering) => {
			let values;
			return namespace((name) => {
				if (isRendering && !isRendering()) return read(name).source.get();
				let value = values?.get(name);
				if (!value) {
					value = readState(name);
					(values ?? (values = /* @__PURE__ */ new Map())).set(name, value);
				}
				return value;
			});
		};
		const track = (select) => {
			let used = /* @__PURE__ */ new Set();
			try {
				return {
					value: select(snapshot((name) => {
						used?.add(name);
						return read(name).source.get();
					}, () => used !== void 0)),
					dependencies: [...used]
				};
			} finally {
				used = void 0;
			}
		};
		const source = {
			get: () => snapshot(),
			subscribe(listener, names) {
				if (!names.length) return noSubscription;
				const stop = names.map((name) => read(name).source.subscribe((_state, context) => listener(snapshot(), context), ["*"]));
				return () => stop.forEach((unsubscribe) => unsubscribe());
			}
		};
		const trackFields = (select) => {
			const stores = /* @__PURE__ */ new Map();
			const value = select(snapshot((name) => {
				const keys = /* @__PURE__ */ new Set();
				stores.set(name, keys);
				const record = (key) => {
					if (typeof key === "string") keys.add(key);
					else stores.set(name, null);
				};
				return new Proxy(read(name).source.get(), {
					get(target, key, receiver) {
						record(key);
						return Reflect.get(target, key, receiver);
					},
					has(target, key) {
						record(key);
						return Reflect.has(target, key);
					},
					getOwnPropertyDescriptor(target, key) {
						record(key);
						return Reflect.getOwnPropertyDescriptor(target, key);
					},
					ownKeys(target) {
						stores.set(name, null);
						return Reflect.ownKeys(target);
					}
				});
			}));
			const dependencies = [];
			for (const [name, keys] of stores) if (!keys?.size) dependencies.push(JSON.stringify([name, null]));
			else for (const key of keys) dependencies.push(JSON.stringify([name, key]));
			return {
				value,
				dependencies
			};
		};
		const fieldSource = {
			get: source.get,
			subscribe(listener, dependencies) {
				const byStore = /* @__PURE__ */ new Map();
				for (const dependency of dependencies) {
					const [name, key] = JSON.parse(dependency);
					let keys = byStore.get(name);
					if (!keys) byStore.set(name, keys = []);
					keys.push(key ?? "*");
				}
				const stop = Array.from(byStore, ([name, keys]) => read(name).source.subscribe((_state, context) => listener(snapshot(), context), keys));
				return () => stop.forEach((unsubscribe) => unsubscribe());
			}
		};
		const $ = namespace((name) => read(name).$);
		const select = (project, isEqual) => createTrackedSelector(fieldSource, project, isEqual, () => trackFields(project));
		const acts = namespace((name) => read(name).acts);
		const refs = namespace((name) => read(name).refs);
		const project = (state) => forwardChildren(vnode.render({
			get id() {
				return vnode.getId();
			},
			state,
			$,
			select,
			acts,
			refs
		}, vnode.input), vnode.input.children, vnode);
		return {
			kind: "tracked-view",
			source,
			project,
			track: () => track(project),
			mountStores() {
				mounted = true;
				for (const scope of scopes.values()) scope.mount?.();
			}
		};
	};
	return {
		restore(snapshots) {
			if (stores.size > 0) throw nexusDOMError("HYDRATION_STATE_LATE", "Hydration state must be restored before the first lazy store is resolved.");
			restoreSnapshots = snapshots;
			restoreIndex = 0;
		},
		completeRestore() {
			if (restoreSnapshots && restoreIndex !== restoreSnapshots.length) throw nexusDOMError("HYDRATION_STATE_INVALID", `Hydration provided ${restoreSnapshots.length} store snapshots, but the view resolved ${restoreIndex}.`);
			restoreSnapshots = void 0;
		},
		snapshots() {
			return Array.from(stores.values(), ({ nexus }) => {
				const state = nexus.get();
				return {
					keys: sortedKeys(state),
					state
				};
			});
		},
		resolve(vnode) {
			if (vnode.registry) return resolveWorkspace(vnode, vnode.registry);
			const scope = resolveScope(vnode.dependencies);
			const project = (state) => forwardChildren(vnode.render({
				get id() {
					return vnode.getId();
				},
				state,
				$: scope.$,
				select: scope.select,
				acts: scope.acts,
				refs: scope.refs
			}, vnode.input), vnode.input.children, vnode);
			return {
				kind: "tracked-view",
				source: scope.source,
				...scope.mount ? { mountStores: scope.mount } : {},
				project,
				track: () => trackSelector(scope.source.get(), project, scope.readField)
			};
		},
		dispose() {
			if (disposed) return;
			disposed = true;
			runDisposal((attempt) => {
				for (let index = cleanups.length - 1; index >= 0; index--) attempt(cleanups[index]);
				cleanups.length = 0;
				stores.clear();
			});
		}
	};
}
// ../../npm/nexus-dom/dist/development/index.js
function bindComponentEvents({ type, props }) {
	if (!Array.isArray(type.eventProps)) return;
	let events;
	let descriptors;
	for (const key of type.eventProps) {
		const descriptor = Object.getOwnPropertyDescriptor(props, key);
		if (key === "ref" || events?.has(key) || typeof descriptor?.value !== "function") continue;
		events ?? (events = /* @__PURE__ */ new Map());
		descriptors ?? (descriptors = Object.getOwnPropertyDescriptors(props));
		const slot = { current: descriptor.value };
		events.set(key, slot);
		descriptors[key].value = function(...args) {
			return slot.current.apply(this, args);
		};
	}
	if (!descriptors) return;
	return {
		events,
		props: Object.create(Object.getPrototypeOf(props), descriptors)
	};
}
function sameComponentProps(previous, next, events, handlesChildren = false) {
	const maxDepth = 16;
	let remaining = 512;
	let jsxRemaining = 16384;
	const equal = (a, b, depth, jsx = false) => {
		if (Object.is(a, b)) return true;
		if (!depth || !a || !b || typeof a !== "object" || typeof b !== "object") {
			trace?.reject(!depth ? "depth" : typeof a === "function" || typeof b === "function" ? "callback" : "value");
			return false;
		}
		const proto = Object.getPrototypeOf(a);
		if (proto !== Object.getPrototypeOf(b) || proto !== Object.prototype && proto !== Array.prototype) return false;
		if (!jsx && Array.isArray(a)) {
			const first = Object.getOwnPropertyDescriptor(a, "0")?.value;
			const kind = first && typeof first === "object" && Object.getOwnPropertyDescriptor(first, "kind")?.value;
			jsx = kind === "element" || kind === "component" || kind === "fragment";
		}
		if (Array.isArray(a) && (!Array.isArray(b) || a.length !== b.length || a.length > (jsx ? Math.min(1024, jsxRemaining) : remaining))) {
			trace?.reject(Array.isArray(b) && a.length === b.length ? "budget" : "structure");
			return false;
		}
		const keys = Reflect.ownKeys(a);
		if (jsx) jsxRemaining -= keys.length;
		else remaining -= keys.length;
		if (remaining < 0 || jsxRemaining < 0) {
			trace?.reject("budget");
			return false;
		}
		const nextKeys = Reflect.ownKeys(b);
		if (keys.length !== nextKeys.length) return false;
		const fromEdges = jsx && Array.isArray(a);
		for (let i = 0; i < keys.length; i++) {
			const index = !fromEdges ? i : i % 2 === 0 ? i / 2 : keys.length - (i + 1) / 2;
			const key = keys[index];
			if (typeof key !== "string" || key === "current" || key !== nextKeys[index]) return false;
			const left = Object.getOwnPropertyDescriptor(a, key);
			const right = Object.getOwnPropertyDescriptor(b, key);
			if (!left || !right || left.enumerable !== right.enumerable || !("value" in left) || !("value" in right)) return false;
			if (handlesChildren && depth === maxDepth && key === "children") continue;
			if (depth === maxDepth && events?.has(key) && typeof left.value === "function" && typeof right.value === "function") continue;
			if (key === "ref" ? !Object.is(left.value, right.value) : !equal(left.value, right.value, depth - 1, jsx || key === "children")) {
				trace?.reject(key === "ref" ? "ref" : "structure");
				return false;
			}
		}
		return true;
	};
	return equal(previous, next, maxDepth);
}
var childOf = (item) => item.child;
function firstNode(nodes) {
	return Array.isArray(nodes) ? nodes[0] : nodes;
}
function lastNode(nodes) {
	return Array.isArray(nodes) ? nodes.at(-1) : nodes;
}
function removeNodes(nodes) {
	if (!Array.isArray(nodes)) {
		nodes.parentNode?.removeChild(nodes);
		return;
	}
	for (const node of nodes) node.parentNode?.removeChild(node);
}
function removeBlock(block) {
	try {
		block.owner.dispose();
	} finally {
		removeNodes(block.nodes);
	}
}
function moveBlockBefore(block, reference) {
	if (lastNode(block.nodes).nextSibling === reference) return;
	const parent = reference.parentNode;
	if (!parent) return;
	const nodes = Array.isArray(block.nodes) ? block.nodes : [block.nodes];
	for (const node of nodes) if (parent.moveBefore) parent.moveBefore(node, reference);
	else parent.insertBefore(node, reference);
}
function findIncreasingPositions(values) {
	const tails = [];
	const previous = new Array(values.length).fill(-1);
	for (let index = 0; index < values.length; index++) {
		const value = values[index];
		if (value === void 0 || value < 0) continue;
		let low = 0;
		let high = tails.length;
		while (low < high) {
			const middle = low + high >> 1;
			const tailIndex = tails[middle];
			if ((tailIndex === void 0 ? -1 : values[tailIndex] ?? -1) < value) low = middle + 1;
			else high = middle;
		}
		if (low > 0) previous[index] = tails[low - 1] ?? -1;
		tails[low] = index;
	}
	const positions = /* @__PURE__ */ new Set();
	let cursor = tails.at(-1) ?? -1;
	while (cursor >= 0) {
		positions.add(cursor);
		cursor = previous[cursor] ?? -1;
	}
	return positions;
}
function longestIncreasingPositions(values, requiredIndex) {
	const requiredValue = requiredIndex === void 0 ? void 0 : values[requiredIndex];
	if (requiredIndex === void 0 || requiredValue === void 0 || requiredValue < 0) return findIncreasingPositions(values);
	const before = values.map((value, index) => index < requiredIndex && value < requiredValue ? value : -1);
	const after = values.map((value, index) => index > requiredIndex && value > requiredValue ? value : -1);
	return /* @__PURE__ */ new Set([
		...findIncreasingPositions(before),
		requiredIndex,
		...findIncreasingPositions(after)
	]);
}
function blockContains(block, node) {
	if (!node) return false;
	return (Array.isArray(block.nodes) ? block.nodes : [block.nodes]).some((root) => root === node || root.nodeType === Node.ELEMENT_NODE && root.contains(node));
}
function renderNodes(document, view, owner, renderInto) {
	const fragment = document.createDocumentFragment();
	renderInto(view, fragment, owner);
	if (fragment.childNodes.length === 0) fragment.appendChild(document.createTextNode(""));
	return {
		fragment,
		nodes: fragment.childNodes.length === 1 ? fragment.firstChild : Array.from(fragment.childNodes)
	};
}
function mountKeyedRegion({ target, owner, vnode, scheduler, renderInto, reconcileView, register, preparePatch, hydration }) {
	const document = target.ownerDocument ?? target;
	const start = register ? document.createTextNode("") : void 0;
	const end = document.createTextNode("");
	if (start) target.insertBefore(start, hydration ? hydration.node : null);
	if (!hydration) target.appendChild(end);
	const token = {};
	let blocks;
	let currentBlocks = [];
	let active = true;
	let source = vnode.source;
	const forwarded = forwardedLists.has(source);
	let nextSource = source;
	let nextItems = source.get();
	let renderedItems = nextItems;
	let operationStart = nextItems;
	let nextOperation;
	let pending = false;
	let queued = false;
	let project = vnode.project;
	let nextProject = project;
	let updateContext;
	let sourceError;
	let initialFragment = hydration ? void 0 : document.createDocumentFragment();
	let hydrationCursor = hydration?.node;
	let initialHydration = hydration !== void 0;
	const regionId = owner.reserveIdSegment("l");
	let nextSlot = 0;
	const allocateKey = () => ({ slot: nextSlot++ });
	const renderInitialNodes = (view, blockOwner) => {
		const fragment = initialFragment;
		const previousLast = fragment.lastChild;
		renderInto(view, fragment, blockOwner);
		if (fragment.lastChild === previousLast) fragment.appendChild(document.createTextNode(""));
		const first = previousLast ? previousLast.nextSibling : fragment.firstChild;
		if (!first.nextSibling) return first;
		const nodes = [];
		let node = first;
		while (node) {
			nodes.push(node);
			node = node.nextSibling;
		}
		return nodes;
	};
	const createBlock = (key, item) => {
		const blockOwner = new Owner(owner, false, owner.keyedIdSegment(regionId, key));
		const mutable = forwarded ? void 0 : createMutableLiveItem(item, blockOwner);
		const block = {
			key,
			owner: blockOwner,
			nodes: end,
			controller: mutable?.controller
		};
		if (register && mutable) {
			block.live = mutable.live;
			block.row = mutable.row;
		}
		try {
			const view = mutable ? project(mutable.live, mutable.row) : childOf(item);
			if (register) {
				preparePatch(blockOwner);
				block.view = view;
			}
			if (initialHydration) {
				const previous = hydrationCursor ? hydrationCursor.previousSibling : target.lastChild;
				hydrationCursor = hydration.hydrateInto(view, target, block.owner, hydrationCursor ?? null);
				const nodes = [];
				let current = previous ? previous.nextSibling : target.firstChild;
				while (current && current !== hydrationCursor) {
					nodes.push(current);
					current = current.nextSibling;
				}
				if (nodes.length === 0) {
					const empty = document.createTextNode("");
					target.insertBefore(empty, hydrationCursor ?? null);
					nodes.push(empty);
				}
				block.nodes = nodes.length === 1 ? nodes[0] : nodes;
			} else if (initialFragment) block.nodes = renderInitialNodes(view, block.owner);
			else {
				const rendered = renderNodes(document, view, block.owner, renderInto);
				block.nodes = rendered.nodes;
				end.parentNode?.insertBefore(rendered.fragment, end);
				if (owner.isMounted()) block.owner.mount();
			}
		} catch (error) {
			throwAfterDisposal(error, () => {
				if (!initialHydration && block.nodes !== end) removeBlock(block);
				else block.owner.dispose();
			});
		}
		return block;
	};
	owner.addMount(() => {
		for (const block of currentBlocks) block.owner.mount();
	});
	const reorderBlocks = (nextBlocks, oldPositions) => {
		let last = -1;
		if (nextBlocks.every((block) => {
			const position = oldPositions.get(block.key);
			if (position === void 0 || position <= last) return false;
			last = position;
			return true;
		})) {
			currentBlocks = nextBlocks;
			return;
		}
		const positions = nextBlocks.map((block) => oldPositions.get(block.key) ?? -1);
		const parent = end.parentNode;
		const activeElement = document.activeElement;
		const activeIndex = parent?.moveBefore ? -1 : nextBlocks.findIndex((block) => blockContains(block, activeElement));
		const stablePositions = longestIncreasingPositions(positions, activeIndex < 0 ? void 0 : activeIndex);
		for (let index = nextBlocks.length - 1; index >= 0; index--) {
			const block = nextBlocks[index];
			const after = nextBlocks[index + 1];
			if (positions[index] === -1 || !stablePositions.has(index)) moveBlockBefore(block, after ? firstNode(after.nodes) : end);
		}
		currentBlocks = nextBlocks;
	};
	function finishMount(mounted) {
		currentBlocks = mounted;
		if (initialFragment) {
			end.parentNode?.insertBefore(initialFragment, end);
			initialFragment = void 0;
		} else {
			target.insertBefore(end, hydrationCursor ?? null);
			initialHydration = false;
		}
	}
	const reconcile = (items, attempt, context) => {
		if (forwarded && (initialFragment || initialHydration)) {
			for (const item of items) currentBlocks.push(createBlock(inferredRowKey(item), item));
			finishMount(currentBlocks);
			return;
		}
		if (!initialFragment && !initialHydration && items.length === currentBlocks.length && currentBlocks.every((block, index) => inferredRowKey(items[index]) === block.key)) {
			if (forwarded) return;
			currentBlocks.forEach((block, index) => {
				if (!Object.is(block.controller.get(), items[index])) block.controller.set(items[index], context);
			});
			return;
		}
		const indexByKey = blocks ?? (blocks = new Map(currentBlocks.map((block) => [block.key, block])));
		const nextBlocks = [];
		let previousAnonymous;
		let nextValues;
		for (const block of currentBlocks) {
			if (typeof block.key !== "object") continue;
			const item = block.controller.get();
			previousAnonymous ?? (previousAnonymous = /* @__PURE__ */ new Map());
			previousAnonymous.set(item, previousAnonymous.has(item) ? null : block);
		}
		if (previousAnonymous) {
			nextValues = /* @__PURE__ */ new Map();
			for (const item of items) nextValues.set(item, (nextValues.get(item) ?? 0) + 1);
		}
		const keys = resolveRowKeys(items, (item) => {
			const previous = previousAnonymous?.get(item);
			if (previous && nextValues?.get(item) === 1 && Object.is(previous.controller.get(), item)) return previous.key;
			return allocateKey();
		});
		const nextKeys = new Set(keys);
		const oldPositions = new Map(currentBlocks.map((block, index) => [block.key, index]));
		keys.forEach((key, index) => {
			const item = items[index];
			let block = indexByKey.get(key);
			if (!block) {
				block = createBlock(key, item);
				indexByKey.set(key, block);
			} else if (!forwarded && !Object.is(block.controller.get(), item)) block.controller.set(item, context);
			nextBlocks.push(block);
		});
		for (const [key, block] of indexByKey) {
			if (nextKeys.has(key)) continue;
			indexByKey.delete(key);
			attempt(() => removeBlock(block));
		}
		if (initialFragment || initialHydration) finishMount(nextBlocks);
		else reorderBlocks(nextBlocks, oldPositions);
	};
	const applyOperation = (operation, items, attempt, context, validateFinalState = true) => {
		if (!blocks || forwarded) return false;
		if (operation.type === "batch") {
			for (const nested of operation.operations) if (!applyOperation(nested, items, attempt, context, false)) return false;
			return !validateFinalState || currentBlocks.length === items.length;
		}
		if (operation.type === "insert") {
			if (!Number.isInteger(operation.index) || !Number.isInteger(operation.count) || operation.index < 0 || operation.index > currentBlocks.length || operation.count < 1) return false;
			if (validateFinalState && items.length !== currentBlocks.length + operation.count) return false;
			const payload = readListOperationPayload(operation);
			if (!Array.isArray(payload) || payload.length !== operation.count) return false;
			const keyedItems = payload.map((item) => ({
				item,
				key: inferredRowKey(item) ?? allocateKey()
			}));
			const insertedKeys = /* @__PURE__ */ new Set();
			for (const { key } of keyedItems) {
				if (blocks.has(key) || insertedKeys.has(key)) return false;
				insertedKeys.add(key);
			}
			const inserted = [];
			for (const { item, key } of keyedItems) {
				const block = createBlock(key, item);
				blocks.set(key, block);
				inserted.push(block);
			}
			currentBlocks.splice(operation.index, 0, ...inserted);
			let reference = currentBlocks[operation.index + inserted.length] ? firstNode(currentBlocks[operation.index + inserted.length].nodes) : end;
			for (let index = inserted.length - 1; index >= 0; index--) {
				const block = inserted[index];
				if (!block) continue;
				moveBlockBefore(block, reference);
				reference = firstNode(block.nodes);
			}
			return true;
		}
		if (operation.type === "remove") {
			if (!Number.isInteger(operation.index) || !Number.isInteger(operation.count) || operation.index < 0 || operation.count < 1 || operation.index + operation.count > currentBlocks.length) return false;
			if (validateFinalState && items.length !== currentBlocks.length - operation.count) return false;
			const removed = currentBlocks.splice(operation.index, operation.count);
			if (removed.length !== operation.count) return false;
			for (const block of removed) {
				blocks.delete(block.key);
				attempt(() => removeBlock(block));
			}
			return true;
		}
		if (operation.type === "move") {
			if (!Number.isInteger(operation.from) || !Number.isInteger(operation.to) || operation.from < 0 || operation.from >= currentBlocks.length || operation.to < 0 || operation.to >= currentBlocks.length) return false;
			if (validateFinalState && items.length !== currentBlocks.length) return false;
			const block = currentBlocks[operation.from];
			if (!block) return false;
			if (validateFinalState) {
				const targetItem = items[operation.to];
				if (!(typeof block.key === "object" ? Object.is(targetItem, block.controller.get()) : inferredRowKey(targetItem) === block.key)) return false;
			}
			const parent = end.parentNode;
			const activeElement = document.activeElement;
			if (!parent?.moveBefore && blockContains(block, activeElement)) {
				if (operation.from > operation.to) {
					let reference = currentBlocks[operation.from + 1] ? firstNode(currentBlocks[operation.from + 1].nodes) : end;
					for (let index = operation.from - 1; index >= operation.to; index--) {
						const shifted = currentBlocks[index];
						if (!shifted) continue;
						moveBlockBefore(shifted, reference);
						reference = firstNode(shifted.nodes);
					}
				} else {
					const reference = firstNode(block.nodes);
					for (let index = operation.from + 1; index <= operation.to; index++) {
						const shifted = currentBlocks[index];
						if (shifted) moveBlockBefore(shifted, reference);
					}
				}
				currentBlocks.splice(operation.from, 1);
				currentBlocks.splice(operation.to, 0, block);
				return true;
			}
			currentBlocks.splice(operation.from, 1);
			currentBlocks.splice(operation.to, 0, block);
			moveBlockBefore(block, currentBlocks[operation.to + 1] ? firstNode(currentBlocks[operation.to + 1].nodes) : end);
			return true;
		}
		if (operation.type === "replace") {
			if (!Number.isInteger(operation.index) || operation.index < 0 || operation.index >= currentBlocks.length) return false;
			if (validateFinalState && items.length !== currentBlocks.length) return false;
			const previous = currentBlocks[operation.index];
			const item = readListOperationPayload(operation);
			if (!previous || !hasListOperationPayload(operation)) return false;
			const key = inferredRowKey(item) ?? (typeof previous.key === "object" ? previous.key : allocateKey());
			if (key === previous.key) {
				previous.controller.set(item, context);
				return true;
			}
			if (blocks.has(key)) return false;
			const replacement = createBlock(key, item);
			blocks.delete(previous.key);
			attempt(() => removeBlock(previous));
			blocks.set(key, replacement);
			currentBlocks[operation.index] = replacement;
			moveBlockBefore(replacement, currentBlocks[operation.index + 1] ? firstNode(currentBlocks[operation.index + 1].nodes) : end);
			return true;
		}
		if (operation.type === "reorder") {
			if (validateFinalState && items.length !== currentBlocks.length) return false;
			const oldPositions = new Map(currentBlocks.map((block, index) => [block.key, index]));
			reorderBlocks([...currentBlocks].reverse(), oldPositions);
			return true;
		}
		return false;
	};
	try {
		runDisposal((attempt) => reconcile(nextItems, attempt));
	} catch (error) {
		throwAfterDisposal(error, disposeBlocks);
	}
	if (start) register?.({
		start,
		end,
		update(next) {
			if (nextProject === next.project && nextSource === next.source) return;
			nextProject = next.project;
			nextSource = next.source;
			if (!queued) enqueue();
		}
	});
	function disposeBlocks() {
		runDisposal((attempt) => {
			for (const block of blocks?.values() ?? currentBlocks) attempt(() => removeBlock(block));
			blocks?.clear();
			currentBlocks = [];
			if (start) start.parentNode?.removeChild(start);
			end.parentNode?.removeChild(end);
		});
	}
	function enqueue() {
		queued = true;
		scheduler.enqueue(token, flush, updateContext, (error) => owner.handleError(error));
	}
	function flush() {
		queued = false;
		if (!active) return;
		if (nextSource !== source) {
			const replacementSource = nextSource;
			const items = replacementSource.get();
			const stop = subscribe(replacementSource);
			unsubscribe();
			source = replacementSource;
			unsubscribe = stop;
			sourceError = void 0;
			nextItems = items;
			nextOperation = void 0;
			pending = items !== renderedItems && (!renderedItems || renderedItems.length !== items.length || items.some((item, index) => !Object.is(item, renderedItems[index])));
			if (!pending) renderedItems = items;
		}
		if (sourceError) throw sourceError.error;
		const context = updateContext;
		updateContext = void 0;
		const projectChanged = nextProject !== project;
		const previousBlocks = projectChanged && !forwarded ? new Set(currentBlocks) : void 0;
		project = nextProject;
		const operations = operationStart === renderedItems ? nextOperation : void 0;
		const items = nextItems;
		const hasDataUpdate = pending;
		pending = false;
		nextOperation = void 0;
		runDisposal((attempt) => {
			if (hasDataUpdate) {
				renderedItems = void 0;
				if (!(Array.isArray(operations) ? operations.every((operation, index) => applyOperation(operation, items, attempt, context, index === operations.length - 1)) : operations && applyOperation(operations, items, attempt, context))) reconcile(items, attempt, context);
				renderedItems = items;
			}
			if (!projectChanged) return;
			for (let index = 0; index < currentBlocks.length; index++) {
				const block = currentBlocks[index];
				if (previousBlocks && !previousBlocks.has(block)) continue;
				const view = forwarded ? childOf(items[index]) : project(block.live, block.row);
				if (Object.is(block.view, view)) continue;
				const nodes = Array.isArray(block.nodes) ? block.nodes : [block.nodes];
				if (reconcileView(block.view, view, nodes, block.owner)) {
					block.view = view;
					continue;
				}
				const replacement = createBlock(block.key, forwarded ? items[index] : block.controller.get());
				moveBlockBefore(replacement, firstNode(block.nodes));
				blocks?.set(block.key, replacement);
				currentBlocks[index] = replacement;
				attempt(() => removeBlock(block));
			}
		});
	}
	let unsubscribe = () => {};
	owner.addCleanup(() => {
		active = false;
		scheduler.cancel(token);
		unsubscribe();
		disposeBlocks();
	});
	function subscribe(value) {
		return subscribeForRender(value, (items, context) => {
			sourceError = void 0;
			const previousItems = nextItems;
			nextItems = items;
			const operation = readListOperation(context, vnode.stateKey, previousItems, items);
			if (!pending) {
				operationStart = previousItems;
				nextOperation = operation;
			} else if (!nextOperation || !operation) nextOperation = void 0;
			else if (Array.isArray(nextOperation)) nextOperation.push(operation);
			else nextOperation = [nextOperation, operation];
			pending = true;
			updateContext = context;
			enqueue();
		}, (error, context) => {
			sourceError = { error };
			updateContext = context;
			nextOperation = void 0;
			pending = true;
			enqueue();
		});
	}
	unsubscribe = subscribe(source);
	return hydrationCursor;
}
var eventName = (property) => property.slice(2).toLowerCase();
var formatText = (value) => value === null || value === void 0 || value === false ? "" : String(value);
function writeStyleField(element, property, value) {
	const style = element.style;
	const clear = value == null || value === false;
	if (property.startsWith("--") || property.includes("-")) {
		if (clear) style.removeProperty(property);
		else style.setProperty(property, String(value));
	} else style[property] = clear ? "" : value;
}
function writeStyle(element, value, previous) {
	if (typeof value === "string") {
		element.style.cssText = value;
		return;
	}
	if (!value || typeof value !== "object") {
		element.removeAttribute("style");
		return;
	}
	if (typeof previous === "string") element.style.cssText = "";
	if (previous && typeof previous === "object") for (const property of Object.keys(previous)) {
		const next = value[property];
		if (next == null || next === false) writeStyleField(element, property, void 0);
	}
	for (const [property, next] of Object.entries(value)) if (next != null && next !== false) writeStyleField(element, property, next);
}
function writeProperty(element, property, input, previous) {
	const value = checkedDOMValue(element.localName, property, input);
	if (element.localName === "select" && (property === "value" || property === "defaultValue")) {
		const select = element;
		if (property === "value" && !select.multiple) {
			const next = String(value ?? "");
			if (select.value !== next) select.value = next;
			return;
		}
		const values = selectionValues(value, select.multiple);
		const options = Array.from(select.options);
		if (property === "value") {
			for (const option of options) option.selected = values.has(option.value);
			return;
		}
		const selected = hasEditedValue(select, "value") ? new Set(select.selectedOptions) : void 0;
		for (const option of options) {
			const matches = values.has(option.value);
			option.defaultSelected = matches;
			if (matches && !select.multiple) values.delete(option.value);
		}
		if (select.multiple) for (const option of options) option.selected = selected ? selected.has(option) : option.defaultSelected;
		else select.selectedIndex = (selected ? options.find((option) => selected.has(option)) : defaultSelectedOptions(select)[0])?.index ?? -1;
		return;
	}
	if (property === "className" || property === "class") {
		if (value === null || value === void 0 || value === false) element.removeAttribute("class");
		else element.setAttribute("class", String(value));
		return;
	}
	if (property === "style" && (element instanceof HTMLElement || element instanceof SVGElement)) {
		writeStyle(element, value, previous);
		return;
	}
	if (property === "htmlFor") {
		if (value === null || value === void 0 || value === false) element.removeAttribute("for");
		else element.setAttribute("for", String(value));
		return;
	}
	if (!(property.startsWith("aria-") || property.startsWith("data-") || element.namespaceURI === "http://www.w3.org/2000/svg") && property in element) {
		element[property] = value === null || value === void 0 ? "" : value;
		return;
	}
	if (value === null || value === void 0 || value === false) element.removeAttribute(property);
	else if (value === true) element.setAttribute(property, "");
	else element.setAttribute(property, String(value));
}
function createScheduler(options) {
	const schedule = options.schedule ?? "microtask";
	const pending = /* @__PURE__ */ new Map();
	let scheduled = false;
	const flush = () => {
		scheduled = false;
		if (pending.size === 0) return;
		trace?.openBatch();
		let updates = 0;
		const contexts = [];
		let errors;
		while (pending.size > 0) {
			const batch = Array.from(pending.values());
			pending.clear();
			for (const update of batch) try {
				update.run();
				updates++;
				if (update.context !== void 0) contexts.push(update.context);
			} catch (error) {
				let unhandled = error;
				try {
					if (update.handleError?.(error)) {
						updates++;
						if (update.context !== void 0) contexts.push(update.context);
						continue;
					}
				} catch (boundaryError) {
					unhandled = boundaryError;
				}
				try {
					if (options.onError) options.onError(unhandled);
					else (errors ?? (errors = [])).push(unhandled);
				} catch (reportingError) {
					(errors ?? (errors = [])).push(reportingError);
				}
			}
		}
		trace?.closeBatch(updates);
		if (updates > 0) options.onCommit?.({
			updates,
			contexts
		});
		if (errors?.length === 1) throw errors[0];
		if (errors) throw new AggregateError(errors, "nexus-dom: Multiple errors during rendering.");
	};
	return {
		enqueue(token, run, context, handleError) {
			const previous = trace?.pendingJob(pending.get(token));
			pending.set(token, {
				run,
				...context === void 0 ? {} : { context },
				...handleError === void 0 ? {} : { handleError }
			});
			trace?.enqueue(pending.get(token), previous);
			if (schedule === "manual" || scheduled) return;
			scheduled = true;
			if (schedule === "animationFrame") requestAnimationFrame(flush);
			else queueMicrotask(flush);
		},
		cancel(token) {
			pending.delete(token);
		},
		flush
	};
}
var StaticBranch = class {
	constructor(owner, nodes, end) {
		this.owner = owner;
		this.nodes = nodes;
		this.end = end;
	}
	dispose() {
		try {
			disposeNodes(this.owner, this.nodes);
		} finally {
			this.end.parentNode?.removeChild(this.end);
		}
	}
};
function mountTrackedView({ target, owner, vnode, scheduler, renderInto, preparePatch, reconcile, hydration }) {
	const document = target.ownerDocument ?? target;
	const end = document.createTextNode("");
	if (!hydration) target.appendChild(end);
	const token = {};
	let active = true;
	let branchOwner;
	let branchNodes = [];
	let branchView = void 0;
	let dependencies;
	let unsubscribe = () => {};
	const branchId = owner.reserveIdSegment("t");
	const clearBranch = () => {
		const previousOwner = branchOwner;
		const previousNodes = branchNodes;
		branchOwner = void 0;
		branchNodes = [];
		disposeNodes(previousOwner, previousNodes);
	};
	function handle(_state, context) {
		scheduler.enqueue(token, mountBranch, context, (error) => owner.handleError(error));
	}
	const input = childrenBindings.get(owner);
	if (input) {
		const start = document.createTextNode("");
		target.insertBefore(start, hydration ? hydration.node : end);
		owner.addCleanup(() => start.parentNode?.removeChild(start));
		const update = input.update;
		input.update = (children) => {
			update(children);
			handle();
		};
	}
	const updateSubscription = (next) => {
		if (dependencies && sameDependencies(dependencies, next)) return;
		const previousUnsubscribe = unsubscribe;
		trace?.reads(owner, next, vnode.source);
		dependencies = next;
		unsubscribe = vnode.source.subscribe(handle, next);
		previousUnsubscribe();
	};
	const readView = () => withLifecycle(owner, () => vnode.track?.() ?? trackSelector(vnode.source.get(), vnode.project));
	function mountBranch() {
		if (!active) return;
		const start = trace?.begin();
		const tracked = readView();
		if (trace) trace.failure = void 0;
		if (branchOwner && reconcile(branchView, tracked.value, branchNodes, branchOwner)) {
			trace?.view(owner, "patch", branchNodes[0], start);
			branchView = tracked.value;
			updateSubscription(tracked.dependencies);
			return;
		}
		const reason = trace?.failure;
		const nextOwner = new Owner(owner, true, branchId);
		if (input || tracked.dependencies.length > 0) preparePatch(nextOwner);
		const fragment = document.createDocumentFragment();
		try {
			renderInto(tracked.value, fragment, nextOwner);
			updateSubscription(tracked.dependencies);
		} catch (error) {
			throwAfterDisposal(error, () => nextOwner.dispose());
		}
		const first = fragment.firstChild;
		const nextNodes = !first ? [] : first.nextSibling ? Array.from(fragment.childNodes) : [first];
		const replacing = !!branchOwner;
		runDisposal((attempt) => {
			attempt(clearBranch);
			branchOwner = nextOwner;
			branchNodes = nextNodes;
			branchView = tracked.value;
			end.parentNode?.insertBefore(fragment, end);
			if (owner.isMounted()) nextOwner.mount();
			if (replacing) trace?.view(owner, "replace", nextNodes[0], start, reason);
		});
	}
	let hydrationNext;
	if (hydration) {
		const tracked = readView();
		const nextOwner = new Owner(owner, true, branchId);
		if (input || tracked.dependencies.length > 0) preparePatch(nextOwner);
		const previous = hydration.node ? hydration.node.previousSibling : target.lastChild;
		try {
			hydrationNext = hydration.hydrateInto(tracked.value, target, nextOwner, hydration.node);
			updateSubscription(tracked.dependencies);
		} catch (error) {
			throwAfterDisposal(error, () => nextOwner.dispose());
		}
		target.insertBefore(end, hydrationNext);
		const nextNodes = [];
		let current = previous ? previous.nextSibling : target.firstChild;
		while (current && current !== end) {
			nextNodes.push(current);
			current = current.nextSibling;
		}
		branchOwner = nextOwner;
		branchNodes = nextNodes;
		branchView = tracked.value;
	} else mountBranch();
	if (!input && unsubscribe === noSubscription) owner.addCleanup(new StaticBranch(branchOwner, branchNodes, end));
	else owner.addCleanup(() => {
		active = false;
		scheduler.cancel(token);
		unsubscribe();
		try {
			clearBranch();
		} finally {
			end.parentNode?.removeChild(end);
		}
	});
	if (vnode.mountStores) branchOwner?.addMount(vnode.mountStores);
	return hydrationNext;
}
var SVG_NAMESPACE = "http://www.w3.org/2000/svg";
var nextRootId = 0;
var selectValueProps = ["defaultValue", "value"];
var isSelectValue = (type, property) => type === "select" && (property === "value" || property === "defaultValue");
var RowBinding = class {
	constructor(field, owner, scheduler) {
		this.field = field;
		this.owner = owner;
		this.scheduler = scheduler;
		this.active = true;
	}
	connect(preserveInitial = false) {
		const value = this.field.get();
		if (!preserveInitial) this.write(value);
		this.field.addListener(this);
		this.owner.addCleanup(this);
	}
	notify(value, context) {
		this.scheduler.enqueue(this, () => {
			if (this.active) this.write(value, trace?.begin());
		}, context, (error) => this.owner.handleError(error));
	}
	dispose() {
		this.active = false;
		this.scheduler.cancel(this);
		this.field.removeListener(this);
	}
};
var RowTextBinding = class extends RowBinding {
	constructor(field, node, owner, scheduler) {
		super(field, owner, scheduler);
		this.node = node;
		trace?.connect(node, "text", field);
		this.connect();
	}
	write(value, start) {
		const before = trace?.before(this.node, "text");
		this.node.data = formatText(value);
		trace?.binding(this.owner, this.node, "text", this.field, start, before);
	}
};
var RowPropertyBinding = class extends RowBinding {
	constructor(field, element, property, owner, scheduler, preserveInitial) {
		super(field, owner, scheduler);
		this.element = element;
		this.property = property;
		trace?.connect(element, property, field);
		this.connect(preserveInitial);
	}
	write(value, start) {
		const before = trace?.before(this.element, this.property);
		const previous = this.previousStyle;
		if (this.property === "style") this.previousStyle = value;
		writeProperty(this.element, this.property, value, previous);
		trace?.binding(this.owner, this.element, this.property, this.field, start, before);
	}
};
function createElement(document, target, type) {
	const parent = target instanceof Element ? target : void 0;
	return type === "svg" || parent?.namespaceURI === SVG_NAMESPACE && parent.localName !== "foreignObject" ? document.createElementNS(SVG_NAMESPACE, type) : document.createElement(type);
}
/**---
* ## ![logo](https://raw.githubusercontent.com/voodoofugu/nexus-dom/main/src/assets/nexus-dom-logo.png)
* ### ***createDOMRenderer***:
* creates a DOM renderer with one scheduler for its mounted roots.
* @param options scheduling, diagnostics and component ID prefix.
* @returns a renderer with `mount()`, `hydrate()` and `flush()`.
* @example
* ```tsx
* const renderer = createDOMRenderer({ schedule: "manual" });
* const root = renderer.mount(<p>Ready</p>, document.body);
* renderer.flush();
* root.dispose();
* ```
*/
function createDOMRenderer(options = {}, storeViews) {
	installDiagnostics?.();
	const scheduler = createScheduler(options);
	const eventRecords = /* @__PURE__ */ new WeakMap();
	const refRecords = /* @__PURE__ */ new WeakMap();
	const keyedRegions = /* @__PURE__ */ new WeakMap();
	const ranges = /* @__PURE__ */ new WeakMap();
	const prepareInput = (owner, output, props) => {
		if (!output || typeof output !== "object" || !("kind" in output) || output.kind !== "store-view" || output.input !== props || !Object.hasOwn(props, "children")) return output;
		const view = { ...output };
		childrenBindings.set(owner, { update: (children) => {
			view.input = {
				...view.input,
				children
			};
		} });
		return view;
	};
	const preparePatch = (owner) => {
		ranges.set(owner, null);
	};
	const recordRange = (owner, first, end, events, children) => {
		let owned = ranges.get(owner);
		if (!owned) {
			owned = /* @__PURE__ */ new Map();
			ranges.set(owner, owned);
		}
		owned.set(first, {
			end,
			events,
			children
		});
	};
	const registerKeyed = (region) => keyedRegions.set(region.start, region);
	const scheduleBindingError = (token, owner) => (error, context) => {
		scheduler.enqueue(token, () => {
			throw error;
		}, context, (failure) => owner.handleError(failure));
	};
	const attachLive = (live, owner, write, preserveInitial, target, property) => {
		let active = true;
		trace?.connect(target, property, live);
		let current = live.get();
		let next = current;
		if (!preserveInitial) write(current, void 0);
		const listener = (value, context) => {
			next = value;
			scheduler.enqueue(listener, () => {
				if (!active) return;
				const previous = current;
				current = next;
				const before = trace?.before(target, property);
				const start = trace?.begin();
				write(current, previous);
				trace?.binding(owner, target, property, live, start, before);
			}, context, (error) => owner.handleError(error));
		};
		const unsubscribe = supportsRenderErrors(live) ? subscribeForRender(live, listener, scheduleBindingError(listener, owner)) : live.subscribe(listener);
		owner.addCleanup(() => {
			active = false;
			trace?.disconnect(target, property);
			scheduler.cancel(listener);
			unsubscribe();
		});
		return current;
	};
	const styles = /* @__PURE__ */ new WeakMap();
	const attachStyle = (element, value, owner, hydrating = false, previous) => {
		const old = styles.get(element);
		if (old) {
			previous = old.current;
			old.owner.dispose();
		}
		const live = isLiveValue(value);
		const fields = !live && value && typeof value === "object" ? Object.entries(value).filter(([, field]) => isLiveValue(field)) : [];
		if (!live && !fields.length) {
			if (!hydrating) writeProperty(element, "style", value, previous);
			return;
		}
		const record = {
			owner: new Owner(owner, true, "style"),
			current: previous
		};
		styles.set(element, record);
		record.owner.addCleanup(() => {
			styles.delete(element);
		});
		if (live) attachLive(value, record.owner, (next) => {
			writeProperty(element, "style", next, record.current);
			record.current = next;
		}, false, element, "style");
		else {
			const current = { ...value };
			record.current = current;
			for (const [name, field] of fields) {
				if (!isLiveValue(field)) continue;
				current[name] = attachLive(field, record.owner, (next) => {
					current[name] = next;
					writeProperty(element, "style", current, current);
				}, true, element, trace ? "style." + name : "style");
			}
			if (!hydrating) writeProperty(element, "style", current, previous);
		}
	};
	const attachText = (live, text, owner) => {
		trace?.node(owner, text);
		const field = getRowField(live);
		if (field) new RowTextBinding(field, text, owner, scheduler);
		else attachLive(live, owner, (value) => {
			text.data = formatText(value);
		}, false, text, "text");
	};
	const renderBoundary = (target, owner, children, fallback, hydration) => {
		const document = target.ownerDocument ?? target;
		const boundaryOwner = new Owner(owner);
		const branchId = boundaryOwner.reserveIdSegment("b");
		const end = document.createTextNode("");
		if (!hydration) target.appendChild(end);
		let active = true;
		let mounted = false;
		let branchOwner;
		let branchNodes = [];
		let hydrationNext;
		const replaceBranch = (view, catchesErrors) => {
			const nextOwner = new Owner(boundaryOwner, true, branchId);
			const fragment = document.createDocumentFragment();
			if (catchesErrors) nextOwner.setErrorHandler(showFallback);
			try {
				renderInto(view, fragment, nextOwner);
			} catch (error) {
				throwAfterDisposal(error, () => nextOwner.dispose());
			}
			const nextNodes = Array.from(fragment.childNodes);
			runDisposal((attempt) => {
				attempt(() => disposeNodes(branchOwner, branchNodes));
				branchOwner = nextOwner;
				branchNodes = nextNodes;
				end.parentNode?.insertBefore(fragment, end);
				if (boundaryOwner.isMounted()) nextOwner.mount();
			});
		};
		const reset = () => {
			if (!active) return;
			try {
				replaceBranch(children, true);
			} catch (error) {
				try {
					showFallback(error);
				} catch (fallbackError) {
					if (mounted && boundaryOwner.parent?.handleError(fallbackError)) return;
					throw fallbackError;
				}
			}
		};
		function showFallback(error) {
			if (!active) return;
			const view = typeof fallback === "function" ? fallback(error, reset) : fallback;
			replaceBranch(view, false);
		}
		if (hydration) {
			const hydrateBranch = (view, catchesErrors) => {
				const nextOwner = new Owner(boundaryOwner, true, branchId);
				if (catchesErrors) nextOwner.setErrorHandler(showFallback);
				const previous = hydration.node ? hydration.node.previousSibling : target.lastChild;
				try {
					hydrationNext = hydration.hydrateInto(view, target, nextOwner, hydration.node);
				} catch (error) {
					throwAfterDisposal(error, () => nextOwner.dispose());
				}
				target.insertBefore(end, hydrationNext);
				const nextNodes = [];
				let current = previous ? previous.nextSibling : target.firstChild;
				while (current && current !== end) {
					nextNodes.push(current);
					current = current.nextSibling;
				}
				branchOwner = nextOwner;
				branchNodes = nextNodes;
			};
			try {
				hydrateBranch(children, true);
			} catch (error) {
				if (error instanceof NexusDOMError && error.code === "HYDRATION_MISMATCH") throw error;
				hydrateBranch(typeof fallback === "function" ? fallback(error, reset) : fallback, false);
			}
		} else reset();
		mounted = true;
		boundaryOwner.addCleanup(() => {
			active = false;
			const previousOwner = branchOwner;
			const previousNodes = branchNodes;
			branchOwner = void 0;
			branchNodes = [];
			try {
				disposeNodes(previousOwner, previousNodes);
			} finally {
				end.parentNode?.removeChild(end);
			}
		});
		return hydrationNext;
	};
	const attachEvent = (element, property, value, owner) => {
		if (isLiveValue(value)) {
			trace?.connect(element, property, value);
			let handler = value.get();
			const listener = (event) => {
				if (typeof handler === "function") handler(event);
			};
			const unsubscribe = subscribeForRender(value, (next) => {
				handler = next;
				scheduler.cancel(listener);
			}, scheduleBindingError(listener, owner));
			element.addEventListener(eventName(property), listener);
			owner.addCleanup(() => {
				unsubscribe();
				scheduler.cancel(listener);
				element.removeEventListener(eventName(property), listener);
			});
			return;
		}
		const records = eventRecords.get(element) ?? /* @__PURE__ */ new Map();
		eventRecords.set(element, records);
		const record = { listener: typeof value === "function" ? value : void 0 };
		records.set(property, record);
		if (record.listener) element.addEventListener(eventName(property), record.listener);
		owner.addCleanup(() => {
			if (record.listener) element.removeEventListener(eventName(property), record.listener);
			if (records.get(property) === record) records.delete(property);
		});
	};
	const connectRef = (record, element) => {
		record.attached = true;
		const ref = record.value;
		if (typeof ref === "function") {
			const cleanup = ref(element);
			if (typeof cleanup === "function") record.cleanup = () => cleanup();
		} else if (ref) ref.current = element;
	};
	const detachRef = (record) => {
		if (!record.attached) return;
		record.attached = false;
		const cleanup = record.cleanup;
		delete record.cleanup;
		if (cleanup) cleanup();
		else if (typeof record.value === "function") record.value(null);
		else if (record.value) record.value.current = null;
	};
	const isRefTarget = (value) => typeof value === "function" || typeof value === "object" && value !== null && "current" in value;
	const attachRef = (element, value, owner) => {
		if (!isRefTarget(value)) return;
		const record = {
			value,
			attached: false
		};
		refRecords.set(element, record);
		owner.addMount(() => connectRef(record, element));
		owner.addCleanup(() => {
			detachRef(record);
			if (refRecords.get(element) === record) refRecords.delete(element);
		});
	};
	const flattenPatchValues = (view, values) => {
		if (view === null || view === void 0 || view === false || view === true) return true;
		if (Array.isArray(view)) return view.every((child) => flattenPatchValues(child, values));
		if (isLiveValue(view)) {
			values.push(view);
			return true;
		}
		if (typeof view !== "object") {
			values.push(view);
			return true;
		}
		const vnode = view;
		if (vnode.kind === "fragment") return flattenPatchValues(vnode.props.children, values);
		if (vnode.kind !== "element" && vnode.kind !== "keyed" && vnode.kind !== "component" && vnode.kind !== "dynamic") return false;
		values.push(vnode);
		return true;
	};
	const canPatchProperties = (previous, next) => {
		const properties = /* @__PURE__ */ new Set([...Object.keys(previous), ...Object.keys(next)]);
		for (const property of properties) {
			if (property === "children" || property === "key") continue;
			const previousValue = previous[property];
			const nextValue = next[property];
			if (property === "style") continue;
			if ((isLiveValue(previousValue) || isLiveValue(nextValue)) && previousValue !== nextValue) return false;
		}
		return true;
	};
	const patchNodes = (owner, values, first, end) => {
		const nodes = [];
		let node = first;
		for (const value of values) {
			if (!node || node === end) return;
			nodes.push(node);
			if (typeof value === "object" && !isLiveValue(value) && (value.kind === "component" || value.kind === "dynamic")) {
				const last = ranges.get(owner)?.get(node)?.end;
				if (!last || !node.parentNode || last.parentNode !== node.parentNode) return;
				node = last.nextSibling;
				continue;
			}
			const region = keyedRegions.get(node);
			if (region) {
				if (typeof value !== "object" || isLiveValue(value) || value.kind !== "keyed") return;
				node = region.end.nextSibling;
			} else node = node.nextSibling;
		}
		if (node === end) return nodes;
	};
	const canPatchValue = (owner, previous, next, node) => {
		if (isLiveValue(previous) || isLiveValue(next)) return previous === next;
		if (typeof previous !== "object" || typeof next !== "object") return typeof previous !== "object" && typeof next !== "object";
		if (previous.kind === "dynamic" || next.kind === "dynamic") {
			if (previous.kind !== "dynamic" || next.kind !== "dynamic" || previous.source !== next.source || previous.key !== next.key) return false;
			if (previous.project === next.project) return true;
			return "choices" in previous && "choices" in next && Array.isArray(previous.choices) && Array.isArray(next.choices) && sameComponentProps(previous.choices, next.choices);
		}
		if (previous.kind === "component" || next.kind === "component") {
			trace?.comparing();
			const range = ranges.get(owner)?.get(node);
			const matched = previous.kind === "component" && next.kind === "component" && previous.type === next.type && previous.key === next.key && sameComponentProps(previous.props, next.props, range?.events, !!range?.children);
			trace?.comparison(node, matched, previous.kind !== "component" || next.kind !== "component" || previous.type !== next.type ? "type" : previous.key !== next.key ? "key" : void 0);
			return matched;
		}
		if (previous.kind === "keyed" || next.kind === "keyed") return previous.kind === "keyed" && next.kind === "keyed" && sameListSource(previous.source, next.source) && keyedRegions.has(node);
		if (previous.type !== next.type || previous.key !== next.key || !canPatchProperties(previous.props, next.props)) return false;
		const previousTextareaValue = hasTextareaValue(previous.type, previous.props);
		if (previousTextareaValue !== hasTextareaValue(next.type, next.props)) return false;
		if (previousTextareaValue) return true;
		const previousChildren = [];
		const nextChildren = [];
		if (!(node instanceof Element && flattenPatchValues(previous.props.children, previousChildren) && flattenPatchValues(next.props.children, nextChildren) && previousChildren.length === nextChildren.length)) return false;
		const nodes = patchNodes(owner, previousChildren, node.firstChild, null);
		return !!nodes && previousChildren.every((child, index) => canPatchValue(owner, child, nextChildren[index], nodes[index]));
	};
	const patchPlainEvent = (element, property, value, owner) => {
		let record = eventRecords.get(element)?.get(property);
		if (!record) {
			attachEvent(element, property, value, owner);
			return;
		}
		if (record.listener) element.removeEventListener(eventName(property), record.listener);
		record.listener = typeof value === "function" ? value : void 0;
		if (record.listener) element.addEventListener(eventName(property), record.listener);
	};
	const patchRef = (element, value, owner) => {
		const next = isRefTarget(value) ? value : void 0;
		const record = refRecords.get(element);
		if (!record) {
			if (next) attachRef(element, next, owner);
			return;
		}
		if (record.value === next) return;
		detachRef(record);
		record.value = next;
		if (owner.isMounted()) connectRef(record, element);
	};
	const patchValue = (previous, next, node, owner) => {
		if (isLiveValue(previous) || isLiveValue(next)) return;
		if (typeof previous !== "object" || typeof next !== "object") {
			if (node.nodeType === Node.TEXT_NODE) node.nodeValue = formatText(next);
			return;
		}
		if (previous.kind === "component") {
			if (next.kind !== "component") return;
			const range = ranges.get(owner)?.get(node);
			range?.events?.forEach((slot, key) => {
				slot.current = next.props[key];
			});
			if (range?.children && !Object.is(previous.props.children, next.props.children)) range.children.update(next.props.children);
			return;
		}
		if (next.kind === "component" || previous.kind === "dynamic" || next.kind === "dynamic") return;
		if (previous.kind === "keyed" || next.kind === "keyed") {
			if (next.kind === "keyed") keyedRegions.get(node)?.update(next);
			return;
		}
		if (!(node instanceof Element)) return;
		const properties = /* @__PURE__ */ new Set([...Object.keys(previous.props), ...Object.keys(next.props)]);
		for (const property of properties) {
			if (property === "children" || property === "key" || isSelectValue(next.type, property)) continue;
			const previousValue = previous.props[property];
			const nextValue = next.props[property];
			if (previousValue === nextValue) continue;
			if (property === "ref") patchRef(node, nextValue, owner);
			else if (isEventProperty(property)) patchPlainEvent(node, property, nextValue, owner);
			else if (property === "style") attachStyle(node, nextValue, owner, false, previousValue);
			else if (!isLiveValue(nextValue)) writeProperty(node, property, nextValue, previousValue);
		}
		if (hasTextareaValue(next.type, next.props)) return;
		const previousChildren = [];
		const nextChildren = [];
		flattenPatchValues(previous.props.children, previousChildren);
		flattenPatchValues(next.props.children, nextChildren);
		const children = patchNodes(owner, previousChildren, node.firstChild, null);
		previousChildren.forEach((child, index) => {
			patchValue(child, nextChildren[index], children[index], owner);
		});
		if (next.type === "select") {
			for (const property of selectValueProps) if (previous.props[property] !== next.props[property]) writeProperty(node, property, next.props[property], previous.props[property]);
		}
	};
	const reconcileView = (previous, next, nodes, owner) => {
		const previousValues = [];
		const nextValues = [];
		if (!flattenPatchValues(previous, previousValues) || !flattenPatchValues(next, nextValues) || previousValues.length !== nextValues.length) return false;
		const current = patchNodes(owner, previousValues, nodes[0] ?? null, nodes.at(-1)?.nextSibling ?? null);
		if (!current || !previousValues.every((value, index) => canPatchValue(owner, value, nextValues[index], current[index]))) return false;
		previousValues.forEach((value, index) => {
			patchValue(value, nextValues[index], current[index], owner);
		});
		return true;
	};
	const renderRegion = (target, owner, source, project, structuralKey, hydration) => {
		const document = target.ownerDocument ?? target;
		const end = document.createTextNode("");
		if (!hydration) target.appendChild(end);
		const start = ranges.has(owner) ? document.createTextNode("") : void 0;
		if (start) {
			target.insertBefore(start, hydration ? hydration.node : end);
			recordRange(owner, start, end);
		}
		const branchId = owner.reserveIdSegment("d");
		let active = true;
		let nextValue = source.get();
		let currentKey = structuralKey?.(nextValue);
		let branchOwner;
		let branchNodes = [];
		const token = {};
		const clearBranch = () => {
			const previousOwner = branchOwner;
			const previousNodes = branchNodes;
			branchOwner = void 0;
			branchNodes = [];
			disposeNodes(previousOwner, previousNodes);
		};
		const mountBranch = () => {
			const nextOwner = new Owner(owner, true, branchId);
			const fragment = document.createDocumentFragment();
			try {
				renderInto(project(nextValue), fragment, nextOwner);
			} catch (error) {
				throwAfterDisposal(error, () => nextOwner.dispose());
			}
			const nextNodes = Array.from(fragment.childNodes);
			runDisposal((attempt) => {
				attempt(clearBranch);
				branchOwner = nextOwner;
				branchNodes = nextNodes;
				end.parentNode?.insertBefore(fragment, end);
				if (owner.isMounted()) nextOwner.mount();
			});
		};
		let hydrationNext;
		if (hydration) {
			const nextOwner = new Owner(owner, true, branchId);
			const previous = hydration.node ? hydration.node.previousSibling : target.lastChild;
			try {
				hydrationNext = hydration.hydrateInto(project(nextValue), target, nextOwner, hydration.node);
			} catch (error) {
				throwAfterDisposal(error, () => nextOwner.dispose());
			}
			target.insertBefore(end, hydrationNext);
			const nextNodes = [];
			let current = previous ? previous.nextSibling : target.firstChild;
			while (current && current !== end) {
				nextNodes.push(current);
				current = current.nextSibling;
			}
			branchOwner = nextOwner;
			branchNodes = nextNodes;
		} else mountBranch();
		const unsubscribe = subscribeForRender(source, (value, context) => {
			nextValue = value;
			scheduler.enqueue(token, () => {
				if (!active) return;
				if (structuralKey) {
					const nextKey = structuralKey(nextValue);
					if (Object.is(currentKey, nextKey)) return;
					currentKey = nextKey;
				}
				mountBranch();
			}, context, (error) => owner.handleError(error));
		}, scheduleBindingError(token, owner));
		owner.addCleanup(() => {
			active = false;
			scheduler.cancel(token);
			unsubscribe();
			try {
				clearBranch();
			} finally {
				start?.parentNode?.removeChild(start);
				end.parentNode?.removeChild(end);
			}
		});
		return hydrationNext;
	};
	const attachProperty = (element, property, value, owner, hydrating = false) => {
		if (property === "ref") attachRef(element, value, owner);
		else if (isEventProperty(property)) attachEvent(element, property, value, owner);
		else if (property === "style" && (ranges.has(owner) || !isLiveValue(value) && value && typeof value === "object")) attachStyle(element, value, owner, hydrating);
		else if (isLiveValue(value)) {
			const field = getRowField(value);
			const preserveInitial = hydrating && hasEditedValue(element, property);
			if (field) new RowPropertyBinding(field, element, property, owner, scheduler, preserveInitial);
			else attachLive(value, owner, (next, previous) => writeProperty(element, property, next, previous), preserveInitial, element, property);
		} else if (!hydrating || property === "value" && element.localName === "select" && !hasEditedValue(element, property)) writeProperty(element, property, value, void 0);
		else checkedDOMValue(element.localName, property, value);
	};
	const renderVNode = (vnode, target, owner) => {
		if (vnode.kind === "store-view") {
			if (!storeViews) throw nexusDOMError("STORE_VIEW_OUTSIDE_APP", "A view with store dependencies must be rendered through createApp().render().");
			renderVNode(storeViews.resolve(vnode), target, owner);
			return;
		}
		if (vnode.kind === "error-boundary") {
			renderBoundary(target, owner, vnode.children, vnode.fallback);
			return;
		}
		if (vnode.kind === "keyed") {
			mountKeyedRegion({
				target,
				owner,
				vnode,
				scheduler,
				renderInto,
				reconcileView,
				preparePatch,
				...ranges.has(owner) ? { register: registerKeyed } : {}
			});
			return;
		}
		if (vnode.kind === "tracked-view") {
			mountTrackedView({
				target,
				owner,
				vnode,
				scheduler,
				renderInto,
				preparePatch,
				reconcile: reconcileView
			});
			return;
		}
		if (vnode.kind === "dynamic") {
			renderRegion(target, owner, vnode.source, vnode.project, vnode.key);
			return;
		}
		if (vnode.kind === "fragment") {
			renderInto(vnode.props.children, target, owner);
			return;
		}
		if (vnode.kind === "component") {
			const componentOwner = new Owner(owner);
			componentOwner.setComponentIdentity(vnode.type, vnode.key);
			const bound = vnode.type.eventProps && ranges.has(owner) ? bindComponentEvents(vnode) : void 0;
			const props = bound?.props ?? vnode.props;
			const result = withOwner(componentOwner, () => vnode.type(props));
			const output = ranges.has(owner) ? prepareInput(componentOwner, result, props) : result;
			trace?.mount(componentOwner, vnode.type, output);
			const previous = target.lastChild;
			renderInto(output, target, componentOwner);
			if (ranges.has(owner)) {
				const first = previous ? previous.nextSibling : target.firstChild;
				if (first && target.lastChild) recordRange(owner, first, target.lastChild, bound?.events, childrenBindings.get(componentOwner));
			}
			return;
		}
		const element = createElement(target.ownerDocument ?? target, target, vnode.type);
		trace?.node(owner, element);
		for (const [property, value] of Object.entries(vnode.props)) {
			if (property === "children" || property === "key" || isSelectValue(vnode.type, property)) continue;
			attachProperty(element, property, value, owner);
		}
		if (!hasTextareaValue(vnode.type, vnode.props)) renderInto(vnode.props.children, element, owner);
		if (vnode.type === "select") {
			for (const property of selectValueProps) if (property in vnode.props) attachProperty(element, property, vnode.props[property], owner);
		}
		target.appendChild(element);
	};
	const renderInto = (view, target, owner) => {
		if (view === null || view === void 0 || view === false || view === true) return;
		if (Array.isArray(view)) {
			for (const child of view) renderInto(child, target, owner);
			return;
		}
		const document = target.ownerDocument ?? target;
		if (isLiveValue(view)) {
			const text = document.createTextNode("");
			attachText(view, text, owner);
			target.appendChild(text);
			return;
		}
		if (typeof view === "object") {
			renderVNode(view, target, owner);
			return;
		}
		target.appendChild(document.createTextNode(formatText(view)));
	};
	const mismatch = (expected, node) => {
		throw nexusDOMError("HYDRATION_MISMATCH", `Expected ${expected}, but found ${node ? node.nodeType === 1 ? `<${node.localName}>` : node.nodeType === 3 ? `text ${JSON.stringify(node.nodeValue)}` : node.nodeType === 8 ? `comment ${JSON.stringify(node.nodeValue)}` : `node type ${node.nodeType}` : "the end of the container"}.`);
	};
	const hydrateTextNode = (value, target, node) => {
		const document = target.ownerDocument ?? target;
		if (value === "") {
			target.insertBefore(document.createTextNode(""), node);
			return node;
		}
		if (!node || node.nodeType !== 3) mismatch(`text ${JSON.stringify(value)}`, node);
		const text = node;
		if (text.data === value) return text.nextSibling;
		if (text.data.startsWith(value)) return text.splitText(value.length);
		return mismatch(`text ${JSON.stringify(value)}`, node);
	};
	const hydrateInto = (view, target, owner, node) => {
		if (view === null || view === void 0 || view === false || view === true) return node;
		if (Array.isArray(view)) {
			let next = node;
			for (const child of view) next = hydrateInto(child, target, owner, next);
			return next;
		}
		if (isLiveValue(view)) {
			if (node?.nodeType !== 8 || node.nodeValue !== "nxs:t") return mismatch(`the <!--${TEXT_START}--> marker`, node);
			const start = node;
			let text = start.nextSibling;
			if (text?.nodeType === 8 && text.nodeValue === "nxs:/") {
				text = (target.ownerDocument ?? target).createTextNode("");
				target.insertBefore(text, start.nextSibling);
			}
			if (!text || text.nodeType !== 3) return mismatch("reactive text", text);
			const end = text.nextSibling;
			if (end?.nodeType !== 8 || end.nodeValue !== "nxs:/") return mismatch(`the <!--${TEXT_END}--> marker`, end);
			const expected = formatText(view.get());
			if (text.data !== expected) return mismatch(`reactive text ${JSON.stringify(expected)}`, text);
			const next = end.nextSibling;
			start.parentNode?.removeChild(start);
			end.parentNode?.removeChild(end);
			attachText(view, text, owner);
			return next;
		}
		if (typeof view !== "object") return hydrateTextNode(formatText(view), target, node);
		const vnode = view;
		if (vnode.kind === "fragment") return hydrateInto(vnode.props.children, target, owner, node);
		if (vnode.kind === "component") {
			const componentOwner = new Owner(owner);
			componentOwner.setComponentIdentity(vnode.type, vnode.key);
			const bound = vnode.type.eventProps && ranges.has(owner) ? bindComponentEvents(vnode) : void 0;
			const props = bound?.props ?? vnode.props;
			const result = withOwner(componentOwner, () => vnode.type(props));
			const output = ranges.has(owner) ? prepareInput(componentOwner, result, props) : result;
			trace?.mount(componentOwner, vnode.type, output);
			const previous = node ? node.previousSibling : target.lastChild;
			const next = hydrateInto(output, target, componentOwner, node);
			if (ranges.has(owner)) {
				const first = previous ? previous.nextSibling : target.firstChild;
				const last = next ? next.previousSibling : target.lastChild;
				if (first && first !== next && last) recordRange(owner, first, last, bound?.events, childrenBindings.get(componentOwner));
			}
			return next;
		}
		if (vnode.kind === "store-view") {
			if (!storeViews) throw nexusDOMError("STORE_VIEW_OUTSIDE_APP", "A view with store dependencies must be hydrated through createApp().hydrate().");
			return hydrateInto(storeViews.resolve(vnode), target, owner, node);
		}
		if (vnode.kind === "tracked-view") {
			const next = mountTrackedView({
				target,
				owner,
				vnode,
				scheduler,
				renderInto,
				preparePatch,
				reconcile: reconcileView,
				hydration: {
					node,
					hydrateInto
				}
			});
			return next === void 0 ? node : next;
		}
		if (vnode.kind === "dynamic") {
			const next = renderRegion(target, owner, vnode.source, vnode.project, vnode.key, {
				node,
				hydrateInto
			});
			return next === void 0 ? node : next;
		}
		if (vnode.kind === "keyed") {
			const next = mountKeyedRegion({
				target,
				owner,
				vnode,
				scheduler,
				renderInto,
				reconcileView,
				preparePatch,
				...ranges.has(owner) ? { register: registerKeyed } : {},
				hydration: {
					node,
					hydrateInto
				}
			});
			return next === void 0 ? node : next;
		}
		if (vnode.kind === "error-boundary") {
			const next = renderBoundary(target, owner, vnode.children, vnode.fallback, {
				node,
				hydrateInto
			});
			return next === void 0 ? node : next;
		}
		if (!(node instanceof Element) || node.localName !== vnode.type) return mismatch(`<${vnode.type}>`, node);
		trace?.node(owner, node);
		for (const [property, value] of Object.entries(vnode.props)) {
			if (property === "children" || property === "key" || isSelectValue(vnode.type, property)) continue;
			attachProperty(node, property, value, owner, true);
		}
		if (!hasTextareaValue(vnode.type, vnode.props)) {
			const remaining = hydrateInto(vnode.props.children, node, owner, node.firstChild);
			if (remaining) mismatch(`the end of <${vnode.type}>`, remaining);
		}
		if (vnode.type === "select") {
			for (const property of selectValueProps) if (property in vnode.props) attachProperty(node, property, vnode.props[property], owner, true);
		}
		return node.nextSibling;
	};
	const nextIdPrefix = () => options.idPrefix ?? `r${(nextRootId++).toString(36)}`;
	const mountRoot = (view, container, idPrefix, restoring = false) => {
		const owner = new Owner(void 0, true, idPrefix);
		trace?.mount(owner, void 0, void 0, container);
		const fragment = (container.ownerDocument ?? container).createDocumentFragment();
		let nodes = [];
		try {
			renderInto(view, fragment, owner);
			if (restoring) storeViews?.completeRestore?.();
			nodes = Array.from(fragment.childNodes);
			container.appendChild(fragment);
			owner.mount();
		} catch (error) {
			throwAfterDisposal(error, () => disposeNodes(owner, nodes));
		}
		let disposed = false;
		return { dispose() {
			if (disposed) return;
			disposed = true;
			disposeNodes(owner, nodes);
		} };
	};
	return {
		mount(view, container) {
			return mountRoot(view, container, nextIdPrefix());
		},
		hydrate(view, container) {
			const idPrefix = nextIdPrefix();
			const owner = new Owner(void 0, true, idPrefix);
			trace?.mount(owner, void 0, void 0, container);
			try {
				const remaining = hydrateInto(view, container, owner, container.firstChild);
				if (remaining) mismatch("the end of the hydration root", remaining);
			} catch (error) {
				disposeAfterFailure(error, () => owner.dispose());
				if (!(error instanceof NexusDOMError) || error.code !== "HYDRATION_MISMATCH") throw error;
				options.onError?.(error);
				while (container.firstChild) container.removeChild(container.firstChild);
				return mountRoot(view, container, idPrefix, true);
			}
			const nodes = Array.from(container.childNodes);
			try {
				storeViews?.completeRestore?.();
				owner.mount();
			} catch (error) {
				throwAfterDisposal(error, () => disposeNodes(owner, nodes));
			}
			let disposed = false;
			return { dispose() {
				if (disposed) return;
				disposed = true;
				disposeNodes(owner, nodes);
			} };
		},
		flush: scheduler.flush
	};
}
function resolveTarget(target) {
	if (typeof target !== "string") return target;
	const element = document.querySelector(target);
	if (!element) throw nexusDOMError("RENDER_TARGET_NOT_FOUND", `Render target "${target}" was not found.`);
	return element;
}
/**---
* ## ![logo](https://raw.githubusercontent.com/voodoofugu/nexus-dom/main/src/assets/nexus-dom-logo.png)
* ### ***hydrate***:
* adopts server-rendered DOM and attaches client bindings, events and refs.
* @description
* Use `app.hydrate` when the server HTML carries lazy-store snapshots.
* @param view the same initial JSX tree used on the server.
* @param target container node or a selector in the current document.
* @param options renderer options. Hydration reads the root ID prefix from the server HTML.
* @returns a root with `dispose()` and `flush()`.
*/
function hydrate(view, target, options = {}, storeViews) {
	const resolvedTarget = resolveTarget(target);
	const payload = takeHydrationState(resolvedTarget, options.idPrefix);
	if (payload?.stores.length) {
		if (!storeViews?.restore) throw nexusDOMError("HYDRATION_STATE_INVALID", "Lazy-store hydration state requires createApp().hydrate().");
		storeViews.restore(payload.stores);
	}
	const renderer = createDOMRenderer(payload?.idPrefix === void 0 ? options : {
		...options,
		idPrefix: payload.idPrefix
	}, storeViews);
	return {
		dispose: renderer.hydrate(view, resolvedTarget).dispose,
		flush: renderer.flush
	};
}
/**---
* ## ![logo](https://raw.githubusercontent.com/voodoofugu/nexus-dom/main/src/assets/nexus-dom-logo.png)
* ### ***render***:
* mounts JSX into a DOM container with an isolated renderer.
* @param view JSX, a live value or another renderable value.
* @param target container node or a selector in the current document.
* @param options scheduling, diagnostics and component ID prefix.
* @returns a root with `dispose()` and `flush()`.
* @example
* ```tsx
* const root = render(<p>Ready</p>, "#app");
* ```
*/
function render(view, target, options = {}, storeViews) {
	const renderer = createDOMRenderer(options, storeViews);
	return {
		dispose: renderer.mount(view, resolveTarget(target)).dispose,
		flush: renderer.flush
	};
}
function createApp(view, target) {
	if (view !== void 0 && target === void 0) throw nexusDOMError("RENDER_TARGET_NOT_FOUND", "Pass a target to createApp(view, target), or call createApp() to mount later.");
	const roots = /* @__PURE__ */ new Set();
	const cleanups = /* @__PURE__ */ new Set();
	const storeViews = createStoreViewRegistry();
	let disposed = false;
	const app = {
		onCleanup(cleanup) {
			if (disposed) {
				cleanup();
				return () => {};
			}
			cleanups.add(cleanup);
			return () => cleanups.delete(cleanup);
		},
		dispose() {
			if (disposed) return;
			disposed = true;
			runDisposal((attempt) => {
				for (const root of Array.from(roots)) attempt(root.dispose);
				roots.clear();
				for (const cleanup of Array.from(cleanups).reverse()) attempt(cleanup);
				cleanups.clear();
				attempt(storeViews.dispose);
			});
		},
		render(view, target, rendererOptions) {
			if (disposed) throw nexusDOMError("APP_DISPOSED", "Cannot render a disposed app. app.dispose() has already run.");
			const root = render(view, target, rendererOptions, storeViews);
			let rootDisposed = false;
			const managedRoot = {
				flush: root.flush,
				dispose() {
					if (rootDisposed) return;
					rootDisposed = true;
					roots.delete(managedRoot);
					root.dispose();
				}
			};
			if (disposed) managedRoot.dispose();
			else roots.add(managedRoot);
			return managedRoot;
		},
		hydrate(view, target, rendererOptions) {
			if (disposed) throw nexusDOMError("APP_DISPOSED", "Cannot hydrate with a disposed app. app.dispose() has already run.");
			const root = hydrate(view, target, rendererOptions, storeViews);
			let rootDisposed = false;
			const managedRoot = {
				flush: root.flush,
				dispose() {
					if (rootDisposed) return;
					rootDisposed = true;
					roots.delete(managedRoot);
					root.dispose();
				}
			};
			if (disposed) managedRoot.dispose();
			else roots.add(managedRoot);
			return managedRoot;
		}
	};
	if (target !== void 0) try {
		app.render(view, target);
	} catch (error) {
		throwAfterDisposal(error, app.dispose);
	}
	return app;
}
// ../../npm/nexus-dom/dist/development/jsx-runtime.js
function jsx(type, props, key) {
	const normalizedProps = props ?? {};
	if (type === FRAGMENT) return {
		kind: "fragment",
		props: normalizedProps,
		...key === void 0 ? {} : { key }
	};
	if (typeof type === "string") return {
		kind: "element",
		type,
		props: normalizedProps,
		...key === void 0 ? {} : { key }
	};
	return {
		kind: "component",
		type,
		props: normalizedProps,
		...key === void 0 ? {} : { key }
	};
}
var Counter = component(({ $, acts }) => [
	jsx("output", { children: $.count }),
	jsx("button", {
		onClick: acts.increment,
		children: "Add one"
	}),
	jsx("button", {
		onClick: acts.clearCount,
		children: "Reset"
	})
], [store({
	state: { count: 0 },
	acts: ({ set }) => ({
		increment() {
			set((state) => ({ count: state.count + 1 }));
		},
		clearCount() {
			set({ count: 0 });
		}
	})
})]);
Counter.displayName = "Counter";
createApp(jsx(Counter, {}), "#counter");
