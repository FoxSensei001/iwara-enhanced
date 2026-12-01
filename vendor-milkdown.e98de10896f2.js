// Milkdown (MIT, https://milkdown.dev) bundled for Iwara Enhanced. Loaded via @require / as an extension content script.
var IWE_MILKDOWN = function () {
var MK = (() => {
  var Qx = Object.create;
  var vs = Object.defineProperty;
  var Yx = Object.getOwnPropertyDescriptor;
  var Xx = Object.getOwnPropertyNames;
  var Zx = Object.getPrototypeOf, eb = Object.prototype.hasOwnProperty;
  var Mh = (t) => {
    throw TypeError(t);
  };
  var tb = (t, e) => () => {
    try {
      return e || t((e = { exports: {} }).exports, e), e.exports;
    } catch (n) {
      throw e = 0, n;
    }
  }, Nh = (t, e) => {
    for (var n in e)
      vs(t, n, { get: e[n], enumerable: !0 });
  }, Ih = (t, e, n, r) => {
    if (e && typeof e == "object" || typeof e == "function")
      for (let i of Xx(e))
        !eb.call(t, i) && i !== n && vs(t, i, { get: () => e[i], enumerable: !(r = Yx(e, i)) || r.enumerable });
    return t;
  };
  var nb = (t, e, n) => (n = t != null ? Qx(Zx(t)) : {}, Ih(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    e || !t || !t.__esModule ? vs(n, "default", { value: t, enumerable: !0 }) : n,
    t
  )), rb = (t) => Ih(vs({}, "__esModule", { value: !0 }), t);
  var Th = (t, e, n) => e.has(t) || Mh("Cannot " + n);
  var b = (t, e, n) => (Th(t, e, "read from private field"), n ? n.call(t) : e.get(t)), z = (t, e, n) => e.has(t) ? Mh("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, n), v = (t, e, n, r) => (Th(t, e, "write to private field"), r ? r.call(t, n) : e.set(t, n), n);

  // node_modules/extend/index.js
  var ad = tb((pP, ld) => {
    "use strict";
    var tl = Object.prototype.hasOwnProperty, sd = Object.prototype.toString, ed = Object.defineProperty, td = Object.getOwnPropertyDescriptor, nd = function(e) {
      return typeof Array.isArray == "function" ? Array.isArray(e) : sd.call(e) === "[object Array]";
    }, rd = function(e) {
      if (!e || sd.call(e) !== "[object Object]")
        return !1;
      var n = tl.call(e, "constructor"), r = e.constructor && e.constructor.prototype && tl.call(e.constructor.prototype, "isPrototypeOf");
      if (e.constructor && !n && !r)
        return !1;
      var i;
      for (i in e)
        ;
      return typeof i > "u" || tl.call(e, i);
    }, id = function(e, n) {
      ed && n.name === "__proto__" ? ed(e, n.name, {
        enumerable: !0,
        configurable: !0,
        value: n.newValue,
        writable: !0
      }) : e[n.name] = n.newValue;
    }, od = function(e, n) {
      if (n === "__proto__")
        if (tl.call(e, n)) {
          if (td)
            return td(e, n).value;
        } else return;
      return e[n];
    };
    ld.exports = function t() {
      var e, n, r, i, o, s, l = arguments[0], a = 1, u = arguments.length, c = !1;
      for (typeof l == "boolean" && (c = l, l = arguments[1] || {}, a = 2), (l == null || typeof l != "object" && typeof l != "function") && (l = {}); a < u; ++a)
        if (e = arguments[a], e != null)
          for (n in e)
            r = od(l, n), i = od(e, n), l !== i && (c && i && (rd(i) || (o = nd(i))) ? (o ? (o = !1, s = r && nd(r) ? r : []) : s = r && rd(r) ? r : {}, id(l, { name: n, newValue: t(c, s, i) })) : typeof i < "u" && id(l, { name: n, newValue: i }));
      return l;
    };
  });

  // vendor/milkdown.js
  var FT = {};
  Nh(FT, {
    $prose: () => ke,
    Decoration: () => ye,
    DecorationSet: () => ae,
    Editor: () => my,
    Plugin: () => te,
    PluginKey: () => ne,
    TextSelection: () => j,
    callCommand: () => xy,
    clipboard: () => gh,
    commonmark: () => Qy,
    defaultValueCtx: () => es,
    editorViewCtx: () => Je,
    editorViewOptionsCtx: () => yr,
    getMarkdown: () => by,
    gfm: () => bx,
    history: () => Ix,
    insert: () => wy,
    insertHrCommand: () => ea,
    insertImageCommand: () => Zl,
    listener: () => dh,
    listenerCtx: () => ga,
    parserCtx: () => Ct,
    remarkPreserveEmptyLinePlugin: () => Di,
    remarkStringifyOptionsCtx: () => Dn,
    replaceAll: () => Cy,
    rootCtx: () => rs,
    serializerCtx: () => St,
    toggleEmphasisCommand: () => cs,
    toggleInlineCodeCommand: () => ps,
    toggleLinkCommand: () => Yl,
    toggleStrikethroughCommand: () => ws,
    toggleStrongCommand: () => hs,
    trailing: () => Vx,
    wrapInBlockquoteCommand: () => ms,
    wrapInBulletListCommand: () => xs,
    wrapInHeadingCommand: () => Dt
  });

  // node_modules/@milkdown/exception/lib/index.js
  var Xe = /* @__PURE__ */ (function(t) {
    return t.docTypeError = "docTypeError", t.contextNotFound = "contextNotFound", t.timerNotFound = "timerNotFound", t.ctxCallOutOfScope = "ctxCallOutOfScope", t.createNodeInParserFail = "createNodeInParserFail", t.stackOverFlow = "stackOverFlow", t.parserMatchError = "parserMatchError", t.serializerMatchError = "serializerMatchError", t.getAtomFromSchemaFail = "getAtomFromSchemaFail", t.expectDomTypeError = "expectDomTypeError", t.callCommandBeforeEditorView = "callCommandBeforeEditorView", t.missingRootElement = "missingRootElement", t.missingNodeInSchema = "missingNodeInSchema", t.missingMarkInSchema = "missingMarkInSchema", t.ctxNotBind = "ctxNotBind", t.missingYjsDoc = "missingYjsDoc", t.aiProviderError = "aiProviderError", t.aiBuildContextError = "aiBuildContextError", t;
  })({}), Ze = class extends Error {
    constructor(t, e, n) {
      super(e, n), this.name = "MilkdownError", this.code = t, n?.cause !== void 0 && (this.cause = n.cause);
    }
  }, ib = (t, e) => typeof e == "function" ? "[Function]" : e, Es = (t) => JSON.stringify(t, ib);
  function Ah(t) {
    return new Ze(Xe.docTypeError, `Doc type error, unsupported type: ${Es(t)}`);
  }
  function vh(t) {
    return new Ze(Xe.contextNotFound, `Context "${t}" not found, do you forget to inject it?`);
  }
  function Eh(t) {
    return new Ze(Xe.timerNotFound, `Timer "${t}" not found, do you forget to record it?`);
  }
  function Tr() {
    return new Ze(Xe.ctxCallOutOfScope, "Should not call a context out of the plugin.");
  }
  function Oh(t, e, n) {
    let r = `Cannot create node for ${"name" in t ? t.name : t}`, i = (s) => {
      if (s == null) return "null";
      if (Array.isArray(s)) return `[${s.map(i).join(", ")}]`;
      if (typeof s == "object")
        return "toJSON" in s && typeof s.toJSON == "function" ? JSON.stringify(s.toJSON()) : "spec" in s ? JSON.stringify(s.spec) : JSON.stringify(s);
      if (typeof s == "string" || typeof s == "number" || typeof s == "boolean") return JSON.stringify(s);
      if (typeof s == "function") return `[Function: ${s.name || "anonymous"}]`;
      try {
        return String(s);
      } catch {
        return "[Unserializable]";
      }
    }, o = [
      ["[Description]", r],
      ["[Attributes]", e],
      ["[Content]", (n ?? []).map((s) => s ? typeof s == "object" && "type" in s ? `${s}` : i(s) : "null")]
    ].reduce((s, [l, a]) => {
      let u = `${l}: ${i(a)}.`;
      return s.concat(u);
    }, []);
    return new Ze(Xe.createNodeInParserFail, o.join(`
`));
  }
  function xa() {
    return new Ze(Xe.stackOverFlow, "Stack over flow, cannot pop on an empty stack.");
  }
  function Rh(t) {
    return new Ze(Xe.parserMatchError, `Cannot match target parser for node: ${Es(t)}.`);
  }
  function Dh(t) {
    return new Ze(Xe.serializerMatchError, `Cannot match target serializer for node: ${Es(t)}.`);
  }
  function Ph(t, e) {
    return new Ze(Xe.getAtomFromSchemaFail, `Cannot get ${t}: ${e} from schema.`);
  }
  function et(t) {
    return new Ze(Xe.expectDomTypeError, `Expect to be a dom, but get: ${Es(t)}.`);
  }
  function Os() {
    return new Ze(Xe.callCommandBeforeEditorView, "You're trying to call a command before editor view initialized, make sure to get commandManager from ctx after editor view has been initialized");
  }
  function Lh(t) {
    return new Ze(Xe.missingNodeInSchema, `Missing node in schema, milkdown cannot find "${t}" in schema.`);
  }
  function zh(t) {
    return new Ze(Xe.missingMarkInSchema, `Missing mark in schema, milkdown cannot find "${t}" in schema.`);
  }

  // node_modules/@milkdown/ctx/lib/index.js
  var ba = class {
    constructor() {
      this.sliceMap = /* @__PURE__ */ new Map(), this.get = (t) => {
        let e = typeof t == "string" ? [...this.sliceMap.values()].find((n) => n.type.name === t) : this.sliceMap.get(t.id);
        if (!e) {
          let n = typeof t == "string" ? t : t.name;
          throw vh(n);
        }
        return e;
      }, this.remove = (t) => {
        let e = typeof t == "string" ? [...this.sliceMap.values()].find((n) => n.type.name === t) : this.sliceMap.get(t.id);
        e && this.sliceMap.delete(e.type.id);
      }, this.has = (t) => typeof t == "string" ? [...this.sliceMap.values()].some((e) => e.type.name === t) : this.sliceMap.has(t.id);
    }
  }, gt, Vt, Ar, Bh, ob = (Bh = class {
    constructor(t, e, n) {
      z(this, gt);
      z(this, Vt);
      z(this, Ar);
      v(this, gt, []), v(this, Ar, () => {
        b(this, gt).forEach((r) => r(b(this, Vt)));
      }), this.set = (r) => {
        v(this, Vt, r), b(this, Ar).call(this);
      }, this.get = () => b(this, Vt), this.update = (r) => {
        v(this, Vt, r(b(this, Vt))), b(this, Ar).call(this);
      }, this.type = n, v(this, Vt, e), t.set(n.id, this);
    }
    on(t) {
      return b(this, gt).push(t), () => {
        v(this, gt, b(this, gt).filter((e) => e !== t));
      };
    }
    once(t) {
      let e = this.on((n) => {
        t(n), e();
      });
      return e;
    }
    off(t) {
      v(this, gt, b(this, gt).filter((e) => e !== t));
    }
    offAll() {
      v(this, gt, []);
    }
  }, gt = new WeakMap(), Vt = new WeakMap(), Ar = new WeakMap(), Bh), sb = class {
    constructor(t, e) {
      this.id = /* @__PURE__ */ Symbol(`Context-${e}`), this.name = e, this._defaultValue = t, this._typeInfo = () => {
        throw Tr();
      };
    }
    create(t, e = this._defaultValue) {
      return new ob(t, e, this);
    }
  }, Q = (t, e) => new sb(t, e), Qi, Yi, Xi, Fn, vr, fn, Er, Or, Rr, Fh, lb = (Fh = class {
    constructor(t, e, n) {
      z(this, Qi);
      z(this, Yi);
      z(this, Xi);
      z(this, Fn);
      z(this, vr);
      z(this, fn);
      z(this, Er);
      z(this, Or);
      z(this, Rr);
      v(this, Fn, /* @__PURE__ */ new Set()), v(this, vr, /* @__PURE__ */ new Set()), v(this, fn, /* @__PURE__ */ new Map()), v(this, Er, /* @__PURE__ */ new Map()), this.read = () => ({
        metadata: b(this, Qi),
        injectedSlices: [...b(this, Fn)].map((r) => ({
          name: typeof r == "string" ? r : r.name,
          value: b(this, Or).call(this, r)
        })),
        consumedSlices: [...b(this, vr)].map((r) => ({
          name: typeof r == "string" ? r : r.name,
          value: b(this, Or).call(this, r)
        })),
        recordedTimers: [...b(this, fn)].map(([r, { duration: i }]) => ({
          name: r.name,
          duration: i,
          status: b(this, Rr).call(this, r)
        })),
        waitTimers: [...b(this, Er)].map(([r, { duration: i }]) => ({
          name: r.name,
          duration: i,
          status: b(this, Rr).call(this, r)
        }))
      }), this.onRecord = (r) => {
        b(this, fn).set(r, {
          start: Date.now(),
          duration: 0
        });
      }, this.onClear = (r) => {
        b(this, fn).delete(r);
      }, this.onDone = (r) => {
        let i = b(this, fn).get(r);
        i && (i.duration = Date.now() - i.start);
      }, this.onWait = (r, i) => {
        let o = Date.now();
        i.finally(() => {
          b(this, Er).set(r, { duration: Date.now() - o });
        }).catch(console.error);
      }, this.onInject = (r) => {
        b(this, Fn).add(r);
      }, this.onRemove = (r) => {
        b(this, Fn).delete(r);
      }, this.onUse = (r) => {
        b(this, vr).add(r);
      }, v(this, Or, (r) => b(this, Yi).get(r).get()), v(this, Rr, (r) => b(this, Xi).get(r).status), v(this, Yi, t), v(this, Xi, e), v(this, Qi, n);
    }
  }, Qi = new WeakMap(), Yi = new WeakMap(), Xi = new WeakMap(), Fn = new WeakMap(), vr = new WeakMap(), fn = new WeakMap(), Er = new WeakMap(), Or = new WeakMap(), Rr = new WeakMap(), Fh), jt, Ht, Zi, at, Dr, $h = (Dr = class {
    constructor(e, n, r) {
      z(this, jt);
      z(this, Ht);
      z(this, Zi);
      z(this, at);
      this.produce = (i) => i && Object.keys(i).length ? new Dr(b(this, jt), b(this, Ht), { ...i }) : this, this.inject = (i, o) => {
        let s = i.create(b(this, jt).sliceMap);
        return o != null && s.set(o), b(this, at)?.onInject(i), this;
      }, this.remove = (i) => (b(this, jt).remove(i), b(this, at)?.onRemove(i), this), this.record = (i) => (i.create(b(this, Ht).store), b(this, at)?.onRecord(i), this), this.clearTimer = (i) => (b(this, Ht).remove(i), b(this, at)?.onClear(i), this), this.isInjected = (i) => b(this, jt).has(i), this.isRecorded = (i) => b(this, Ht).has(i), this.use = (i) => (b(this, at)?.onUse(i), b(this, jt).get(i)), this.get = (i) => this.use(i).get(), this.set = (i, o) => this.use(i).set(o), this.update = (i, o) => this.use(i).update(o), this.timer = (i) => b(this, Ht).get(i), this.done = (i) => {
        this.timer(i).done(), b(this, at)?.onDone(i);
      }, this.wait = (i) => {
        let o = this.timer(i).start();
        return b(this, at)?.onWait(i, o), o;
      }, this.waitTimers = async (i) => {
        await Promise.all(this.get(i).map((o) => this.wait(o)));
      }, v(this, jt, e), v(this, Ht, n), v(this, Zi, r), r && v(this, at, new lb(e, n, r));
    }
    get meta() {
      return b(this, Zi);
    }
    get inspector() {
      return b(this, at);
    }
  }, jt = new WeakMap(), Ht = new WeakMap(), Zi = new WeakMap(), at = new WeakMap(), Dr), Vh = class {
    constructor() {
      this.store = /* @__PURE__ */ new Map(), this.get = (t) => {
        let e = this.store.get(t.id);
        if (!e) throw Eh(t.name);
        return e;
      }, this.remove = (t) => {
        this.store.delete(t.id);
      }, this.has = (t) => this.store.has(t.id);
    }
  }, Pr, hn, Lr, Wt, qt, zr, eo, _h, ab = (_h = class {
    constructor(t, e) {
      z(this, Pr);
      z(this, hn);
      z(this, Lr);
      z(this, Wt);
      z(this, qt);
      z(this, zr);
      z(this, eo);
      v(this, Pr, null), v(this, hn, null), v(this, Wt, "pending"), v(this, qt, null), this.start = () => (b(this, Pr) ?? v(this, Pr, new Promise((n, r) => {
        v(this, hn, (i) => {
          i instanceof CustomEvent && i.detail.id === b(this, Lr) && (v(this, Wt, "resolved"), b(this, zr).call(this), i.stopImmediatePropagation(), n());
        }), b(this, eo).call(this, () => {
          b(this, Wt) === "pending" && v(this, Wt, "rejected"), b(this, zr).call(this), r(/* @__PURE__ */ new Error(`Timing ${this.type.name} timeout.`));
        }), v(this, Wt, "pending"), addEventListener(this.type.name, b(this, hn));
      })), b(this, Pr)), this.done = () => {
        let n = new CustomEvent(this.type.name, { detail: { id: b(this, Lr) } });
        dispatchEvent(n);
      }, v(this, zr, () => {
        b(this, qt) !== null && (clearTimeout(b(this, qt)), v(this, qt, null)), b(this, hn) && removeEventListener(this.type.name, b(this, hn));
      }), v(this, eo, (n) => {
        v(this, qt, setTimeout(() => {
          v(this, qt, null), n();
        }, this.type.timeout));
      }), v(this, Lr, Symbol(e.name)), this.type = e, t.set(e.id, this);
    }
    get status() {
      return b(this, Wt);
    }
  }, Pr = new WeakMap(), hn = new WeakMap(), Lr = new WeakMap(), Wt = new WeakMap(), qt = new WeakMap(), zr = new WeakMap(), eo = new WeakMap(), _h), ub = class {
    constructor(t, e = 3e3) {
      this.create = (n) => new ab(n, this), this.id = /* @__PURE__ */ Symbol(`Timer-${t}`), this.name = t, this.timeout = e;
    }
  }, ut = (t, e = 3e3) => new ub(t, e);

  // node_modules/mdast-util-to-string/lib/index.js
  var cb = {};
  function Kt(t, e) {
    let n = e || cb, r = typeof n.includeImageAlt == "boolean" ? n.includeImageAlt : !0, i = typeof n.includeHtml == "boolean" ? n.includeHtml : !0;
    return Hh(t, r, i);
  }
  function Hh(t, e, n) {
    if (fb(t)) {
      if ("value" in t)
        return t.type === "html" && !n ? "" : t.value;
      if (e && "alt" in t && t.alt)
        return t.alt;
      if ("children" in t)
        return jh(t.children, e, n);
    }
    return Array.isArray(t) ? jh(t, e, n) : "";
  }
  function jh(t, e, n) {
    let r = [], i = -1;
    for (; ++i < t.length; )
      r[i] = Hh(t[i], e, n);
    return r.join("");
  }
  function fb(t) {
    return !!(t && typeof t == "object");
  }

  // node_modules/decode-named-character-reference/index.dom.js
  var Wh = document.createElement("i");
  function Br(t) {
    let e = "&" + t + ";";
    Wh.innerHTML = e;
    let n = Wh.textContent;
    return n.charCodeAt(n.length - 1) === 59 && t !== "semi" || n === e ? !1 : n;
  }

  // node_modules/micromark-util-chunked/index.js
  function xe(t, e, n, r) {
    let i = t.length, o = 0, s;
    if (e < 0 ? e = -e > i ? 0 : i + e : e = e > i ? i : e, n = n > 0 ? n : 0, r.length < 1e4)
      s = Array.from(r), s.unshift(e, n), t.splice(...s);
    else
      for (n && t.splice(e, n); o < r.length; )
        s = r.slice(o, o + 1e4), s.unshift(e, 0), t.splice(...s), o += 1e4, e += 1e4;
  }
  function Pe(t, e) {
    return t.length > 0 ? (xe(t, t.length, 0, e), t) : e;
  }

  // node_modules/micromark-util-combine-extensions/index.js
  var qh = {}.hasOwnProperty;
  function Rs(t) {
    let e = {}, n = -1;
    for (; ++n < t.length; )
      hb(e, t[n]);
    return e;
  }
  function hb(t, e) {
    let n;
    for (n in e) {
      let i = (qh.call(t, n) ? t[n] : void 0) || (t[n] = {}), o = e[n], s;
      if (o)
        for (s in o) {
          qh.call(i, s) || (i[s] = []);
          let l = o[s];
          pb(
            // @ts-expect-error Looks like a list.
            i[s],
            Array.isArray(l) ? l : l ? [l] : []
          );
        }
    }
  }
  function pb(t, e) {
    let n = -1, r = [];
    for (; ++n < e.length; )
      (e[n].add === "after" ? t : r).push(e[n]);
    xe(t, 0, 0, r);
  }

  // node_modules/micromark-util-decode-numeric-character-reference/index.js
  function Ds(t, e) {
    let n = Number.parseInt(t, e);
    return (
      // C0 except for HT, LF, FF, CR, space.
      n < 9 || n === 11 || n > 13 && n < 32 || // Control character (DEL) of C0, and C1 controls.
      n > 126 && n < 160 || // Lone high surrogates and low surrogates.
      n > 55295 && n < 57344 || // Noncharacters.
      n > 64975 && n < 65008 || /* eslint-disable no-bitwise */
      (n & 65535) === 65535 || (n & 65535) === 65534 || /* eslint-enable no-bitwise */
      // Out of range
      n > 1114111 ? "\uFFFD" : String.fromCodePoint(n)
    );
  }

  // node_modules/micromark-util-normalize-identifier/index.js
  function Ae(t) {
    return t.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
  }

  // node_modules/micromark-util-character/index.js
  var ce = dn(/[A-Za-z]/), fe = dn(/[\dA-Za-z]/), Kh = dn(/[#-'*+\--9=?A-Z^-~]/);
  function _n(t) {
    return (
      // Special whitespace codes (which have negative values), C0 and Control
      // character DEL
      t !== null && (t < 32 || t === 127)
    );
  }
  var to = dn(/\d/), Jh = dn(/[\dA-Fa-f]/), Ps = dn(/[!-/:-@[-`{-~]/);
  function D(t) {
    return t !== null && t < -2;
  }
  function Y(t) {
    return t !== null && (t < 0 || t === 32);
  }
  function F(t) {
    return t === -2 || t === -1 || t === 32;
  }
  var pn = dn(/\p{P}|\p{S}/u), At = dn(/\s/);
  function dn(t) {
    return e;
    function e(n) {
      return n !== null && n > -1 && t.test(String.fromCharCode(n));
    }
  }

  // node_modules/micromark-factory-space/index.js
  function V(t, e, n, r) {
    let i = r ? r - 1 : 1 / 0, o = 0;
    return s;
    function s(a) {
      return F(a) ? (t.enter(n), l(a)) : e(a);
    }
    function l(a) {
      return F(a) && o++ < i ? (t.consume(a), l) : (t.exit(n), e(a));
    }
  }
  function wa(t, e, n, r, i, o) {
    let s = 0;
    return l;
    function l(c) {
      return o > 0 && F(c) ? (t.enter(r), a(c)) : u(c);
    }
    function a(c) {
      return F(c) && s < o ? (t.consume(c), s++, a) : (t.exit(r), u(c));
    }
    function u(c) {
      return s >= i ? e(c) : n(c);
    }
  }

  // node_modules/micromark/lib/initialize/content.js
  var Uh = {
    tokenize: db
  };
  function db(t) {
    let e = t.attempt(this.parser.constructs.contentInitial, r, i), n;
    return e;
    function r(l) {
      if (l === null) {
        t.consume(l);
        return;
      }
      return t.enter("lineEnding"), t.consume(l), t.exit("lineEnding"), V(t, e, "linePrefix");
    }
    function i(l) {
      return t.enter("paragraph"), o(l);
    }
    function o(l) {
      let a = t.enter("chunkText", {
        contentType: "text",
        previous: n
      });
      return n && (n.next = a), n = a, s(l);
    }
    function s(l) {
      if (l === null) {
        t.exit("chunkText"), t.exit("paragraph"), t.consume(l);
        return;
      }
      return D(l) ? (t.consume(l), t.exit("chunkText"), o) : (t.consume(l), s);
    }
  }

  // node_modules/micromark-util-edit-map/index.js
  var Jt = class {
    /**
     * Create a new edit map.
     *
     * @returns
     *   New instance.
     */
    constructor() {
      this.index = /* @__PURE__ */ new Map(), this.map = [];
    }
    /**
     * Create an edit: a remove and/or add at a certain place.
     *
     * @param {number} index
     *   Index at which to apply the edit.
     * @param {number} remove
     *   Count of items to remove at the index.
     * @param {Array<Event>} add
     *   Items to add at the index.
     * @returns {undefined}
     *   Nothing.
     */
    add(e, n, r) {
      Gh(this, e, n, r, !1);
    }
    /**
     * Create an edit: but insert `add` before existing additions, instead of
     * after them.
     *
     * @param {number} index
     *   Index at which to apply the edit.
     * @param {number} remove
     *   Count of items to remove at the index.
     * @param {Array<Event>} add
     *   Items to add at the index.
     * @returns {undefined}
     *   Nothing.
     */
    addBefore(e, n, r) {
      Gh(this, e, n, r, !0);
    }
    /**
     * Done, change the events.
     *
     * @param {Array<Event>} events
     *   List of events to apply the edits to.
     * @returns {undefined}
     *   Nothing.
     */
    consume(e) {
      if (this.map.sort(function(o, s) {
        return o[0] - s[0];
      }), this.map.length === 0)
        return;
      let n = this.map.length, r = [];
      for (; n > 0; )
        n -= 1, r.push(e.slice(this.map[n][0] + this.map[n][1]), this.map[n][2]), e.length = this.map[n][0];
      r.push(e.slice()), e.length = 0;
      let i = r.pop();
      for (; i; ) {
        for (let o of i)
          e.push(o);
        i = r.pop();
      }
      this.map.length = 0, this.index.clear();
    }
  };
  function Gh(t, e, n, r, i) {
    if (n === 0 && r.length === 0)
      return;
    let o = t.index.get(e);
    if (o) {
      o[1] += n, i ? (r.push(...o[2]), o[2] = r) : o[2].push(...r);
      return;
    }
    let s = [e, n, r];
    t.map.push(s), t.index.set(e, s);
  }

  // node_modules/micromark/lib/initialize/document.js
  var Yh = {
    tokenize: mb
  }, Qh = {
    tokenize: gb
  };
  function mb(t) {
    let e = this, n = [], r = 0, i, o, s;
    return l;
    function l(w) {
      if (r < n.length) {
        let T = n[r];
        return e.containerState = T[1], t.attempt(T[0].continuation, a, u)(w);
      }
      return u(w);
    }
    function a(w) {
      if (r++, e.containerState._closeFlow) {
        e.containerState._closeFlow = void 0, i && M();
        let T = e.events.length, R = T, C;
        for (; R--; )
          if (e.events[R][0] === "exit" && e.events[R][1].type === "chunkFlow") {
            C = e.events[R][1].end;
            break;
          }
        g(r);
        let L = T;
        for (; L < e.events.length; )
          e.events[L][1].end = {
            ...C
          }, L++;
        let P = new Jt();
        return P.add(R + 1, 0, e.events.slice(T)), P.add(T, L - T, []), P.consume(e.events), u(w);
      }
      return l(w);
    }
    function u(w) {
      if (r === n.length) {
        if (!i)
          return h(w);
        if (i.currentConstruct && i.currentConstruct.concrete)
          return d(w);
        e.interrupt = !!(i.currentConstruct && !i._gfmTableDynamicInterruptHack);
      }
      return e.containerState = {}, t.check(Qh, c, f)(w);
    }
    function c(w) {
      return i && M(), g(r), h(w);
    }
    function f(w) {
      return e.parser.lazy[e.now().line] = r !== n.length, s = e.now().offset, d(w);
    }
    function h(w) {
      return e.containerState = {}, t.attempt(Qh, p, d)(w);
    }
    function p(w) {
      return r++, n.push([e.currentConstruct, e.containerState]), h(w);
    }
    function d(w) {
      if (w === null) {
        i && M(), g(0), t.consume(w);
        return;
      }
      return i = i || e.parser.flow(e.now()), t.enter("chunkFlow", {
        _tokenizer: i,
        contentType: "flow",
        previous: o
      }), m(w);
    }
    function m(w) {
      if (w === null) {
        y(t.exit("chunkFlow"), !0), g(0), t.consume(w);
        return;
      }
      return D(w) ? (t.consume(w), y(t.exit("chunkFlow")), r = 0, e.interrupt = void 0, l) : (t.consume(w), m);
    }
    function y(w, T) {
      let R = e.sliceStream(w);
      if (T && R.push(null), w.previous = o, o && (o.next = w), o = w, i.defineSkip(w.start), i.write(R), e.parser.lazy[w.start.line]) {
        let C = i.events.length;
        for (; C--; )
          if (
            // The token starts before the line ending\u2026
            i.events[C][1].start.offset < s && // \u2026and either is not ended yet\u2026
            (!i.events[C][1].end || // \u2026or ends after it.
            i.events[C][1].end.offset > s)
          )
            return;
        let L = e.events.length, P = L, K, S;
        for (; P--; )
          if (e.events[P][0] === "exit" && e.events[P][1].type === "chunkFlow") {
            if (K) {
              S = e.events[P][1].end;
              break;
            }
            K = !0;
          }
        for (g(r), C = L; C < e.events.length; )
          e.events[C][1].end = {
            ...S
          }, C++;
        let ie = new Jt();
        ie.add(P + 1, 0, e.events.slice(L)), ie.add(L, C - L, []), ie.consume(e.events);
      }
    }
    function g(w) {
      let T = n.length;
      for (; T-- > w; ) {
        let R = n[T];
        e.containerState = R[1], R[0].exit.call(e, t);
      }
      n.length = w;
    }
    function M() {
      i.write([null]), o = void 0, i = void 0, e.containerState._closeFlow = void 0;
    }
  }
  function gb(t, e, n) {
    return V(t, t.attempt(this.parser.constructs.document, e, n), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
  }

  // node_modules/micromark-util-classify-character/index.js
  function Le(t) {
    if (t === null || Y(t) || At(t))
      return 1;
    if (pn(t))
      return 2;
  }

  // node_modules/micromark-util-resolve-all/index.js
  function mn(t, e, n) {
    let r = [], i = -1;
    for (; ++i < t.length; ) {
      let o = t[i].resolveAll;
      o && !r.includes(o) && (e = o(e, n), r.push(o));
    }
    return e;
  }

  // node_modules/micromark-core-commonmark/lib/attention.js
  var no = {
    name: "attention",
    resolveAll: yb,
    tokenize: kb
  };
  function yb(t, e) {
    let n = -1, r;
    for (; ++n < t.length; )
      if (t[n][0] === "enter" && t[n][1].type === "attentionSequence" && t[n][1]._close) {
        let i = n;
        for (; i--; )
          if (t[i][0] === "exit" && t[i][1].type === "attentionSequence" && t[i][1]._open && // If the markers are the same:
          e.sliceSerialize(t[i][1]).charCodeAt(0) === e.sliceSerialize(t[n][1]).charCodeAt(0)) {
            if ((t[i][1]._close || t[n][1]._open) && (t[n][1].end.offset - t[n][1].start.offset) % 3 && !((t[i][1].end.offset - t[i][1].start.offset + t[n][1].end.offset - t[n][1].start.offset) % 3))
              continue;
            let o = t[i][1].end.offset - t[i][1].start.offset > 1 && t[n][1].end.offset - t[n][1].start.offset > 1 ? 2 : 1, s = {
              ...t[i][1].end
            }, l = {
              ...t[n][1].start
            };
            Xh(s, -o), Xh(l, o);
            let a = {
              type: o > 1 ? "strongSequence" : "emphasisSequence",
              start: s,
              end: {
                ...t[i][1].end
              }
            }, u = {
              type: o > 1 ? "strongSequence" : "emphasisSequence",
              start: {
                ...t[n][1].start
              },
              end: l
            }, c = {
              type: o > 1 ? "strongText" : "emphasisText",
              start: {
                ...t[i][1].end
              },
              end: {
                ...t[n][1].start
              }
            }, f = {
              type: o > 1 ? "strong" : "emphasis",
              start: {
                ...a.start
              },
              end: {
                ...u.end
              }
            };
            t[i][1].end = {
              ...a.start
            }, t[n][1].start = {
              ...u.end
            }, r = [], t[i][1].end.offset - t[i][1].start.offset && (r = Pe(r, [["enter", t[i][1], e], ["exit", t[i][1], e]])), r = Pe(r, [["enter", f, e], ["enter", a, e], ["exit", a, e], ["enter", c, e]]), r = Pe(r, mn(e.parser.constructs.insideSpan.null, t.slice(i + 1, n), e)), r = Pe(r, [["exit", c, e], ["enter", u, e], ["exit", u, e], ["exit", f, e]]);
            let h = 0;
            t[n][1].end.offset - t[n][1].start.offset && (h = 2, r = Pe(r, [["enter", t[n][1], e], ["exit", t[n][1], e]])), xe(t, i - 1, n - i + 3, r), n = i + r.length - h - 2;
            break;
          }
      }
    for (n = -1; ++n < t.length; )
      t[n][1].type === "attentionSequence" && (t[n][1].type = "data");
    return t;
  }
  function kb(t, e) {
    let n = this.parser.constructs.attentionMarkers.null, r = this.previous, i = Le(r), o;
    return s;
    function s(a) {
      return o = a, t.enter("attentionSequence"), l(a);
    }
    function l(a) {
      if (a === o)
        return t.consume(a), l;
      let u = t.exit("attentionSequence"), c = Le(a), f = !c || c === 2 && i || n.includes(a) && a !== 42 && a !== 95, h = !i || i === 2 && c || n.includes(r) && r !== 42 && r !== 95;
      return u._open = !!(o === 42 ? f : f && (i || !h)), u._close = !!(o === 42 ? h : h && (c || !f)), e(a);
    }
  }
  function Xh(t, e) {
    t.column += e, t.offset += e, t._bufferIndex += e;
  }

  // node_modules/micromark-core-commonmark/lib/autolink.js
  var Ca = {
    name: "autolink",
    tokenize: xb
  };
  function xb(t, e, n) {
    let r = 0;
    return i;
    function i(p) {
      return t.enter("autolink"), t.enter("autolinkMarker"), t.consume(p), t.exit("autolinkMarker"), t.enter("autolinkProtocol"), o;
    }
    function o(p) {
      return ce(p) ? (t.consume(p), s) : p === 64 ? n(p) : u(p);
    }
    function s(p) {
      return p === 43 || p === 45 || p === 46 || fe(p) ? (r = 1, l(p)) : u(p);
    }
    function l(p) {
      return p === 58 ? (t.consume(p), r = 0, a) : (p === 43 || p === 45 || p === 46 || fe(p)) && r++ < 32 ? (t.consume(p), l) : (r = 0, u(p));
    }
    function a(p) {
      return p === 62 ? (t.exit("autolinkProtocol"), t.enter("autolinkMarker"), t.consume(p), t.exit("autolinkMarker"), t.exit("autolink"), e) : p === null || p === 32 || p === 60 || _n(p) ? n(p) : (t.consume(p), a);
    }
    function u(p) {
      return p === 64 ? (t.consume(p), c) : Kh(p) ? (t.consume(p), u) : n(p);
    }
    function c(p) {
      return fe(p) ? f(p) : n(p);
    }
    function f(p) {
      return p === 46 ? (t.consume(p), r = 0, c) : p === 62 ? (t.exit("autolinkProtocol").type = "autolinkEmail", t.enter("autolinkMarker"), t.consume(p), t.exit("autolinkMarker"), t.exit("autolink"), e) : h(p);
    }
    function h(p) {
      if ((p === 45 || fe(p)) && r++ < 63) {
        let d = p === 45 ? h : f;
        return t.consume(p), d;
      }
      return n(p);
    }
  }

  // node_modules/micromark-core-commonmark/lib/blank-line.js
  var vt = {
    partial: !0,
    tokenize: bb
  };
  function bb(t, e, n) {
    return r;
    function r(o) {
      return F(o) ? V(t, i, "linePrefix")(o) : i(o);
    }
    function i(o) {
      return o === null || D(o) ? e(o) : n(o);
    }
  }

  // node_modules/micromark-core-commonmark/lib/block-quote.js
  var Ls = {
    continuation: {
      tokenize: Cb
    },
    exit: Sb,
    name: "blockQuote",
    tokenize: wb
  };
  function wb(t, e, n) {
    let r = this;
    return i;
    function i(s) {
      if (s === 62) {
        let l = r.containerState;
        return l.open || (t.enter("blockQuote", {
          _container: !0
        }), l.open = !0), t.enter("blockQuotePrefix"), t.enter("blockQuoteMarker"), t.consume(s), t.exit("blockQuoteMarker"), o;
      }
      return n(s);
    }
    function o(s) {
      return F(s) ? (t.enter("blockQuotePrefixWhitespace"), t.consume(s), t.exit("blockQuotePrefixWhitespace"), t.exit("blockQuotePrefix"), e) : (t.exit("blockQuotePrefix"), e(s));
    }
  }
  function Cb(t, e, n) {
    let r = this;
    return i;
    function i(s) {
      return F(s) ? V(t, o, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(s) : o(s);
    }
    function o(s) {
      return t.attempt(Ls, e, n)(s);
    }
  }
  function Sb(t) {
    t.exit("blockQuote");
  }

  // node_modules/micromark-core-commonmark/lib/character-escape.js
  var zs = {
    name: "characterEscape",
    tokenize: Mb
  };
  function Mb(t, e, n) {
    return r;
    function r(o) {
      return t.enter("characterEscape"), t.enter("escapeMarker"), t.consume(o), t.exit("escapeMarker"), i;
    }
    function i(o) {
      return Ps(o) ? (t.enter("characterEscapeValue"), t.consume(o), t.exit("characterEscapeValue"), t.exit("characterEscape"), e) : n(o);
    }
  }

  // node_modules/micromark-core-commonmark/lib/character-reference.js
  var Bs = {
    name: "characterReference",
    tokenize: Nb
  };
  function Nb(t, e, n) {
    let r = this, i = 0, o, s;
    return l;
    function l(f) {
      return t.enter("characterReference"), t.enter("characterReferenceMarker"), t.consume(f), t.exit("characterReferenceMarker"), a;
    }
    function a(f) {
      return f === 35 ? (t.enter("characterReferenceMarkerNumeric"), t.consume(f), t.exit("characterReferenceMarkerNumeric"), u) : (t.enter("characterReferenceValue"), o = 31, s = fe, c(f));
    }
    function u(f) {
      return f === 88 || f === 120 ? (t.enter("characterReferenceMarkerHexadecimal"), t.consume(f), t.exit("characterReferenceMarkerHexadecimal"), t.enter("characterReferenceValue"), o = 6, s = Jh, c) : (t.enter("characterReferenceValue"), o = 7, s = to, c(f));
    }
    function c(f) {
      if (f === 59 && i) {
        let h = t.exit("characterReferenceValue");
        return s === fe && !Br(r.sliceSerialize(h)) ? n(f) : (t.enter("characterReferenceMarker"), t.consume(f), t.exit("characterReferenceMarker"), t.exit("characterReference"), e);
      }
      return s(f) && i++ < o ? (t.consume(f), c) : n(f);
    }
  }

  // node_modules/micromark-core-commonmark/lib/partial-non-lazy-continuation.js
  var ro = {
    partial: !0,
    tokenize: Ib
  };
  function Ib(t, e, n) {
    let r = this;
    return i;
    function i(s) {
      return s === null ? n(s) : (t.enter("lineEnding"), t.consume(s), t.exit("lineEnding"), o);
    }
    function o(s) {
      return r.parser.lazy[r.now().line] ? n(s) : e(s);
    }
  }

  // node_modules/micromark-core-commonmark/lib/code-fenced.js
  var Fs = {
    concrete: !0,
    name: "codeFenced",
    tokenize: Tb
  };
  function Tb(t, e, n) {
    let r = this, i = {
      partial: !0,
      tokenize: R
    }, o = 0, s = 0, l;
    return a;
    function a(C) {
      return u(C);
    }
    function u(C) {
      let L = r.events[r.events.length - 1];
      return o = L && L[1].type === "linePrefix" ? L[2].sliceSerialize(L[1], !0).length : 0, l = C, t.enter("codeFenced"), t.enter("codeFencedFence"), t.enter("codeFencedFenceSequence"), c(C);
    }
    function c(C) {
      return C === l ? (s++, t.consume(C), c) : s < 3 ? n(C) : (t.exit("codeFencedFenceSequence"), F(C) ? V(t, f, "whitespace")(C) : f(C));
    }
    function f(C) {
      return C === null || D(C) ? (t.exit("codeFencedFence"), r.interrupt ? e(C) : t.check(ro, m, T)(C)) : (t.enter("codeFencedFenceInfo"), t.enter("chunkString", {
        contentType: "string"
      }), h(C));
    }
    function h(C) {
      return C === null || D(C) ? (t.exit("chunkString"), t.exit("codeFencedFenceInfo"), f(C)) : F(C) ? (t.exit("chunkString"), t.exit("codeFencedFenceInfo"), V(t, p, "whitespace")(C)) : C === 96 && C === l ? n(C) : (t.consume(C), h);
    }
    function p(C) {
      return C === null || D(C) ? f(C) : (t.enter("codeFencedFenceMeta"), t.enter("chunkString", {
        contentType: "string"
      }), d(C));
    }
    function d(C) {
      return C === null || D(C) ? (t.exit("chunkString"), t.exit("codeFencedFenceMeta"), f(C)) : C === 96 && C === l ? n(C) : (t.consume(C), d);
    }
    function m(C) {
      return t.attempt(i, T, y)(C);
    }
    function y(C) {
      return t.enter("lineEnding"), t.consume(C), t.exit("lineEnding"), g;
    }
    function g(C) {
      return o > 0 && F(C) ? V(t, M, "linePrefix", o + 1)(C) : M(C);
    }
    function M(C) {
      return C === null || D(C) ? t.check(ro, m, T)(C) : (t.enter("codeFlowValue"), w(C));
    }
    function w(C) {
      return C === null || D(C) ? (t.exit("codeFlowValue"), M(C)) : (t.consume(C), w);
    }
    function T(C) {
      return t.exit("codeFenced"), e(C);
    }
    function R(C, L, P) {
      let K = 0;
      return S;
      function S(G) {
        return C.enter("lineEnding"), C.consume(G), C.exit("lineEnding"), ie;
      }
      function ie(G) {
        return C.enter("codeFencedFence"), F(G) ? V(C, oe, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(G) : oe(G);
      }
      function oe(G) {
        return G === l ? (C.enter("codeFencedFenceSequence"), B(G)) : P(G);
      }
      function B(G) {
        return G === l ? (K++, C.consume(G), B) : K >= s ? (C.exit("codeFencedFenceSequence"), F(G) ? V(C, X, "whitespace")(G) : X(G)) : P(G);
      }
      function X(G) {
        return G === null || D(G) ? (C.exit("codeFencedFence"), L(G)) : P(G);
      }
    }
  }

  // node_modules/micromark-core-commonmark/lib/code-indented.js
  var io = {
    name: "codeIndented",
    tokenize: vb
  }, Ab = {
    partial: !0,
    tokenize: Eb
  };
  function vb(t, e, n) {
    return r;
    function r(l) {
      return t.enter("codeIndented"), wa(t, i, n, "linePrefix", 4, 4)(l);
    }
    function i(l) {
      return l === null ? s(l) : D(l) ? t.attempt(Ab, i, s)(l) : (t.enter("codeFlowValue"), o(l));
    }
    function o(l) {
      return l === null || D(l) ? (t.exit("codeFlowValue"), i(l)) : (t.consume(l), o);
    }
    function s(l) {
      return t.exit("codeIndented"), e(l);
    }
  }
  function Eb(t, e, n) {
    let r = this;
    return i;
    function i(s) {
      return r.parser.lazy[r.now().line] ? n(s) : D(s) ? (t.enter("lineEnding"), t.consume(s), t.exit("lineEnding"), i) : wa(t, e, o, "linePrefix", 4, 4)(s);
    }
    function o(s) {
      return D(s) ? i(s) : n(s);
    }
  }

  // node_modules/micromark-core-commonmark/lib/code-text.js
  var Sa = {
    name: "codeText",
    previous: Rb,
    resolve: Ob,
    tokenize: Db
  };
  function Ob(t) {
    let e = t.length - 4, n = 3, r, i;
    if ((t[n][1].type === "lineEnding" || t[n][1].type === "space") && (t[e][1].type === "lineEnding" || t[e][1].type === "space")) {
      for (r = n; ++r < e; )
        if (t[r][1].type === "codeTextData") {
          t[n][1].type = "codeTextPadding", t[e][1].type = "codeTextPadding", n += 2, e -= 2;
          break;
        }
    }
    for (r = n - 1, e++; ++r <= e; )
      i === void 0 ? r !== e && t[r][1].type !== "lineEnding" && (i = r) : (r === e || t[r][1].type === "lineEnding") && (t[i][1].type = "codeTextData", r !== i + 2 && (t[i][1].end = t[r - 1][1].end, t.splice(i + 2, r - i - 2), e -= r - i - 2, r = i + 2), i = void 0);
    return t;
  }
  function Rb(t) {
    return t !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
  }
  function Db(t, e, n) {
    let r = this, i = 0, o, s;
    return l;
    function l(h) {
      return t.enter("codeText"), t.enter("codeTextSequence"), a(h);
    }
    function a(h) {
      return h === 96 ? (t.consume(h), i++, a) : (t.exit("codeTextSequence"), u(h));
    }
    function u(h) {
      return h === null ? n(h) : h === 32 ? (t.enter("space"), t.consume(h), t.exit("space"), u) : h === 96 ? (s = t.enter("codeTextSequence"), o = 0, f(h)) : D(h) ? (t.enter("lineEnding"), t.consume(h), t.exit("lineEnding"), u) : (t.enter("codeTextData"), c(h));
    }
    function c(h) {
      return h === null || h === 32 || h === 96 || D(h) ? (t.exit("codeTextData"), u(h)) : (t.consume(h), c);
    }
    function f(h) {
      return h === 96 ? (t.consume(h), o++, f) : o === i ? (t.exit("codeTextSequence"), t.exit("codeText"), e(h)) : (s.type = "codeTextData", c(h));
    }
  }

  // node_modules/micromark-util-subtokenize/lib/splice-buffer.js
  var _s = class {
    /**
     * @param {ReadonlyArray<T> | null | undefined} [initial]
     *   Initial items (optional).
     * @returns
     *   Splice buffer.
     */
    constructor(e) {
      this.left = e ? [...e] : [], this.right = [];
    }
    /**
     * Array access;
     * does not move the cursor.
     *
     * @param {number} index
     *   Index.
     * @return {T}
     *   Item.
     */
    get(e) {
      if (e < 0 || e >= this.left.length + this.right.length)
        throw new RangeError("Cannot access index `" + e + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
      return e < this.left.length ? this.left[e] : this.right[this.right.length - e + this.left.length - 1];
    }
    /**
     * The length of the splice buffer, one greater than the largest index in the
     * array.
     */
    get length() {
      return this.left.length + this.right.length;
    }
    /**
     * Remove and return `list[0]`;
     * moves the cursor to `0`.
     *
     * @returns {T | undefined}
     *   Item, optional.
     */
    shift() {
      return this.setCursor(0), this.right.pop();
    }
    /**
     * Slice the buffer to get an array;
     * does not move the cursor.
     *
     * @param {number} start
     *   Start.
     * @param {number | null | undefined} [end]
     *   End (optional).
     * @returns {Array<T>}
     *   Array of items.
     */
    slice(e, n) {
      let r = n ?? Number.POSITIVE_INFINITY;
      return r < this.left.length ? this.left.slice(e, r) : e > this.left.length ? this.right.slice(this.right.length - r + this.left.length, this.right.length - e + this.left.length).reverse() : this.left.slice(e).concat(this.right.slice(this.right.length - r + this.left.length).reverse());
    }
    /**
     * Mimics the behavior of Array.prototype.splice() except for the change of
     * interface necessary to avoid segfaults when patching in very large arrays.
     *
     * This operation moves cursor is moved to `start` and results in the cursor
     * placed after any inserted items.
     *
     * @param {number} start
     *   Start;
     *   zero-based index at which to start changing the array;
     *   negative numbers count backwards from the end of the array and values
     *   that are out-of bounds are clamped to the appropriate end of the array.
     * @param {number | null | undefined} [deleteCount=0]
     *   Delete count (default: `0`);
     *   maximum number of elements to delete, starting from start.
     * @param {Array<T> | null | undefined} [items=[]]
     *   Items to include in place of the deleted items (default: `[]`).
     * @return {Array<T>}
     *   Any removed items.
     */
    splice(e, n, r) {
      let i = n || 0;
      this.setCursor(Math.trunc(e));
      let o = this.right.splice(this.right.length - i, Number.POSITIVE_INFINITY);
      return r && oo(this.left, r), o.reverse();
    }
    /**
     * Remove and return the highest-numbered item in the array, so
     * `list[list.length - 1]`;
     * Moves the cursor to `length`.
     *
     * @returns {T | undefined}
     *   Item, optional.
     */
    pop() {
      return this.setCursor(Number.POSITIVE_INFINITY), this.left.pop();
    }
    /**
     * Inserts a single item to the high-numbered side of the array;
     * moves the cursor to `length`.
     *
     * @param {T} item
     *   Item.
     * @returns {undefined}
     *   Nothing.
     */
    push(e) {
      this.setCursor(Number.POSITIVE_INFINITY), this.left.push(e);
    }
    /**
     * Inserts many items to the high-numbered side of the array.
     * Moves the cursor to `length`.
     *
     * @param {Array<T>} items
     *   Items.
     * @returns {undefined}
     *   Nothing.
     */
    pushMany(e) {
      this.setCursor(Number.POSITIVE_INFINITY), oo(this.left, e);
    }
    /**
     * Inserts a single item to the low-numbered side of the array;
     * Moves the cursor to `0`.
     *
     * @param {T} item
     *   Item.
     * @returns {undefined}
     *   Nothing.
     */
    unshift(e) {
      this.setCursor(0), this.right.push(e);
    }
    /**
     * Inserts many items to the low-numbered side of the array;
     * moves the cursor to `0`.
     *
     * @param {Array<T>} items
     *   Items.
     * @returns {undefined}
     *   Nothing.
     */
    unshiftMany(e) {
      this.setCursor(0), oo(this.right, e.reverse());
    }
    /**
     * Move the cursor to a specific position in the array. Requires
     * time proportional to the distance moved.
     *
     * If `n < 0`, the cursor will end up at the beginning.
     * If `n > length`, the cursor will end up at the end.
     *
     * @param {number} n
     *   Position.
     * @return {undefined}
     *   Nothing.
     */
    setCursor(e) {
      if (!(e === this.left.length || e > this.left.length && this.right.length === 0 || e < 0 && this.left.length === 0))
        if (e < this.left.length) {
          let n = this.left.splice(e, Number.POSITIVE_INFINITY);
          oo(this.right, n.reverse());
        } else {
          let n = this.right.splice(this.left.length + this.right.length - e, Number.POSITIVE_INFINITY);
          oo(this.left, n.reverse());
        }
    }
  };
  function oo(t, e) {
    let n = 0;
    if (e.length < 1e4)
      t.push(...e);
    else
      for (; n < e.length; )
        t.push(...e.slice(n, n + 1e4)), n += 1e4;
  }

  // node_modules/micromark-util-subtokenize/index.js
  function $s(t) {
    let e = {}, n = -1, r, i, o, s, l, a, u, c = new _s(t);
    for (; ++n < c.length; ) {
      for (; n in e; )
        n = e[n];
      if (r = c.get(n), n && r[1].type === "chunkFlow" && c.get(n - 1)[1].type === "listItemPrefix" && (a = r[1]._tokenizer.events, o = 0, o < a.length && a[o][1].type === "lineEndingBlank" && (o += 2), o < a.length && a[o][1].type === "content"))
        for (; ++o < a.length && a[o][1].type !== "content"; )
          a[o][1].type === "chunkText" && (a[o][1]._isInFirstContentOfListItem = !0, o++);
      if (r[0] === "enter")
        r[1].contentType && (Object.assign(e, Pb(c, n)), n = e[n], u = !0);
      else if (r[1]._container) {
        for (o = n, i = void 0; o--; )
          if (s = c.get(o), s[1].type === "lineEnding" || s[1].type === "lineEndingBlank")
            s[0] === "enter" && (i && (c.get(i)[1].type = "lineEndingBlank"), s[1].type = "lineEnding", i = o);
          else if (!(s[1].type === "linePrefix" || s[1].type === "listItemIndent"))
            break;
        i && (r[1].end = {
          ...c.get(i)[1].start
        }, l = c.slice(i, n), l.unshift(r), c.splice(i, n - i + 1, l));
      }
    }
    return xe(t, 0, Number.POSITIVE_INFINITY, c.slice(0)), !u;
  }
  function Pb(t, e) {
    let n = t.get(e)[1], r = t.get(e)[2], i = e - 1, o = [], s = n._tokenizer;
    s || (s = r.parser[n.contentType](n.start), n._contentTypeTextTrailing && (s._contentTypeTextTrailing = !0));
    let l = s.events, a = [], u = {}, c, f, h = -1, p = n, d = 0, m = 0, y = [m];
    for (; p; ) {
      for (; t.get(++i)[1] !== p; )
        ;
      o.push(i), p._tokenizer || (c = r.sliceStream(p), p.next || c.push(null), f && s.defineSkip(p.start), p._isInFirstContentOfListItem && (s._gfmTasklistFirstContentOfListItem = !0), s.write(c), p._isInFirstContentOfListItem && (s._gfmTasklistFirstContentOfListItem = void 0)), f = p, p = p.next;
    }
    for (p = n; ++h < l.length; )
      // Find a void token that includes a break.
      l[h][0] === "exit" && l[h - 1][0] === "enter" && l[h][1].type === l[h - 1][1].type && l[h][1].start.line !== l[h][1].end.line && (m = h + 1, y.push(m), p._tokenizer = void 0, p.previous = void 0, p = p.next);
    for (s.events = [], p ? (p._tokenizer = void 0, p.previous = void 0) : y.pop(), h = y.length; h--; ) {
      let g = l.slice(y[h], y[h + 1]), M = o.pop();
      a.push([M, M + g.length - 1]), t.splice(M, 2, g);
    }
    for (a.reverse(), h = -1; ++h < a.length; )
      u[d + a[h][0]] = d + a[h][1], d += a[h][1] - a[h][0] - 1;
    return u;
  }

  // node_modules/micromark-core-commonmark/lib/content.js
  var Ma = {
    resolve: zb,
    tokenize: Bb
  }, Lb = {
    partial: !0,
    tokenize: Fb
  };
  function zb(t) {
    return $s(t), t;
  }
  function Bb(t, e) {
    let n;
    return r;
    function r(l) {
      return t.enter("content"), n = t.enter("chunkContent", {
        contentType: "content"
      }), i(l);
    }
    function i(l) {
      return l === null ? o(l) : D(l) ? t.check(Lb, s, o)(l) : (t.consume(l), i);
    }
    function o(l) {
      return t.exit("chunkContent"), t.exit("content"), e(l);
    }
    function s(l) {
      return t.consume(l), t.exit("chunkContent"), n.next = t.enter("chunkContent", {
        contentType: "content",
        previous: n
      }), n = n.next, i;
    }
  }
  function Fb(t, e, n) {
    let r = this;
    return i;
    function i(s) {
      return t.exit("chunkContent"), t.enter("lineEnding"), t.consume(s), t.exit("lineEnding"), V(t, o, "linePrefix");
    }
    function o(s) {
      if (s === null || D(s))
        return n(s);
      let l = r.events[r.events.length - 1];
      return !r.parser.constructs.disable.null.includes("codeIndented") && l && l[1].type === "linePrefix" && l[2].sliceSerialize(l[1], !0).length >= 4 ? e(s) : t.interrupt(r.parser.constructs.flow, n, e)(s);
    }
  }

  // node_modules/micromark-factory-destination/index.js
  function Vs(t, e, n, r, i, o, s, l, a) {
    let u = a || Number.POSITIVE_INFINITY, c = 0;
    return f;
    function f(g) {
      return g === 60 ? (t.enter(r), t.enter(i), t.enter(o), t.consume(g), t.exit(o), h) : g === null || g === 32 || g === 41 || _n(g) ? n(g) : (t.enter(r), t.enter(s), t.enter(l), t.enter("chunkString", {
        contentType: "string"
      }), m(g));
    }
    function h(g) {
      return g === 62 ? (t.enter(o), t.consume(g), t.exit(o), t.exit(i), t.exit(r), e) : (t.enter(l), t.enter("chunkString", {
        contentType: "string"
      }), p(g));
    }
    function p(g) {
      return g === 62 ? (t.exit("chunkString"), t.exit(l), h(g)) : g === null || g === 60 || D(g) ? n(g) : (t.consume(g), g === 92 ? d : p);
    }
    function d(g) {
      return g === 60 || g === 62 || g === 92 ? (t.consume(g), p) : p(g);
    }
    function m(g) {
      return !c && (g === null || g === 41 || Y(g)) ? (t.exit("chunkString"), t.exit(l), t.exit(s), t.exit(r), e(g)) : c < u && g === 40 ? (t.consume(g), c++, m) : g === 41 ? (t.consume(g), c--, m) : g === null || g === 32 || g === 40 || _n(g) ? n(g) : (t.consume(g), g === 92 ? y : m);
    }
    function y(g) {
      return g === 40 || g === 41 || g === 92 ? (t.consume(g), m) : m(g);
    }
  }

  // node_modules/micromark-factory-label/index.js
  function js(t, e, n, r, i, o) {
    let s = this, l = 0, a;
    return u;
    function u(p) {
      return t.enter(r), t.enter(i), t.consume(p), t.exit(i), t.enter(o), c;
    }
    function c(p) {
      return l > 999 || p === null || p === 91 || p === 93 && !a || // To do: remove in the future once we\u2019ve switched from
      // `micromark-extension-footnote` to `micromark-extension-gfm-footnote`,
      // which doesn\u2019t need this.
      // Hidden footnotes hook.
      /* c8 ignore next 3 */
      p === 94 && !l && "_hiddenFootnoteSupport" in s.parser.constructs ? n(p) : p === 93 ? (t.exit(o), t.enter(i), t.consume(p), t.exit(i), t.exit(r), e) : D(p) ? (t.enter("lineEnding"), t.consume(p), t.exit("lineEnding"), c) : (t.enter("chunkString", {
        contentType: "string"
      }), f(p));
    }
    function f(p) {
      return p === null || p === 91 || p === 93 || D(p) || l++ > 999 ? (t.exit("chunkString"), c(p)) : (t.consume(p), a || (a = !F(p)), p === 92 ? h : f);
    }
    function h(p) {
      return p === 91 || p === 92 || p === 93 ? (t.consume(p), l++, f) : f(p);
    }
  }

  // node_modules/micromark-factory-title/index.js
  function Hs(t, e, n, r, i, o) {
    let s;
    return l;
    function l(h) {
      return h === 34 || h === 39 || h === 40 ? (t.enter(r), t.enter(i), t.consume(h), t.exit(i), s = h === 40 ? 41 : h, a) : n(h);
    }
    function a(h) {
      return h === s ? (t.enter(i), t.consume(h), t.exit(i), t.exit(r), e) : (t.enter(o), u(h));
    }
    function u(h) {
      return h === s ? (t.exit(o), a(s)) : h === null ? n(h) : D(h) ? (t.enter("lineEnding"), t.consume(h), t.exit("lineEnding"), V(t, u, "linePrefix")) : (t.enter("chunkString", {
        contentType: "string"
      }), c(h));
    }
    function c(h) {
      return h === s || h === null || D(h) ? (t.exit("chunkString"), u(h)) : (t.consume(h), h === 92 ? f : c);
    }
    function f(h) {
      return h === s || h === 92 ? (t.consume(h), c) : c(h);
    }
  }

  // node_modules/micromark-factory-whitespace/index.js
  function $n(t, e) {
    let n;
    return r;
    function r(i) {
      return D(i) ? (t.enter("lineEnding"), t.consume(i), t.exit("lineEnding"), n = !0, r) : F(i) ? V(t, r, n ? "linePrefix" : "lineSuffix")(i) : e(i);
    }
  }

  // node_modules/micromark-core-commonmark/lib/definition.js
  var Na = {
    name: "definition",
    tokenize: $b
  }, _b = {
    partial: !0,
    tokenize: Vb
  };
  function $b(t, e, n) {
    let r = this, i;
    return o;
    function o(p) {
      return t.enter("definition"), s(p);
    }
    function s(p) {
      return js.call(
        r,
        t,
        l,
        // Note: we don\u2019t need to reset the way `markdown-rs` does.
        n,
        "definitionLabel",
        "definitionLabelMarker",
        "definitionLabelString"
      )(p);
    }
    function l(p) {
      return i = Ae(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)), p === 58 ? (t.enter("definitionMarker"), t.consume(p), t.exit("definitionMarker"), a) : n(p);
    }
    function a(p) {
      return Y(p) ? $n(t, u)(p) : u(p);
    }
    function u(p) {
      return Vs(
        t,
        c,
        // Note: we don\u2019t need to reset the way `markdown-rs` does.
        n,
        "definitionDestination",
        "definitionDestinationLiteral",
        "definitionDestinationLiteralMarker",
        "definitionDestinationRaw",
        "definitionDestinationString"
      )(p);
    }
    function c(p) {
      return t.attempt(_b, f, f)(p);
    }
    function f(p) {
      return F(p) ? V(t, h, "whitespace")(p) : h(p);
    }
    function h(p) {
      return p === null || D(p) ? (t.exit("definition"), r.parser.defined.push(i), e(p)) : n(p);
    }
  }
  function Vb(t, e, n) {
    return r;
    function r(l) {
      return Y(l) ? $n(t, i)(l) : n(l);
    }
    function i(l) {
      return Hs(t, o, n, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(l);
    }
    function o(l) {
      return F(l) ? V(t, s, "whitespace")(l) : s(l);
    }
    function s(l) {
      return l === null || D(l) ? e(l) : n(l);
    }
  }

  // node_modules/micromark-core-commonmark/lib/hard-break-escape.js
  var Ia = {
    name: "hardBreakEscape",
    tokenize: jb
  };
  function jb(t, e, n) {
    return r;
    function r(o) {
      return t.enter("hardBreakEscape"), t.consume(o), i;
    }
    function i(o) {
      return D(o) ? (t.exit("hardBreakEscape"), e(o)) : n(o);
    }
  }

  // node_modules/micromark-core-commonmark/lib/heading-atx.js
  var Ta = {
    name: "headingAtx",
    resolve: Hb,
    tokenize: Wb
  };
  function Hb(t, e) {
    let n = t.length - 2, r = 3;
    if (t[r][1].type === "whitespace" && (r += 2), n - 2 > r && t[n][1].type === "whitespace" && (n -= 2), t[n][1].type === "atxHeadingSequence" && (r === n - 1 || n - 4 > r && t[n - 2][1].type === "whitespace") && (n -= r + 1 === n ? 2 : 4), n > r) {
      let i = {
        type: "atxHeadingText",
        start: t[r][1].start,
        end: t[n][1].end
      }, o = {
        type: "chunkText",
        start: t[r][1].start,
        end: t[n][1].end,
        contentType: "text"
      };
      xe(t, r, n - r + 1, [["enter", i, e], ["enter", o, e], ["exit", o, e], ["exit", i, e]]);
    }
    return t;
  }
  function Wb(t, e, n) {
    let r = 0;
    return i;
    function i(c) {
      return t.enter("atxHeading"), o(c);
    }
    function o(c) {
      return t.enter("atxHeadingSequence"), s(c);
    }
    function s(c) {
      return c === 35 && r++ < 6 ? (t.consume(c), s) : c === null || Y(c) ? (t.exit("atxHeadingSequence"), l(c)) : n(c);
    }
    function l(c) {
      return c === 35 ? (t.enter("atxHeadingSequence"), a(c)) : c === null || D(c) ? (t.exit("atxHeading"), e(c)) : F(c) ? V(t, l, "whitespace")(c) : (t.enter("atxHeadingText"), u(c));
    }
    function a(c) {
      return c === 35 ? (t.consume(c), a) : (t.exit("atxHeadingSequence"), l(c));
    }
    function u(c) {
      return c === null || c === 35 || Y(c) ? (t.exit("atxHeadingText"), l(c)) : (t.consume(c), u);
    }
  }

  // node_modules/micromark-util-html-tag-name/index.js
  var Ws = [
    "address",
    "article",
    "aside",
    "base",
    "basefont",
    "blockquote",
    "body",
    "caption",
    "center",
    "col",
    "colgroup",
    "dd",
    "details",
    "dialog",
    "dir",
    "div",
    "dl",
    "dt",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "frame",
    "frameset",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hr",
    "html",
    "iframe",
    "legend",
    "li",
    "link",
    "main",
    "menu",
    "menuitem",
    "nav",
    "noframes",
    "ol",
    "optgroup",
    "option",
    "p",
    "param",
    "search",
    "section",
    "summary",
    "table",
    "tbody",
    "td",
    "tfoot",
    "th",
    "thead",
    "title",
    "tr",
    "track",
    "ul"
  ], so = ["pre", "script", "style", "textarea"];

  // node_modules/micromark-core-commonmark/lib/html-flow.js
  var Aa = {
    concrete: !0,
    name: "htmlFlow",
    resolveTo: Kb,
    tokenize: Jb
  }, qb = {
    partial: !0,
    tokenize: Ub
  };
  function Kb(t) {
    let e = t.length;
    for (; e-- && !(t[e][0] === "enter" && t[e][1].type === "htmlFlow"); )
      ;
    return e > 1 && t[e - 2][1].type === "linePrefix" && (t[e][1].start = t[e - 2][1].start, t[e + 1][1].start = t[e - 2][1].start, t.splice(e - 2, 2)), t;
  }
  function Jb(t, e, n) {
    let r = this, i, o, s, l, a;
    return u;
    function u(x) {
      return c(x);
    }
    function c(x) {
      return t.enter("htmlFlow"), t.enter("htmlFlowData"), t.consume(x), f;
    }
    function f(x) {
      return x === 33 ? (t.consume(x), h) : x === 47 ? (t.consume(x), o = !0, m) : x === 63 ? (t.consume(x), i = 3, r.interrupt ? e : k) : ce(x) ? (t.consume(x), s = String.fromCharCode(x), y) : n(x);
    }
    function h(x) {
      return x === 45 ? (t.consume(x), i = 2, p) : x === 91 ? (t.consume(x), i = 5, l = 0, d) : ce(x) ? (t.consume(x), i = 4, r.interrupt ? e : k) : n(x);
    }
    function p(x) {
      return x === 45 ? (t.consume(x), r.interrupt ? e : k) : n(x);
    }
    function d(x) {
      let Qe = "CDATA[";
      return x === Qe.charCodeAt(l++) ? (t.consume(x), l === Qe.length ? r.interrupt ? e : oe : d) : n(x);
    }
    function m(x) {
      return ce(x) ? (t.consume(x), s = String.fromCharCode(x), y) : n(x);
    }
    function y(x) {
      if (x === null || x === 47 || x === 62 || Y(x)) {
        let Qe = x === 47, Mr = s.toLowerCase();
        return !Qe && !o && so.includes(Mr) ? (i = 1, r.interrupt ? e(x) : oe(x)) : Ws.includes(s.toLowerCase()) ? (i = 6, Qe ? (t.consume(x), g) : r.interrupt ? e(x) : oe(x)) : (i = 7, r.interrupt && !r.parser.lazy[r.now().line] ? n(x) : o ? M(x) : w(x));
      }
      return x === 45 || fe(x) ? (t.consume(x), s += String.fromCharCode(x), y) : n(x);
    }
    function g(x) {
      return x === 62 ? (t.consume(x), r.interrupt ? e : oe) : n(x);
    }
    function M(x) {
      return F(x) ? (t.consume(x), M) : S(x);
    }
    function w(x) {
      return x === 47 ? (t.consume(x), S) : x === 58 || x === 95 || ce(x) ? (t.consume(x), T) : F(x) ? (t.consume(x), w) : S(x);
    }
    function T(x) {
      return x === 45 || x === 46 || x === 58 || x === 95 || fe(x) ? (t.consume(x), T) : R(x);
    }
    function R(x) {
      return x === 61 ? (t.consume(x), C) : F(x) ? (t.consume(x), R) : w(x);
    }
    function C(x) {
      return x === null || x === 60 || x === 61 || x === 62 || x === 96 ? n(x) : x === 34 || x === 39 ? (t.consume(x), a = x, L) : F(x) ? (t.consume(x), C) : P(x);
    }
    function L(x) {
      return x === a ? (t.consume(x), a = null, K) : x === null || D(x) ? n(x) : (t.consume(x), L);
    }
    function P(x) {
      return x === null || x === 34 || x === 39 || x === 47 || x === 60 || x === 61 || x === 62 || x === 96 || Y(x) ? R(x) : (t.consume(x), P);
    }
    function K(x) {
      return x === 47 || x === 62 || F(x) ? w(x) : n(x);
    }
    function S(x) {
      return x === 62 ? (t.consume(x), ie) : n(x);
    }
    function ie(x) {
      return x === null || D(x) ? oe(x) : F(x) ? (t.consume(x), ie) : n(x);
    }
    function oe(x) {
      return x === 45 && i === 2 ? (t.consume(x), ue) : x === 60 && i === 1 ? (t.consume(x), me) : x === 62 && i === 4 ? (t.consume(x), lt) : x === 63 && i === 3 ? (t.consume(x), k) : x === 93 && i === 5 ? (t.consume(x), It) : D(x) && (i === 6 || i === 7) ? (t.exit("htmlFlowData"), t.check(qb, Ft, B)(x)) : x === null || D(x) ? (t.exit("htmlFlowData"), B(x)) : (t.consume(x), oe);
    }
    function B(x) {
      return t.check(ro, X, Ft)(x);
    }
    function X(x) {
      return t.enter("lineEnding"), t.consume(x), t.exit("lineEnding"), G;
    }
    function G(x) {
      return x === null || D(x) ? B(x) : (t.enter("htmlFlowData"), oe(x));
    }
    function ue(x) {
      return x === 45 ? (t.consume(x), k) : oe(x);
    }
    function me(x) {
      return x === 47 ? (t.consume(x), s = "", mt) : oe(x);
    }
    function mt(x) {
      if (x === 62) {
        let Qe = s.toLowerCase();
        return so.includes(Qe) ? (t.consume(x), lt) : oe(x);
      }
      return ce(x) && s.length < 8 ? (t.consume(x), s += String.fromCharCode(x), mt) : oe(x);
    }
    function It(x) {
      return x === 93 ? (t.consume(x), k) : oe(x);
    }
    function k(x) {
      return x === 62 ? (t.consume(x), lt) : x === 45 && i === 2 ? (t.consume(x), k) : oe(x);
    }
    function lt(x) {
      return x === null || D(x) ? (t.exit("htmlFlowData"), Ft(x)) : (t.consume(x), lt);
    }
    function Ft(x) {
      return t.exit("htmlFlow"), e(x);
    }
  }
  function Ub(t, e, n) {
    return r;
    function r(i) {
      return t.enter("lineEnding"), t.consume(i), t.exit("lineEnding"), t.attempt(vt, e, n);
    }
  }

  // node_modules/micromark-core-commonmark/lib/html-text.js
  var va = {
    name: "htmlText",
    tokenize: Gb
  };
  function Gb(t, e, n) {
    let r = this, i, o, s;
    return l;
    function l(k) {
      return t.enter("htmlText"), t.enter("htmlTextData"), t.consume(k), a;
    }
    function a(k) {
      return k === 33 ? (t.consume(k), u) : k === 47 ? (t.consume(k), R) : k === 63 ? (t.consume(k), w) : ce(k) ? (t.consume(k), P) : n(k);
    }
    function u(k) {
      return k === 45 ? (t.consume(k), c) : k === 91 ? (t.consume(k), o = 0, d) : ce(k) ? (t.consume(k), M) : n(k);
    }
    function c(k) {
      return k === 45 ? (t.consume(k), p) : n(k);
    }
    function f(k) {
      return k === null ? n(k) : k === 45 ? (t.consume(k), h) : D(k) ? (s = f, me(k)) : (t.consume(k), f);
    }
    function h(k) {
      return k === 45 ? (t.consume(k), p) : f(k);
    }
    function p(k) {
      return k === 62 ? ue(k) : k === 45 ? h(k) : f(k);
    }
    function d(k) {
      let lt = "CDATA[";
      return k === lt.charCodeAt(o++) ? (t.consume(k), o === lt.length ? m : d) : n(k);
    }
    function m(k) {
      return k === null ? n(k) : k === 93 ? (t.consume(k), y) : D(k) ? (s = m, me(k)) : (t.consume(k), m);
    }
    function y(k) {
      return k === 93 ? (t.consume(k), g) : m(k);
    }
    function g(k) {
      return k === 62 ? ue(k) : k === 93 ? (t.consume(k), g) : m(k);
    }
    function M(k) {
      return k === null || k === 62 ? ue(k) : D(k) ? (s = M, me(k)) : (t.consume(k), M);
    }
    function w(k) {
      return k === null ? n(k) : k === 63 ? (t.consume(k), T) : D(k) ? (s = w, me(k)) : (t.consume(k), w);
    }
    function T(k) {
      return k === 62 ? ue(k) : w(k);
    }
    function R(k) {
      return ce(k) ? (t.consume(k), C) : n(k);
    }
    function C(k) {
      return k === 45 || fe(k) ? (t.consume(k), C) : L(k);
    }
    function L(k) {
      return D(k) ? (s = L, me(k)) : F(k) ? (t.consume(k), L) : ue(k);
    }
    function P(k) {
      return k === 45 || fe(k) ? (t.consume(k), P) : k === 47 || k === 62 || Y(k) ? K(k) : n(k);
    }
    function K(k) {
      return k === 47 ? (t.consume(k), ue) : k === 58 || k === 95 || ce(k) ? (t.consume(k), S) : D(k) ? (s = K, me(k)) : F(k) ? (t.consume(k), K) : ue(k);
    }
    function S(k) {
      return k === 45 || k === 46 || k === 58 || k === 95 || fe(k) ? (t.consume(k), S) : ie(k);
    }
    function ie(k) {
      return k === 61 ? (t.consume(k), oe) : D(k) ? (s = ie, me(k)) : F(k) ? (t.consume(k), ie) : K(k);
    }
    function oe(k) {
      return k === null || k === 60 || k === 61 || k === 62 || k === 96 ? n(k) : k === 34 || k === 39 ? (t.consume(k), i = k, B) : D(k) ? (s = oe, me(k)) : F(k) ? (t.consume(k), oe) : (t.consume(k), X);
    }
    function B(k) {
      return k === i ? (t.consume(k), i = void 0, G) : k === null ? n(k) : D(k) ? (s = B, me(k)) : (t.consume(k), B);
    }
    function X(k) {
      return k === null || k === 34 || k === 39 || k === 60 || k === 61 || k === 96 ? n(k) : k === 47 || k === 62 || Y(k) ? K(k) : (t.consume(k), X);
    }
    function G(k) {
      return k === 47 || k === 62 || Y(k) ? K(k) : n(k);
    }
    function ue(k) {
      return k === 62 ? (t.consume(k), t.exit("htmlTextData"), t.exit("htmlText"), e) : n(k);
    }
    function me(k) {
      return t.exit("htmlTextData"), t.enter("lineEnding"), t.consume(k), t.exit("lineEnding"), mt;
    }
    function mt(k) {
      return F(k) ? V(t, It, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(k) : It(k);
    }
    function It(k) {
      return t.enter("htmlTextData"), s(k);
    }
  }

  // node_modules/micromark-core-commonmark/lib/label-end.js
  var Vn = {
    name: "labelEnd",
    resolveAll: Zb,
    resolveTo: ew,
    tokenize: tw
  }, Qb = {
    tokenize: nw
  }, Yb = {
    tokenize: rw
  }, Xb = {
    tokenize: iw
  };
  function Zb(t) {
    let e = -1, n = [];
    for (; ++e < t.length; ) {
      let r = t[e][1];
      if (n.push(t[e]), r.type === "labelImage" || r.type === "labelLink" || r.type === "labelEnd") {
        let i = r.type === "labelImage" ? 4 : 2;
        r.type = "data", e += i;
      }
    }
    return t.length !== n.length && xe(t, 0, t.length, n), t;
  }
  function ew(t, e) {
    let n = t.length, r = 0, i, o, s;
    for (; n--; ) {
      let c = t[n][1];
      if (i) {
        if (c.type === "link" || c.type === "labelLink" && c._inactive)
          break;
        t[n][0] === "enter" && c.type === "labelLink" && (c._inactive = !0);
      } else if (o) {
        if (t[n][0] === "enter" && (c.type === "labelImage" || c.type === "labelLink") && !c._balanced && (i = n, c.type !== "labelLink")) {
          r = 2;
          break;
        }
      } else c.type === "labelEnd" && (o = n);
    }
    let l = {
      type: t[i][1].type === "labelLink" ? "link" : "image",
      start: {
        ...t[i][1].start
      },
      end: {
        ...t[t.length - 1][1].end
      }
    }, a = {
      type: "label",
      start: {
        ...t[i][1].start
      },
      end: {
        ...t[o][1].end
      }
    }, u = {
      type: "labelText",
      start: {
        ...t[i + r + 2][1].end
      },
      end: {
        ...t[o - 2][1].start
      }
    };
    return s = [["enter", l, e], ["enter", a, e]], s = Pe(s, t.slice(i + 1, i + r + 3)), s = Pe(s, [["enter", u, e]]), s = Pe(s, mn(e.parser.constructs.insideSpan.null, t.slice(i + r + 4, o - 3), e)), s = Pe(s, [["exit", u, e], t[o - 2], t[o - 1], ["exit", a, e]]), s = Pe(s, t.slice(o + 1)), s = Pe(s, [["exit", l, e]]), xe(t, i, t.length, s), t;
  }
  function tw(t, e, n) {
    let r = this, i = r._labelStarts, o, s;
    if (i) {
      for (; i.length > 0 && i[i.length - 1]._balanced; )
        i.pop();
      o = i[i.length - 1];
    }
    return l;
    function l(h) {
      return o ? o._inactive ? f(h) : (s = r.parser.defined.includes(Ae(r.sliceSerialize({
        start: o.end,
        end: r.now()
      }))), t.enter("labelEnd"), t.enter("labelMarker"), t.consume(h), t.exit("labelMarker"), t.exit("labelEnd"), a) : n(h);
    }
    function a(h) {
      return h === 40 ? t.attempt(Qb, c, s ? c : f)(h) : h === 91 ? t.attempt(Yb, c, s ? u : f)(h) : s ? c(h) : f(h);
    }
    function u(h) {
      return t.attempt(Xb, c, f)(h);
    }
    function c(h) {
      return i.pop(), e(h);
    }
    function f(h) {
      return o._balanced = !0, n(h);
    }
  }
  function nw(t, e, n) {
    return r;
    function r(f) {
      return t.enter("resource"), t.enter("resourceMarker"), t.consume(f), t.exit("resourceMarker"), i;
    }
    function i(f) {
      return Y(f) ? $n(t, o)(f) : o(f);
    }
    function o(f) {
      return f === 41 ? c(f) : Vs(t, s, l, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(f);
    }
    function s(f) {
      return Y(f) ? $n(t, a)(f) : c(f);
    }
    function l(f) {
      return n(f);
    }
    function a(f) {
      return f === 34 || f === 39 || f === 40 ? Hs(t, u, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(f) : c(f);
    }
    function u(f) {
      return Y(f) ? $n(t, c)(f) : c(f);
    }
    function c(f) {
      return f === 41 ? (t.enter("resourceMarker"), t.consume(f), t.exit("resourceMarker"), t.exit("resource"), e) : n(f);
    }
  }
  function rw(t, e, n) {
    let r = this;
    return i;
    function i(l) {
      return js.call(r, t, o, s, "reference", "referenceMarker", "referenceString")(l);
    }
    function o(l) {
      return r.parser.defined.includes(Ae(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? e(l) : n(l);
    }
    function s(l) {
      return n(l);
    }
  }
  function iw(t, e, n) {
    return r;
    function r(o) {
      return t.enter("reference"), t.enter("referenceMarker"), t.consume(o), t.exit("referenceMarker"), i;
    }
    function i(o) {
      return o === 93 ? (t.enter("referenceMarker"), t.consume(o), t.exit("referenceMarker"), t.exit("reference"), e) : n(o);
    }
  }

  // node_modules/micromark-core-commonmark/lib/label-start-image.js
  var Ea = {
    name: "labelStartImage",
    resolveAll: Vn.resolveAll,
    tokenize: ow
  };
  function ow(t, e, n) {
    let r = this, i;
    return o;
    function o(a) {
      return t.enter("labelImage"), t.enter("labelImageMarker"), t.consume(a), t.exit("labelImageMarker"), s;
    }
    function s(a) {
      return a === 91 ? (t.enter("labelMarker"), t.consume(a), t.exit("labelMarker"), i = t.exit("labelImage"), l) : n(a);
    }
    function l(a) {
      return a === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(a) : (r._labelStarts = r._labelStarts || [], r._labelStarts.push(i), e(a));
    }
  }

  // node_modules/micromark-core-commonmark/lib/label-start-link.js
  var Oa = {
    name: "labelStartLink",
    resolveAll: Vn.resolveAll,
    tokenize: sw
  };
  function sw(t, e, n) {
    let r = this, i;
    return o;
    function o(l) {
      return t.enter("labelLink"), t.enter("labelMarker"), t.consume(l), t.exit("labelMarker"), i = t.exit("labelLink"), s;
    }
    function s(l) {
      return l === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(l) : (r._labelStarts = r._labelStarts || [], r._labelStarts.push(i), e(l));
    }
  }

  // node_modules/micromark-core-commonmark/lib/line-ending.js
  var lo = {
    name: "lineEnding",
    tokenize: lw
  };
  function lw(t, e) {
    return n;
    function n(r) {
      return t.enter("lineEnding"), t.consume(r), t.exit("lineEnding"), V(t, e, "linePrefix");
    }
  }

  // node_modules/micromark-core-commonmark/lib/thematic-break.js
  var jn = {
    name: "thematicBreak",
    tokenize: aw
  };
  function aw(t, e, n) {
    let r = 0, i;
    return o;
    function o(u) {
      return t.enter("thematicBreak"), s(u);
    }
    function s(u) {
      return i = u, l(u);
    }
    function l(u) {
      return u === i ? (t.enter("thematicBreakSequence"), a(u)) : r >= 3 && (u === null || D(u)) ? (t.exit("thematicBreak"), e(u)) : n(u);
    }
    function a(u) {
      return u === i ? (t.consume(u), r++, a) : (t.exit("thematicBreakSequence"), F(u) ? V(t, l, "whitespace")(u) : l(u));
    }
  }

  // node_modules/micromark-core-commonmark/lib/list.js
  var ve = {
    continuation: {
      tokenize: hw
    },
    exit: dw,
    name: "list",
    tokenize: fw
  }, uw = {
    partial: !0,
    tokenize: mw
  }, cw = {
    partial: !0,
    tokenize: pw
  };
  function fw(t, e, n) {
    let r = this, i = r.events[r.events.length - 1], o = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, s = 0;
    return l;
    function l(p) {
      let d = r.containerState.type || (p === 42 || p === 43 || p === 45 ? "listUnordered" : "listOrdered");
      if (d === "listUnordered" ? !r.containerState.marker || p === r.containerState.marker : to(p)) {
        if (r.containerState.type || (r.containerState.type = d, t.enter(d, {
          _container: !0
        })), d === "listUnordered")
          return t.enter("listItemPrefix"), p === 42 || p === 45 ? t.check(jn, n, u)(p) : u(p);
        if (!r.interrupt || p === 49)
          return t.enter("listItemPrefix"), t.enter("listItemValue"), a(p);
      }
      return n(p);
    }
    function a(p) {
      return to(p) && ++s < 10 ? (t.consume(p), a) : (!r.interrupt || s < 2) && (r.containerState.marker ? p === r.containerState.marker : p === 41 || p === 46) ? (t.exit("listItemValue"), u(p)) : n(p);
    }
    function u(p) {
      return t.enter("listItemMarker"), t.consume(p), t.exit("listItemMarker"), r.containerState.marker = r.containerState.marker || p, t.check(
        vt,
        // Can\u2019t be empty when interrupting.
        r.interrupt ? n : c,
        t.attempt(uw, h, f)
      );
    }
    function c(p) {
      return r.containerState.initialBlankLine = !0, o++, h(p);
    }
    function f(p) {
      return F(p) ? (t.enter("listItemPrefixWhitespace"), t.consume(p), t.exit("listItemPrefixWhitespace"), h) : n(p);
    }
    function h(p) {
      return r.containerState.size = o + r.sliceSerialize(t.exit("listItemPrefix"), !0).length, e(p);
    }
  }
  function hw(t, e, n) {
    let r = this;
    return r.containerState._closeFlow = void 0, t.check(vt, i, o);
    function i(l) {
      return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine, V(t, e, "listItemIndent", r.containerState.size + 1)(l);
    }
    function o(l) {
      return r.containerState.furtherBlankLines || !F(l) ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, s(l)) : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, t.attempt(cw, e, s)(l));
    }
    function s(l) {
      return r.containerState._closeFlow = !0, r.interrupt = void 0, V(t, t.attempt(ve, e, n), "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(l);
    }
  }
  function pw(t, e, n) {
    let r = this;
    return V(t, i, "listItemIndent", r.containerState.size + 1);
    function i(o) {
      let s = r.events[r.events.length - 1];
      return s && s[1].type === "listItemIndent" && s[2].sliceSerialize(s[1], !0).length === r.containerState.size ? e(o) : n(o);
    }
  }
  function dw(t) {
    t.exit(this.containerState.type);
  }
  function mw(t, e, n) {
    let r = this;
    return V(t, i, "listItemPrefixWhitespace", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
    function i(o) {
      let s = r.events[r.events.length - 1];
      return !F(o) && s && s[1].type === "listItemPrefixWhitespace" ? e(o) : n(o);
    }
  }

  // node_modules/micromark-core-commonmark/lib/setext-underline.js
  var qs = {
    name: "setextUnderline",
    resolveTo: gw,
    tokenize: yw
  };
  function gw(t, e) {
    let n = new Jt(), r = t.length, i, o, s;
    for (; r--; )
      if (t[r][0] === "enter") {
        if (t[r][1].type === "content") {
          i = r;
          break;
        }
        t[r][1].type === "paragraph" && (o = r);
      } else
        t[r][1].type === "content" && n.add(r, 1, []), !s && t[r][1].type === "definition" && (s = r);
    let l = {
      type: "setextHeading",
      start: {
        ...t[i][1].start
      },
      end: {
        ...t[t.length - 1][1].end
      }
    };
    return t[o][1].type = "setextHeadingText", s ? (n.add(o, 0, [["enter", l, e]]), n.add(s + 1, 0, [["exit", t[i][1], e]]), t[i][1].end = {
      ...t[s][1].end
    }) : t[i][1] = l, n.add(t.length, 0, [["exit", l, e]]), n.consume(t), t;
  }
  function yw(t, e, n) {
    let r = this, i;
    return o;
    function o(u) {
      let c = r.events.length, f;
      for (; c--; )
        if (r.events[c][1].type !== "lineEnding" && r.events[c][1].type !== "linePrefix" && r.events[c][1].type !== "content") {
          f = r.events[c][1].type === "paragraph";
          break;
        }
      return !r.parser.lazy[r.now().line] && (r.interrupt || f) ? (t.enter("setextHeadingLine"), i = u, s(u)) : n(u);
    }
    function s(u) {
      return t.enter("setextHeadingLineSequence"), l(u);
    }
    function l(u) {
      return u === i ? (t.consume(u), l) : (t.exit("setextHeadingLineSequence"), F(u) ? V(t, a, "lineSuffix")(u) : a(u));
    }
    function a(u) {
      return u === null || D(u) ? (t.exit("setextHeadingLine"), e(u)) : n(u);
    }
  }

  // node_modules/micromark/lib/initialize/flow.js
  var Zh = {
    tokenize: kw
  };
  function kw(t) {
    let e = this, n = t.attempt(
      // Try to parse a blank line.
      vt,
      r,
      // Try to parse initial flow (essentially, only code).
      t.attempt(this.parser.constructs.flowInitial, i, V(t, t.attempt(this.parser.constructs.flow, i, t.attempt(Ma, i)), "linePrefix"))
    );
    return n;
    function r(o) {
      if (o === null) {
        t.consume(o);
        return;
      }
      return t.enter("lineEndingBlank"), t.consume(o), t.exit("lineEndingBlank"), e.currentConstruct = void 0, n;
    }
    function i(o) {
      if (o === null) {
        t.consume(o);
        return;
      }
      return t.enter("lineEnding"), t.consume(o), t.exit("lineEnding"), e.currentConstruct = void 0, n;
    }
  }

  // node_modules/micromark/lib/initialize/text.js
  var ep = {
    resolveAll: ip()
  }, tp = rp("string"), np = rp("text");
  function rp(t) {
    return {
      resolveAll: ip(t === "text" ? xw : void 0),
      tokenize: e
    };
    function e(n) {
      let r = this, i = this.parser.constructs[t], o = n.attempt(i, s, l);
      return s;
      function s(c) {
        return u(c) ? o(c) : l(c);
      }
      function l(c) {
        if (c === null) {
          n.consume(c);
          return;
        }
        return n.enter("data"), n.consume(c), a;
      }
      function a(c) {
        return u(c) ? (n.exit("data"), o(c)) : (n.consume(c), a);
      }
      function u(c) {
        if (c === null)
          return !0;
        let f = i[c], h = -1;
        if (f)
          for (; ++h < f.length; ) {
            let p = f[h];
            if (!p.previous || p.previous.call(r, r.previous))
              return !0;
          }
        return !1;
      }
    }
  }
  function ip(t) {
    return e;
    function e(n, r) {
      let i = -1, o;
      for (; ++i <= n.length; )
        o === void 0 ? n[i] && n[i][1].type === "data" && (o = i, i++) : (!n[i] || n[i][1].type !== "data") && (i !== o + 2 && (n[o][1].end = n[i - 1][1].end, n.splice(o + 2, i - o - 2), i = o + 2), o = void 0);
      return t ? t(n, r) : n;
    }
  }
  function xw(t, e) {
    let n = new Jt(), r = 0;
    for (; ++r <= t.length; )
      if ((r === t.length || t[r][1].type === "lineEnding") && t[r - 1][1].type === "data") {
        let i = t[r - 1][1], o = e.sliceStream(i), s = o.length, l = -1, a = 0, u;
        for (; s--; ) {
          let c = o[s];
          if (typeof c == "string") {
            for (l = c.length; c.charCodeAt(l - 1) === 32; )
              a++, l--;
            if (l)
              break;
            l = -1;
          } else if (c === -2)
            u = !0, a++;
          else if (c !== -1) {
            s++;
            break;
          }
        }
        if (e._contentTypeTextTrailing && r === t.length && (a = 0), a) {
          let c = {
            type: r === t.length || u || a < 2 ? "lineSuffix" : "hardBreakTrailing",
            start: {
              _bufferIndex: s ? l : i.start._bufferIndex + l,
              _index: i.start._index + s,
              line: i.end.line,
              column: i.end.column - a,
              offset: i.end.offset - a
            },
            end: {
              ...i.end
            }
          };
          i.end = {
            ...c.start
          }, i.start.offset === i.end.offset ? Object.assign(i, c) : n.add(r, 0, [["enter", c, e], ["exit", c, e]]);
        }
        r++;
      }
    return n.consume(t), t;
  }

  // node_modules/micromark/lib/constructs.js
  var Ra = {};
  Nh(Ra, {
    attentionMarkers: () => Tw,
    contentInitial: () => ww,
    disable: () => Aw,
    document: () => bw,
    flow: () => Sw,
    flowInitial: () => Cw,
    insideSpan: () => Iw,
    string: () => Mw,
    text: () => Nw
  });
  var bw = {
    42: ve,
    43: ve,
    45: ve,
    48: ve,
    49: ve,
    50: ve,
    51: ve,
    52: ve,
    53: ve,
    54: ve,
    55: ve,
    56: ve,
    57: ve,
    62: Ls
  }, ww = {
    91: Na
  }, Cw = {
    [-2]: io,
    [-1]: io,
    32: io
  }, Sw = {
    35: Ta,
    42: jn,
    45: [qs, jn],
    60: Aa,
    61: qs,
    95: jn,
    96: Fs,
    126: Fs
  }, Mw = {
    38: Bs,
    92: zs
  }, Nw = {
    [-5]: lo,
    [-4]: lo,
    [-3]: lo,
    33: Ea,
    38: Bs,
    42: no,
    60: [Ca, va],
    91: Oa,
    92: [Ia, zs],
    93: Vn,
    95: no,
    96: Sa
  }, Iw = {
    null: [no, ep]
  }, Tw = {
    null: [42, 95]
  }, Aw = {
    null: []
  };

  // node_modules/micromark/lib/create-tokenizer.js
  function op(t, e, n) {
    let r = {
      _bufferIndex: -1,
      _index: 0,
      line: n && n.line || 1,
      column: n && n.column || 1,
      offset: n && n.offset || 0
    }, i = {}, o = [], s = [], l = [], a = !0, u = {
      attempt: K(L),
      check: K(P),
      consume: T,
      enter: R,
      exit: C,
      interrupt: K(P, {
        interrupt: !0
      })
    }, c = {
      code: null,
      containerState: {},
      defineSkip: g,
      events: [],
      now: y,
      parser: t,
      previous: null,
      sliceSerialize: d,
      sliceStream: m,
      write: p
    }, f = e.tokenize.call(c, u), h;
    return e.resolveAll && o.push(e), c;
    function p(B) {
      return s = Pe(s, B), M(), s[s.length - 1] !== null ? [] : (S(e, 0), c.events = mn(o, c.events, c), c.events);
    }
    function d(B, X) {
      return Ew(m(B), X);
    }
    function m(B) {
      return vw(s, B);
    }
    function y() {
      let {
        _bufferIndex: B,
        _index: X,
        line: G,
        column: ue,
        offset: me
      } = r;
      return {
        _bufferIndex: B,
        _index: X,
        line: G,
        column: ue,
        offset: me
      };
    }
    function g(B) {
      i[B.line] = B.column, oe();
    }
    function M() {
      for (; r._index < s.length; ) {
        let B = s[r._index];
        if (typeof B == "string") {
          let X = r._index;
          for (r._bufferIndex < 0 && (r._bufferIndex = 0); r._index === X && r._bufferIndex < B.length; )
            w(B.charCodeAt(r._bufferIndex));
        } else
          w(B);
      }
    }
    function w(B) {
      a = void 0, h = B, f = f(B);
    }
    function T(B) {
      D(B) ? (r.line++, r.column = 1, r.offset += B === -3 ? 2 : 1, oe()) : B !== -1 && (r.column++, r.offset++), r._bufferIndex < 0 ? r._index++ : (r._bufferIndex++, r._bufferIndex === // Points w/ non-negative `_bufferIndex` reference
      // strings.
      /** @type {string} */
      s[r._index].length && (r._bufferIndex = -1, r._index++)), c.previous = B, a = !0;
    }
    function R(B, X) {
      let G = X || {};
      return G.type = B, G.start = y(), c.events.push(["enter", G, c]), l.push(G), G;
    }
    function C(B) {
      let X = l.pop();
      return X.end = y(), c.events.push(["exit", X, c]), X;
    }
    function L(B, X) {
      S(B, X.from);
    }
    function P(B, X) {
      X.restore();
    }
    function K(B, X) {
      return G;
      function G(ue, me, mt) {
        let It, k, lt, Ft;
        return Array.isArray(ue) ? (
          /* c8 ignore next 1 */
          Qe(ue)
        ) : "tokenize" in ue ? (
          // Looks like a construct.
          Qe([
            /** @type {Construct} */
            ue
          ])
        ) : x(ue);
        function x(Ce) {
          return Ki;
          function Ki(_t) {
            let Nr = _t !== null && Ce[_t], Bn = _t !== null && Ce.null, ya = [
              // To do: add more extension tests.
              /* c8 ignore next 2 */
              ...Array.isArray(Nr) ? Nr : Nr ? [Nr] : [],
              ...Array.isArray(Bn) ? Bn : Bn ? [Bn] : []
            ];
            return Qe(ya)(_t);
          }
        }
        function Qe(Ce) {
          return It = Ce, k = 0, Ce.length === 0 ? mt : Mr(Ce[k]);
        }
        function Mr(Ce) {
          return Ki;
          function Ki(_t) {
            return Ft = ie(), lt = Ce, Ce.partial || (c.currentConstruct = Ce), Ce.name && c.parser.constructs.disable.null.includes(Ce.name) ? As(_t) : Ce.tokenize.call(
              // If we do have fields, create an object w/ `context` as its
              // prototype.
              // This allows a \u201clive binding\u201d, which is needed for `interrupt`.
              X ? Object.assign(Object.create(c), X) : c,
              u,
              Ts,
              As
            )(_t);
          }
        }
        function Ts(Ce) {
          return a = !0, B(lt, Ft), me;
        }
        function As(Ce) {
          return a = !0, Ft.restore(), ++k < It.length ? Mr(It[k]) : mt;
        }
      }
    }
    function S(B, X) {
      B.resolveAll && !o.includes(B) && o.push(B), B.resolve && xe(c.events, X, c.events.length - X, B.resolve(c.events.slice(X), c)), B.resolveTo && (c.events = B.resolveTo(c.events, c));
    }
    function ie() {
      let B = y(), X = c.previous, G = c.currentConstruct, ue = c.events.length, me = Array.from(l);
      return {
        from: ue,
        restore: mt
      };
      function mt() {
        r = B, c.previous = X, c.currentConstruct = G, c.events.length = ue, l = me, oe();
      }
    }
    function oe() {
      r.line in i && r.column < 2 && (r.column = i[r.line], r.offset += i[r.line] - 1);
    }
  }
  function vw(t, e) {
    let n = e.start._index, r = e.start._bufferIndex, i = e.end._index, o = e.end._bufferIndex, s;
    if (n === i)
      s = [t[n].slice(r, o)];
    else {
      if (s = t.slice(n, i), r > -1) {
        let l = s[0];
        typeof l == "string" ? s[0] = l.slice(r) : s.shift();
      }
      o > 0 && s.push(t[i].slice(0, o));
    }
    return s;
  }
  function Ew(t, e) {
    let n = -1, r = [], i;
    for (; ++n < t.length; ) {
      let o = t[n], s;
      if (typeof o == "string")
        s = o;
      else
        switch (o) {
          case -5: {
            s = "\r";
            break;
          }
          case -4: {
            s = `
`;
            break;
          }
          case -3: {
            s = `\r
`;
            break;
          }
          case -2: {
            s = e ? " " : "	";
            break;
          }
          case -1: {
            if (!e && i)
              continue;
            s = " ";
            break;
          }
          default:
            s = String.fromCharCode(o);
        }
      i = o === -2, r.push(s);
    }
    return r.join("");
  }

  // node_modules/micromark/lib/parse.js
  function Da(t) {
    let r = {
      constructs: (
        /** @type {FullNormalizedExtension} */
        Rs([Ra, ...(t || {}).extensions || []])
      ),
      content: i(Uh),
      defined: [],
      document: i(Yh),
      flow: i(Zh),
      lazy: {},
      string: i(tp),
      text: i(np)
    };
    return r;
    function i(o) {
      return s;
      function s(l) {
        return op(r, o, l);
      }
    }
  }

  // node_modules/micromark/lib/postprocess.js
  function Pa(t) {
    for (; !$s(t); )
      ;
    return t;
  }

  // node_modules/micromark/lib/preprocess.js
  var sp = /[\0\t\n\r]/g;
  function La() {
    let t = 1, e = "", n = !0, r;
    return i;
    function i(o, s, l) {
      o = e + (typeof o == "string" ? o.toString() : new TextDecoder(s || void 0).decode(o));
      let a = [], u = 0;
      for (e = "", n && (o.charCodeAt(0) === 65279 && u++, n = void 0); u < o.length; ) {
        sp.lastIndex = u;
        let c = sp.exec(o), f = c && c.index !== void 0 ? c.index : o.length, h = o.charCodeAt(f);
        if (!c) {
          e = o.slice(u);
          break;
        }
        if (h === 10 && u === f && r)
          a.push(-3), r = void 0;
        else
          switch (r && (a.push(-5), r = void 0), u < f && (a.push(o.slice(u, f)), t += f - u), h) {
            case 0: {
              a.push(65533), t++;
              break;
            }
            case 9: {
              let p = Math.ceil(t / 4) * 4;
              for (a.push(-2); t++ < p; )
                a.push(-1);
              break;
            }
            case 10: {
              a.push(-4), t = 1;
              break;
            }
            default:
              r = !0, t = 1;
          }
        u = f + 1;
      }
      return l && (r && a.push(-5), e && a.push(e), a.push(null)), a;
    }
  }

  // node_modules/micromark-util-decode-string/index.js
  var Ow = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
  function Ks(t) {
    return t.replace(Ow, Rw);
  }
  function Rw(t, e, n) {
    if (e)
      return e;
    if (n.charCodeAt(0) === 35) {
      let i = n.charCodeAt(1), o = i === 120 || i === 88;
      return Ds(n.slice(o ? 2 : 1), o ? 16 : 10);
    }
    return Br(n) || t;
  }

  // node_modules/unist-util-stringify-position/lib/index.js
  function gn(t) {
    return !t || typeof t != "object" ? "" : "position" in t || "type" in t ? lp(t.position) : "start" in t || "end" in t ? lp(t) : "line" in t || "column" in t ? za(t) : "";
  }
  function za(t) {
    return ap(t && t.line) + ":" + ap(t && t.column);
  }
  function lp(t) {
    return za(t && t.start) + "-" + za(t && t.end);
  }
  function ap(t) {
    return t && typeof t == "number" ? t : 1;
  }

  // node_modules/mdast-util-from-markdown/lib/index.js
  var cp = {}.hasOwnProperty;
  function Ba(t, e, n) {
    return e && typeof e == "object" && (n = e, e = void 0), Dw(n)(Pa(Da(n).document().write(La()(t, e, !0))));
  }
  function Dw(t) {
    let e = {
      afterExit: [],
      beforeEnter: [],
      transforms: [],
      canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
      enter: {
        autolink: s(wh),
        autolinkProtocol: S,
        autolinkEmail: S,
        atxHeading: s(kh),
        blockQuote: s(Nr),
        characterEscape: S,
        characterReference: S,
        codeFenced: s(Bn),
        codeFencedFenceInfo: l,
        codeFencedFenceMeta: l,
        codeIndented: s(Bn, l),
        codeText: s(ya, l),
        codeTextData: S,
        data: S,
        codeFlowValue: S,
        definition: s(jx),
        definitionDestinationString: l,
        definitionLabelString: l,
        definitionTitleString: l,
        emphasis: s(Hx),
        hardBreakEscape: s(xh),
        hardBreakTrailing: s(xh),
        htmlFlow: s(bh, l),
        htmlFlowData: S,
        htmlText: s(bh, l),
        htmlTextData: S,
        image: s(Wx),
        label: l,
        link: s(wh),
        listItem: s(qx),
        listItemValue: p,
        listOrdered: s(Ch, h),
        listUnordered: s(Ch),
        paragraph: s(Kx),
        reference: Qe,
        referenceString: l,
        resourceDestinationString: l,
        resourceTitleString: l,
        setextHeading: s(kh),
        strong: s(Jx),
        thematicBreak: s(Gx)
      },
      exit: {
        atxHeading: u(),
        atxHeadingSequence: C,
        autolink: u(),
        autolinkEmail: _t,
        autolinkProtocol: Ki,
        blockQuote: u(),
        characterEscapeValue: ie,
        characterReferenceMarkerHexadecimal: Ts,
        characterReferenceMarkerNumeric: Ts,
        characterReferenceValue: As,
        characterReference: Ce,
        codeFenced: u(g),
        codeFencedFence: y,
        codeFencedFenceInfo: d,
        codeFencedFenceMeta: m,
        codeFlowValue: ie,
        codeIndented: u(M),
        codeText: u(ue),
        codeTextData: ie,
        data: ie,
        definition: u(),
        definitionDestinationString: R,
        definitionLabelString: w,
        definitionTitleString: T,
        emphasis: u(),
        hardBreakEscape: u(B),
        hardBreakTrailing: u(B),
        htmlFlow: u(X),
        htmlFlowData: ie,
        htmlText: u(G),
        htmlTextData: ie,
        image: u(mt),
        label: k,
        labelText: It,
        lineEnding: oe,
        link: u(me),
        listItem: u(),
        listOrdered: u(),
        listUnordered: u(),
        paragraph: u(),
        referenceString: Mr,
        resourceDestinationString: lt,
        resourceTitleString: Ft,
        resource: x,
        setextHeading: u(K),
        setextHeadingLineSequence: P,
        setextHeadingText: L,
        strong: u(),
        thematicBreak: u()
      }
    };
    fp(e, (t || {}).mdastExtensions || []);
    let n = {};
    return r;
    function r(N) {
      let O = {
        type: "root",
        children: [],
        position: void 0
      }, J = {
        stack: [O],
        tokenStack: [],
        config: e,
        enter: a,
        exit: c,
        buffer: l,
        resume: f,
        data: n
      }, U = [], je = [], le = -1;
      for (; ++le < N.length; )
        if (je.push(N[le]), N[le][1].type === "listOrdered" || N[le][1].type === "listUnordered")
          if (N[le][0] === "enter")
            U.push(je.length - 1);
          else {
            let He = U.pop();
            o(je, He);
          }
      for (N = je, le = -1; ++le < N.length; ) {
        let He = e[N[le][0]];
        N[le][0] === "enter" && e.beforeEnter.length > 0 && i(e.beforeEnter, {
          ...J,
          sliceSerialize: N[le][2].sliceSerialize
        }, N[le][1]), cp.call(He, N[le][1].type) && He[N[le][1].type].call({
          ...J,
          sliceSerialize: N[le][2].sliceSerialize
        }, N[le][1]), N[le][0] === "exit" && e.afterExit.length > 0 && i(e.afterExit, {
          ...J,
          sliceSerialize: N[le][2].sliceSerialize
        }, N[le][1]);
      }
      if (J.tokenStack.length > 0) {
        let He = J.tokenStack[J.tokenStack.length - 1];
        (He[1] || up).call(J, void 0, He[0]);
      }
      for (O.position = {
        start: yn(N.length > 0 ? N[0][1].start : {
          line: 1,
          column: 1,
          offset: 0
        }),
        end: yn(N.length > 0 ? N[N.length - 2][1].end : {
          line: 1,
          column: 1,
          offset: 0
        })
      }, le = -1; ++le < e.transforms.length; )
        O = e.transforms[le](O) || O;
      return O;
    }
    function i(N, O, J) {
      let U = -1;
      for (; ++U < N.length; )
        N[U].call(O, J);
    }
    function o(N, O) {
      let J = N.length - 1, U = O - 1, je = -1, le = !1, He, Tt, Ji, Ui, Gi = [];
      for (; ++U <= J; ) {
        let Ye = N[U];
        switch (Ye[1].type) {
          case "listUnordered":
          case "listOrdered":
          case "blockQuote": {
            Ye[0] === "enter" ? je++ : je--, Ui = void 0;
            break;
          }
          case "lineEndingBlank": {
            Ye[0] === "enter" && (He && !Ui && !je && !Ji && (Ji = U), Ui = void 0);
            break;
          }
          case "linePrefix":
          case "listItemValue":
          case "listItemMarker":
          case "listItemPrefix":
          case "listItemPrefixWhitespace":
            break;
          default:
            Ui = void 0;
        }
        if (!je && Ye[0] === "enter" && Ye[1].type === "listItemPrefix" || je === -1 && Ye[0] === "exit" && (Ye[1].type === "listUnordered" || Ye[1].type === "listOrdered")) {
          if (He) {
            let Ir = U;
            for (Tt = void 0; Ir--; ) {
              let $t = N[Ir];
              if ($t[1].type === "lineEnding" || $t[1].type === "lineEndingBlank") {
                if ($t[0] === "exit") continue;
                Tt && (N[Tt][1].type = "lineEndingBlank", le = !0), $t[1].type = "lineEnding", Tt = Ir;
              } else if (!($t[1].type === "linePrefix" || $t[1].type === "blockQuotePrefix" || $t[1].type === "blockQuotePrefixWhitespace" || $t[1].type === "blockQuoteMarker" || $t[1].type === "listItemIndent"))
                break;
            }
            Ji && (!Tt || Ji < Tt) && (He._spread = !0), He.end = Object.assign({}, Tt ? N[Tt][1].start : Ye[1].end), Gi.push({
              at: Tt || U,
              event: ["exit", He, Ye[2]]
            });
          }
          if (Ye[1].type === "listItemPrefix") {
            let Ir = {
              type: "listItem",
              _spread: !1,
              start: Object.assign({}, Ye[1].start),
              // @ts-expect-error: we\u2019ll add `end` in a second.
              end: void 0
            };
            He = Ir, Gi.push({
              at: U,
              event: ["enter", Ir, Ye[2]]
            }), Ji = void 0, Ui = !0;
          }
        }
      }
      let Sh = N.splice(O), ka = 0;
      for (U = -1; ++U < Sh.length; ) {
        for (; ka < Gi.length && Gi[ka].at === O + U; )
          N.push(Gi[ka++].event);
        N.push(Sh[U]);
      }
      N[O][1]._spread = le;
    }
    function s(N, O) {
      return J;
      function J(U) {
        a.call(this, N(U), U), O && O.call(this, U);
      }
    }
    function l() {
      this.stack.push({
        type: "fragment",
        children: []
      });
    }
    function a(N, O, J) {
      this.stack[this.stack.length - 1].children.push(N), this.stack.push(N), this.tokenStack.push([O, J || void 0]), N.position = {
        start: yn(O.start),
        // @ts-expect-error: `end` will be patched later.
        end: void 0
      };
    }
    function u(N) {
      return O;
      function O(J) {
        N && N.call(this, J), c.call(this, J);
      }
    }
    function c(N, O) {
      let J = this.stack.pop(), U = this.tokenStack.pop();
      if (!U)
        throw new Error("Cannot close `" + N.type + "` (" + gn({
          start: N.start,
          end: N.end
        }) + "): it\u2019s not open");
      U[0].type !== N.type && (O ? O.call(this, N, U[0]) : (U[1] || up).call(this, N, U[0])), J.position.end = yn(N.end);
    }
    function f() {
      return Kt(this.stack.pop());
    }
    function h() {
      this.data.expectingFirstListItemValue = !0;
    }
    function p(N) {
      if (this.data.expectingFirstListItemValue) {
        let O = this.stack[this.stack.length - 2];
        O.start = Number.parseInt(this.sliceSerialize(N), 10), this.data.expectingFirstListItemValue = void 0;
      }
    }
    function d() {
      let N = this.resume(), O = this.stack[this.stack.length - 1];
      O.lang = N;
    }
    function m() {
      let N = this.resume(), O = this.stack[this.stack.length - 1];
      O.meta = N;
    }
    function y() {
      this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0);
    }
    function g() {
      let N = this.resume(), O = this.stack[this.stack.length - 1];
      O.value = N.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0;
    }
    function M() {
      let N = this.resume(), O = this.stack[this.stack.length - 1];
      O.value = N.replace(/(\r?\n|\r)$/g, "");
    }
    function w(N) {
      let O = this.resume(), J = this.stack[this.stack.length - 1];
      J.label = O, J.identifier = Ae(this.sliceSerialize(N)).toLowerCase();
    }
    function T() {
      let N = this.resume(), O = this.stack[this.stack.length - 1];
      O.title = N;
    }
    function R() {
      let N = this.resume(), O = this.stack[this.stack.length - 1];
      O.url = N;
    }
    function C(N) {
      let O = this.stack[this.stack.length - 1];
      if (!O.depth) {
        let J = this.sliceSerialize(N).length;
        O.depth = J;
      }
    }
    function L() {
      this.data.setextHeadingSlurpLineEnding = !0;
    }
    function P(N) {
      let O = this.stack[this.stack.length - 1];
      O.depth = this.sliceSerialize(N).codePointAt(0) === 61 ? 1 : 2;
    }
    function K() {
      this.data.setextHeadingSlurpLineEnding = void 0;
    }
    function S(N) {
      let J = this.stack[this.stack.length - 1].children, U = J[J.length - 1];
      (!U || U.type !== "text") && (U = Ux(), U.position = {
        start: yn(N.start),
        // @ts-expect-error: we\u2019ll add `end` later.
        end: void 0
      }, J.push(U)), this.stack.push(U);
    }
    function ie(N) {
      let O = this.stack.pop();
      O.value += this.sliceSerialize(N), O.position.end = yn(N.end);
    }
    function oe(N) {
      let O = this.stack[this.stack.length - 1];
      if (this.data.atHardBreak) {
        let J = O.children[O.children.length - 1];
        J.position.end = yn(N.end), this.data.atHardBreak = void 0;
        return;
      }
      !this.data.setextHeadingSlurpLineEnding && e.canContainEols.includes(O.type) && (S.call(this, N), ie.call(this, N));
    }
    function B() {
      this.data.atHardBreak = !0;
    }
    function X() {
      let N = this.resume(), O = this.stack[this.stack.length - 1];
      O.value = N;
    }
    function G() {
      let N = this.resume(), O = this.stack[this.stack.length - 1];
      O.value = N;
    }
    function ue() {
      let N = this.resume(), O = this.stack[this.stack.length - 1];
      O.value = N;
    }
    function me() {
      let N = this.stack[this.stack.length - 1];
      if (this.data.inReference) {
        let O = this.data.referenceType || "shortcut";
        N.type += "Reference", N.referenceType = O, delete N.url, delete N.title;
      } else
        delete N.identifier, delete N.label;
      this.data.referenceType = void 0;
    }
    function mt() {
      let N = this.stack[this.stack.length - 1];
      if (this.data.inReference) {
        let O = this.data.referenceType || "shortcut";
        N.type += "Reference", N.referenceType = O, delete N.url, delete N.title;
      } else
        delete N.identifier, delete N.label;
      this.data.referenceType = void 0;
    }
    function It(N) {
      let O = this.sliceSerialize(N), J = this.stack[this.stack.length - 2];
      J.label = Ks(O), J.identifier = Ae(O).toLowerCase();
    }
    function k() {
      let N = this.stack[this.stack.length - 1], O = this.resume(), J = this.stack[this.stack.length - 1];
      if (this.data.inReference = !0, J.type === "link") {
        let U = N.children;
        J.children = U;
      } else
        J.alt = O;
    }
    function lt() {
      let N = this.resume(), O = this.stack[this.stack.length - 1];
      O.url = N;
    }
    function Ft() {
      let N = this.resume(), O = this.stack[this.stack.length - 1];
      O.title = N;
    }
    function x() {
      this.data.inReference = void 0;
    }
    function Qe() {
      this.data.referenceType = "collapsed";
    }
    function Mr(N) {
      let O = this.resume(), J = this.stack[this.stack.length - 1];
      J.label = O, J.identifier = Ae(this.sliceSerialize(N)).toLowerCase(), this.data.referenceType = "full";
    }
    function Ts(N) {
      this.data.characterReferenceType = N.type;
    }
    function As(N) {
      let O = this.sliceSerialize(N), J = this.data.characterReferenceType, U;
      J ? (U = Ds(O, J === "characterReferenceMarkerNumeric" ? 10 : 16), this.data.characterReferenceType = void 0) : U = Br(O);
      let je = this.stack[this.stack.length - 1];
      je.value += U;
    }
    function Ce(N) {
      let O = this.stack.pop();
      O.position.end = yn(N.end);
    }
    function Ki(N) {
      ie.call(this, N);
      let O = this.stack[this.stack.length - 1];
      O.url = this.sliceSerialize(N);
    }
    function _t(N) {
      ie.call(this, N);
      let O = this.stack[this.stack.length - 1];
      O.url = "mailto:" + this.sliceSerialize(N);
    }
    function Nr() {
      return {
        type: "blockquote",
        children: [],
        position: void 0
      };
    }
    function Bn() {
      return {
        type: "code",
        lang: null,
        meta: null,
        value: "",
        position: void 0
      };
    }
    function ya() {
      return {
        type: "inlineCode",
        value: "",
        position: void 0
      };
    }
    function jx() {
      return {
        type: "definition",
        identifier: "",
        label: null,
        title: null,
        url: "",
        position: void 0
      };
    }
    function Hx() {
      return {
        type: "emphasis",
        children: [],
        position: void 0
      };
    }
    function kh() {
      return {
        type: "heading",
        // @ts-expect-error `depth` will be set later.
        depth: 0,
        children: [],
        position: void 0
      };
    }
    function xh() {
      return {
        type: "break",
        position: void 0
      };
    }
    function bh() {
      return {
        type: "html",
        value: "",
        position: void 0
      };
    }
    function Wx() {
      return {
        type: "image",
        title: null,
        url: "",
        alt: null,
        position: void 0
      };
    }
    function wh() {
      return {
        type: "link",
        title: null,
        url: "",
        children: [],
        position: void 0
      };
    }
    function Ch(N) {
      return {
        type: "list",
        ordered: N.type === "listOrdered",
        start: null,
        spread: N._spread,
        children: [],
        position: void 0
      };
    }
    function qx(N) {
      return {
        type: "listItem",
        spread: N._spread,
        checked: null,
        children: [],
        position: void 0
      };
    }
    function Kx() {
      return {
        type: "paragraph",
        children: [],
        position: void 0
      };
    }
    function Jx() {
      return {
        type: "strong",
        children: [],
        position: void 0
      };
    }
    function Ux() {
      return {
        type: "text",
        value: "",
        position: void 0
      };
    }
    function Gx() {
      return {
        type: "thematicBreak",
        position: void 0
      };
    }
  }
  function yn(t) {
    return {
      line: t.line,
      column: t.column,
      offset: t.offset
    };
  }
  function fp(t, e) {
    let n = -1;
    for (; ++n < e.length; ) {
      let r = e[n];
      Array.isArray(r) ? fp(t, r) : Pw(t, r);
    }
  }
  function Pw(t, e) {
    let n;
    for (n in e)
      if (cp.call(e, n))
        switch (n) {
          case "canContainEols": {
            let r = e[n];
            r && t[n].push(...r);
            break;
          }
          case "transforms": {
            let r = e[n];
            r && t[n].push(...r);
            break;
          }
          case "afterExit":
          case "beforeEnter": {
            let r = e[n];
            r && t[n].push(r);
            break;
          }
          case "enter":
          case "exit": {
            let r = e[n];
            r && Object.assign(t[n], r);
            break;
          }
        }
  }
  function up(t, e) {
    throw t ? new Error("Cannot close `" + t.type + "` (" + gn({
      start: t.start,
      end: t.end
    }) + "): a different token (`" + e.type + "`, " + gn({
      start: e.start,
      end: e.end
    }) + ") is open") : new Error("Cannot close document, a token (`" + e.type + "`, " + gn({
      start: e.start,
      end: e.end
    }) + ") is still open");
  }

  // node_modules/remark-parse/lib/index.js
  function Fr(t) {
    let e = this;
    e.parser = n;
    function n(r) {
      return Ba(r, {
        ...e.data("settings"),
        ...t,
        // Note: these options are not in the readme.
        // The goal is for them to be set by plugins on `data` instead of being
        // passed by users.
        extensions: e.data("micromarkExtensions") || [],
        mdastExtensions: e.data("fromMarkdownExtensions") || []
      });
    }
  }

  // node_modules/unist-util-is/lib/index.js
  var kn = (
    // Note: overloads in JSDoc can\u2019t yet use different `@template`s.
    /**
     * @type {(
     *   (<Condition extends string>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & {type: Condition}) &
     *   (<Condition extends Props>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Condition) &
     *   (<Condition extends TestFunction>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Predicate<Condition, Node>) &
     *   ((test?: null | undefined) => (node?: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node) &
     *   ((test?: Test) => Check)
     * )}
     */
    /**
     * @param {Test} [test]
     * @returns {Check}
     */
    (function(t) {
      if (t == null)
        return Fw;
      if (typeof t == "function")
        return Js(t);
      if (typeof t == "object")
        return Array.isArray(t) ? Lw(t) : (
          // Cast because `ReadonlyArray` goes into the above but `isArray`
          // narrows to `Array`.
          zw(
            /** @type {Props} */
            t
          )
        );
      if (typeof t == "string")
        return Bw(t);
      throw new Error("Expected function, string, or object as test");
    })
  );
  function Lw(t) {
    let e = [], n = -1;
    for (; ++n < t.length; )
      e[n] = kn(t[n]);
    return Js(r);
    function r(...i) {
      let o = -1;
      for (; ++o < e.length; )
        if (e[o].apply(this, i)) return !0;
      return !1;
    }
  }
  function zw(t) {
    let e = (
      /** @type {Record<string, unknown>} */
      t
    );
    return Js(n);
    function n(r) {
      let i = (
        /** @type {Record<string, unknown>} */
        /** @type {unknown} */
        r
      ), o;
      for (o in t)
        if (i[o] !== e[o]) return !1;
      return !0;
    }
  }
  function Bw(t) {
    return Js(e);
    function e(n) {
      return n && n.type === t;
    }
  }
  function Js(t) {
    return e;
    function e(n, r, i) {
      return !!(_w(n) && t.call(
        this,
        n,
        typeof r == "number" ? r : void 0,
        i || void 0
      ));
    }
  }
  function Fw() {
    return !0;
  }
  function _w(t) {
    return t !== null && typeof t == "object" && "type" in t;
  }

  // node_modules/mdast-util-phrasing/lib/index.js
  var ao = (
    /** @type {(node?: unknown) => node is Exclude<PhrasingContent, Html>} */
    kn([
      "break",
      "delete",
      "emphasis",
      // To do: next major: removed since footnotes were added to GFM.
      "footnote",
      "footnoteReference",
      "image",
      "imageReference",
      "inlineCode",
      // Enabled by `mdast-util-math`:
      "inlineMath",
      "link",
      "linkReference",
      // Enabled by `mdast-util-mdx`:
      "mdxJsxTextElement",
      // Enabled by `mdast-util-mdx`:
      "mdxTextExpression",
      "strong",
      "text",
      // Enabled by `mdast-util-directive`:
      "textDirective"
    ])
  );

  // node_modules/zwitch/index.js
  var hp = {}.hasOwnProperty;
  function pp(t, e) {
    let n = e || {};
    function r(i, ...o) {
      let s = r.invalid, l = r.handlers;
      if (i && hp.call(i, t)) {
        let a = String(i[t]);
        s = hp.call(l, a) ? l[a] : r.unknown;
      }
      if (s)
        return s.call(this, i, ...o);
    }
    return r.handlers = n.handlers || {}, r.invalid = n.invalid, r.unknown = n.unknown, r;
  }

  // node_modules/mdast-util-to-markdown/lib/configure.js
  var $w = {}.hasOwnProperty;
  function Fa(t, e) {
    let n = -1, r;
    if (e.extensions)
      for (; ++n < e.extensions.length; )
        Fa(t, e.extensions[n]);
    for (r in e)
      if ($w.call(e, r))
        switch (r) {
          case "extensions":
            break;
          /* c8 ignore next 4 */
          case "unsafe": {
            dp(t[r], e[r]);
            break;
          }
          case "join": {
            dp(t[r], e[r]);
            break;
          }
          case "handlers": {
            Vw(t[r], e[r]);
            break;
          }
          default:
            t.options[r] = e[r];
        }
    return t;
  }
  function dp(t, e) {
    e && t.push(...e);
  }
  function Vw(t, e) {
    e && Object.assign(t, e);
  }

  // node_modules/mdast-util-to-markdown/lib/handle/blockquote.js
  function mp(t, e, n, r) {
    let i = n.enter("blockquote"), o = n.createTracker(r);
    o.move("> "), o.shift(2);
    let s = n.indentLines(
      n.containerFlow(t, o.current()),
      jw
    );
    return i(), s;
  }
  function jw(t, e, n) {
    return ">" + (n ? "" : " ") + t;
  }

  // node_modules/mdast-util-to-markdown/lib/util/pattern-in-scope.js
  function Us(t, e) {
    return gp(t, e.inConstruct, !0) && !gp(t, e.notInConstruct, !1);
  }
  function gp(t, e, n) {
    if (typeof e == "string" && (e = [e]), !e || e.length === 0)
      return n;
    let r = -1;
    for (; ++r < e.length; )
      if (t.includes(e[r]))
        return !0;
    return !1;
  }

  // node_modules/mdast-util-to-markdown/lib/handle/break.js
  function _a(t, e, n, r) {
    let i = -1;
    for (; ++i < n.unsafe.length; ) {
      let o = n.unsafe[i];
      if (o.character === `
` && !o.before && !o.after && Us(n.stack, o))
        return /[\t ]/.test(r.before) ? "" : " ";
    }
    return `\\
`;
  }

  // node_modules/longest-streak/index.js
  function yp(t, e) {
    let n = String(t), r = n.indexOf(e), i = r, o = 0, s = 0;
    if (typeof e != "string")
      throw new TypeError("Expected substring");
    for (; r !== -1; )
      r === i ? ++o > s && (s = o) : o = 1, i = r + e.length, r = n.indexOf(e, i);
    return s;
  }

  // node_modules/mdast-util-to-markdown/lib/util/format-code-as-indented.js
  function _r(t, e) {
    return !!(e.options.fences === !1 && t.value && // If there\u2019s no info\u2026
    !t.lang && // And there\u2019s a non-whitespace character\u2026
    /[^\n\r ]/.test(t.value) && // And the value doesn\u2019t start or end in a blank\u2026
    !/^[\t ]*(?:[\n\r]|$)|(?:^|[\n\r])[\t ]*$/.test(t.value));
  }

  // node_modules/mdast-util-to-markdown/lib/util/check-fence.js
  function kp(t) {
    let e = t.options.fence || "`";
    if (e !== "`" && e !== "~")
      throw new Error(
        "Cannot serialize code with `" + e + "` for `options.fence`, expected `` ` `` or `~`"
      );
    return e;
  }

  // node_modules/mdast-util-to-markdown/lib/handle/code.js
  function xp(t, e, n, r) {
    let i = kp(n), o = t.value || "";
    if (_r(t, n)) {
      let f = n.enter("codeIndented"), h = n.indentLines(o, Hw);
      return f(), h;
    }
    let s = n.createTracker(r), l = i.repeat(Math.max(yp(o, i) + 1, 3)), a = n.enter("codeFenced"), u = i === "`" ? "GraveAccent" : "Tilde", c = s.move(l);
    if (t.lang) {
      let f = n.enter(`codeFencedLang${u}`);
      c += s.move(
        n.safe(t.lang, {
          before: c,
          after: " ",
          encode: ["`"],
          ...s.current()
        })
      ), f();
    }
    if (t.lang && t.meta) {
      let f = n.enter(`codeFencedMeta${u}`);
      c += s.move(" "), c += s.move(
        n.safe(t.meta, {
          before: c,
          after: `
`,
          encode: ["`"],
          ...s.current()
        })
      ), f();
    }
    return c += s.move(`
`), o && (c += s.move(o + `
`)), c += s.move(l), a(), c;
  }
  function Hw(t, e, n) {
    return (n ? "" : "    ") + t;
  }

  // node_modules/mdast-util-to-markdown/lib/util/check-quote.js
  function $r(t) {
    let e = t.options.quote || '"';
    if (e !== '"' && e !== "'")
      throw new Error(
        "Cannot serialize title with `" + e + "` for `options.quote`, expected `\"`, or `'`"
      );
    return e;
  }

  // node_modules/mdast-util-to-markdown/lib/handle/definition.js
  function bp(t, e, n, r) {
    let i = $r(n), o = i === '"' ? "Quote" : "Apostrophe", s = n.enter("definition"), l = n.enter("label"), a = n.createTracker(r), u = a.move("[");
    return u += a.move(
      n.safe(n.associationId(t), {
        before: u,
        after: "]",
        ...a.current()
      })
    ), u += a.move("]: "), l(), // If there\u2019s no url, or\u2026
    !t.url || // If there are control characters, whitespace, or a leading `<`.
    /^<|[\0- \u007F]/.test(t.url) ? (l = n.enter("destinationLiteral"), u += a.move("<"), u += a.move(
      n.safe(t.url, { before: u, after: ">", ...a.current() })
    ), u += a.move(">")) : (l = n.enter("destinationRaw"), u += a.move(
      n.safe(t.url, {
        before: u,
        after: t.title ? " " : `
`,
        ...a.current()
      })
    )), l(), t.title && (l = n.enter(`title${o}`), u += a.move(" " + i), u += a.move(
      n.safe(t.title, {
        before: u,
        after: i,
        ...a.current()
      })
    ), u += a.move(i), l()), s(), u;
  }

  // node_modules/mdast-util-to-markdown/lib/util/check-emphasis.js
  function wp(t) {
    let e = t.options.emphasis || "*";
    if (e !== "*" && e !== "_")
      throw new Error(
        "Cannot serialize emphasis with `" + e + "` for `options.emphasis`, expected `*`, or `_`"
      );
    return e;
  }

  // node_modules/mdast-util-to-markdown/lib/util/character.js
  function uo(t) {
    let e = t.codePointAt(0);
    return e === void 0 ? "" : String.fromCodePoint(e);
  }
  function Hn(t) {
    let e = t.codePointAt(t.length - 2);
    return e !== void 0 && e > 65535 ? t.slice(-2) : t.slice(-1);
  }

  // node_modules/mdast-util-to-markdown/lib/util/encode-character-reference.js
  function Vr(t) {
    return "&#x" + t.toString(16).toUpperCase() + ";";
  }

  // node_modules/mdast-util-to-markdown/lib/util/encode-info.js
  function $a(t, e, n) {
    let r = Le(t), i = Le(e);
    return r === void 0 ? i === void 0 ? (
      // Letter inside:
      // we have to encode *both* letters for `_` as it is looser.
      // it already forms for `*` (and GFMs `~`).
      n === "_" ? { inside: !0, outside: !0 } : { inside: !1, outside: !1 }
    ) : i === 1 ? (
      // Whitespace inside: encode both (letter, whitespace).
      { inside: !0, outside: !0 }
    ) : (
      // Punctuation inside: encode outer (letter)
      { inside: !1, outside: !0 }
    ) : r === 1 ? i === void 0 ? (
      // Letter inside: already forms.
      { inside: !1, outside: !1 }
    ) : i === 1 ? (
      // Whitespace inside: encode both (whitespace).
      { inside: !0, outside: !0 }
    ) : (
      // Punctuation inside: already forms.
      { inside: !1, outside: !1 }
    ) : i === void 0 ? (
      // Letter inside: already forms.
      { inside: !1, outside: !1 }
    ) : i === 1 ? (
      // Whitespace inside: encode inner (whitespace).
      { inside: !0, outside: !1 }
    ) : (
      // Punctuation inside: already forms.
      { inside: !1, outside: !1 }
    );
  }

  // node_modules/mdast-util-to-markdown/lib/util/html-kind.js
  function co(t) {
    if (t.charCodeAt(0) !== 60) return;
    let e = t.charCodeAt(1);
    if (e === 33) {
      let l = t.charCodeAt(2);
      return l === 45 ? 2 : l === 91 ? 5 : ce(l) ? 4 : void 0;
    }
    if (e === 63) return 3;
    let n = e === 47, r = n ? 2 : 1, i = r, o = t.charCodeAt(i);
    if (!ce(o)) return;
    for (; o === 45 || fe(o); )
      o = t.charCodeAt(++i);
    let s = t.slice(r, i).toLowerCase();
    return !n && o !== 47 && so.includes(s) ? 1 : Ws.includes(s) ? 6 : 7;
  }

  // node_modules/mdast-util-to-markdown/lib/util/container-phrasing.js
  var Sp = /* @__PURE__ */ new Map([
    ["*", !1],
    ["_", !0]
  ]);
  function Ww(t, e, n) {
    let r = /* @__PURE__ */ new Set();
    for (let o of t) {
      let s = n.get(o);
      if (s && o.attention && e.some((l) => l.attention === o.attention))
        for (let l of s.tokens)
          r.add(l.attention);
    }
    let i = [];
    for (let o of t)
      o.attention && r.delete(o.attention) && i.push(o.attention);
    return i.reverse(), i;
  }
  function Mp(t, e, n) {
    let r = [], i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = 0;
    for (; s < t.length; ) {
      if (!t[s].attention) {
        s++;
        continue;
      }
      let l = t[s].value.charAt(0), a = Sp.get(l), u = s + 1;
      for (; u < t.length && t[u].attention && t[u].value.charAt(0) === l; )
        u++;
      let c = s ? t[s - 1].value : e, f = Le(c.charCodeAt(c.length - 1)), h = Le(
        (u < t.length ? t[u].value : n).charCodeAt(0)
      ), p = !h || h === 2 && !!f, d = !f || f === 2 && !!h, m = {
        tokens: t.slice(s, u),
        markers: [],
        start: 0,
        end: 0,
        // Underscores are strict, they cannot open or close inside words.
        open: a ? p && (!!f || !d) : p,
        close: a ? d && (!!h || !p) : d,
        // All builtins can split runs.
        split: a !== void 0
      };
      for (let y of m.tokens) {
        i.set(y, [...m.tokens]), o.set(y, m);
        let g = y.value.length;
        for (; g--; ) m.markers.push(y);
      }
      m.end = m.markers.length, r.push(m), s = u;
    }
    for (Kw(r, i), s = -1; ++s < t.length; ) {
      let l = i.get(t[s]);
      if (l) return { attention: Ww(t, l, o), index: s };
    }
  }
  function Np(t, e, n) {
    return Wn(Ip(t, e, n), n.before, n.after);
  }
  function Gs(t, e) {
    let n = t[e ? 0 : t.length - 1];
    if (!n || n.attention) return;
    let r = e ? uo(n.value) : Hn(n.value), i = Vr(
      /** @type {number} */
      r.codePointAt(0)
    );
    if (e)
      n.value = i + n.value.slice(r.length);
    else {
      let o = n.value.slice(0, n.value.length - r.length), s = 0;
      for (; o.charCodeAt(o.length - 1 - s) === 92; )
        s++;
      s % 2 && (o += "\\"), n.value = o + i;
    }
  }
  function qw(t, e, n, r, i) {
    for (let o of n.attention) {
      let s = e.get(o) || o.sequences[0];
      for (let l of o.sequences) {
        if (l === s) continue;
        let a = new Map(e);
        a.set(o, l);
        let u = Qs(t, a, r, i), c = Mp(u, r, i);
        if (!c || c.index > n.index)
          return { chosen: a, mistake: c, tokens: u };
      }
    }
  }
  function Kw(t, e) {
    let n = /* @__PURE__ */ new Map();
    for (let r of t) {
      let i = r.tokens[0].value.charAt(0), o = n.get(i);
      o || (o = [], n.set(i, o));
      let s = r.close ? o.length : 0;
      for (; s-- && r.start < r.end; ) {
        let l = o[s], a = l.end - l.start, u = r.end - r.start;
        if (r.split ? (
          // The rule of 3, on the sizes that are left.
          (l.close || r.open) && u % 3 && !((a + u) % 3)
        ) : (
          // Others pair whole runs of the same size.
          a !== l.markers.length || a !== u
        ))
          continue;
        let c = r.split ? a > 1 && u > 1 ? 2 : 1 : u, f = l.markers.slice(l.end - c, l.end), h = r.markers.slice(r.start, r.start + c), p = f[0], d = h[0];
        if (
          // Whole sequences:
          // the markers of a sequence are next to each other,
          // so if the first and last marker are of one sequence of that size,
          // all markers are exactly that sequence.
          p === f[c - 1] && p.value.length === c && d === h[c - 1] && d.value.length === c && // Of the same attention, so its opening and closing sequence.
          p.attention === d.attention
        )
          e.delete(p), e.delete(d);
        else {
          let m = [.../* @__PURE__ */ new Set([...f, ...h])];
          for (let y of m) {
            let g = e.get(y);
            g && g.push(...m);
          }
        }
        l.end -= c, r.start += c, l.start === l.end && o.splice(s, 1), s = o.length;
      }
      r.open && r.start < r.end && o.push(r);
    }
  }
  function Jw(t, e, n) {
    if (e.length === 0)
      throw new Error(
        "Cannot serialize `" + t + "` as attention without markers, expected one or more markers"
      );
    if (n.length === 0)
      throw new Error(
        "Cannot serialize `" + t + "` as attention without sizes, expected one or more sizes"
      );
    for (let i of n)
      if (!Number.isSafeInteger(i) || i < 1)
        throw new Error(
          "Cannot serialize `" + t + "` as attention with `" + i + "` as size, expected positive integer"
        );
    let r = [];
    for (let i of e) {
      if (i.length !== 1)
        throw new Error(
          "Cannot serialize `" + t + "` as attention with `" + i + "` as marker, expected a single ascii character"
        );
      if (!Ps(i.charCodeAt(0)))
        throw new Error(
          "Cannot serialize `" + t + "` as attention with `" + i + "` as marker, expected ascii punctuation"
        );
      for (let o of n)
        r.push(i.repeat(o));
    }
    return r;
  }
  function Ip(t, e, n) {
    let r = e.indexStack, i = t.children || [], o = [], s = -1, l = n.before;
    r.push(-1);
    let a = e.createTracker(n);
    for (; ++s < i.length; ) {
      let u = i[s], c;
      if (r[r.length - 1] = s, s + 1 < i.length) {
        let p = e.handle.handlers[i[s + 1].type];
        p && p.peek && (p = p.peek), c = p ? uo(
          p(i[s + 1], t, e, {
            before: "",
            after: "",
            ...a.current()
          })
        ) : "";
      } else
        c = n.after;
      let f = o[o.length - 1];
      typeof f == "string" && (l === "\r" || l === `
`) && u.type === "html" && co(u.value) !== 7 && (o[o.length - 1] = f.replace(/(\r?\n|\r)$/, " "), l = " ", a = e.createTracker(n), a.move(Wn(o, n.before, n.after)));
      let h = e.handle.handlers[u.type];
      if (h && h.attention) {
        let p = fo(
          /** @type {PhrasingParents} */
          u,
          h.attention,
          e,
          a
        );
        if (!p) continue;
        o.push(p), l = Hn(p.sequences[0]);
      } else {
        let p = e.handle(u, t, e, {
          ...a.current(),
          after: c,
          before: l
        });
        if (!p) continue;
        a.move(p), o.push(p), l = Hn(p);
      }
    }
    return r.pop(), o;
  }
  function fo(t, e, n, r) {
    let { construct: i, markers: o, sizes: s } = e(t, n), l = Jw(t.type, o, s), a = l[0], u = n.enter(i), c = n.createTracker(r.current());
    c.move(a);
    let f = Ip(t, n, {
      ...c.current(),
      before: a,
      after: a
    });
    if (u(), f.length !== 0)
      return r.move(a), r.move(Wn(f, a, a)), r.move(a), { children: f, sequences: l };
  }
  function Cp(t, e, n, r) {
    let i = Qs(t, e, n, r), o = Mp(i, n, r);
    for (; o; ) {
      let s = qw(t, e, o, n, r);
      if (!s) return;
      e = s.chosen, i = s.tokens, o = s.mistake;
    }
    return i;
  }
  function Tp(t, e, n, r) {
    let i = n, o = -1;
    for (; ++o < t.length; ) {
      let s = t[o];
      if (typeof s == "string") {
        i = "";
        continue;
      }
      let l = o === t.length - 1 ? r : "", a = s.sequences.find(function(u) {
        let c = u.charAt(0);
        return c !== i.charAt(0) && c !== l.charAt(0) || t.length === 1 && Sp.has(c) && u.length > n.length;
      }) || s.sequences[0];
      a !== s.sequences[0] && e.set(s, a), Tp(s.children, e, a, a), i = a;
    }
  }
  function Qs(t, e, n, r) {
    let i = [], o, s = Hn(n), l = -1;
    for (; ++l < t.length; ) {
      let a = t[l];
      if (typeof a == "string") {
        let w = { value: a, attention: void 0 };
        o && o === uo(a) && Gs([w], !0), o = void 0, i.push(w), w.value && (s = Hn(w.value));
        continue;
      }
      let u = e.get(a) || a.sequences[0], c = u.charAt(0), f = t[l + 1], h = s, p = uo(
        f === void 0 ? r : typeof f == "string" ? f : e.get(f) || f.sequences[0]
      ), d = Qs(a.children, e, u, u), m = d[0].value, y = $a(
        h.charCodeAt(h.length - 1),
        m.charCodeAt(0),
        c
      );
      y.inside && Gs(d, !0);
      let g = Hn(d[d.length - 1].value), M = $a(
        p.charCodeAt(0),
        g.charCodeAt(g.length - 1),
        c
      );
      M.inside && Gs(d, !1), y.outside && h !== `
` && h !== "\r" && Gs(i, !1), M.outside && (o = p), i.push({ value: u, attention: a }, ...d, {
        value: u,
        attention: a
      }), s = u.charAt(u.length - 1);
    }
    return i;
  }
  function Wn(t, e, n) {
    let r = /* @__PURE__ */ new Map();
    Tp(t, r, e, n);
    let i = (
      // Start from guesses (based on the preferred sequences).
      (r.size > 0 ? Cp(t, r, e, n) : void 0) || // If stuck, start from the preferred sequences instead.
      Cp(t, /* @__PURE__ */ new Map(), e, n) || // If stuck again, use the preferred sequences as they are.
      Qs(t, /* @__PURE__ */ new Map(), e, n)
    ), o = "";
    for (let s of i) o += s.value;
    return o;
  }

  // node_modules/mdast-util-to-markdown/lib/handle/emphasis.js
  Ys.attention = Ap;
  Ys.peek = Uw;
  function Ys(t, e, n, r) {
    let i = n.enter("phrasing"), o = fo(t, Ap, n, n.createTracker(r)), s = o ? Wn([o], r.before, r.after) : "";
    return i(), s;
  }
  function Ap(t, e) {
    return {
      construct: "emphasis",
      markers: wp(e) === "*" ? ["*", "_"] : ["_", "*"],
      sizes: [1]
    };
  }
  function Uw(t, e, n) {
    return n.options.emphasis || "*";
  }

  // node_modules/unist-util-visit-parents/lib/index.js
  var Ep = [], Xs = !0, Et = !1, ct = "skip";
  function xn(t, e, n, r) {
    if (!t || typeof t != "object")
      throw new Error("Unexpected value `" + t + "` for `tree`, expected node");
    let i = !0, o, s, l, a;
    if (typeof n == "function" || n && typeof n == "object" ? (o = /** @type {Test} */
    e, s = n, r && (i = !1)) : (s = /** @type {Visitors | Visitor} */
    e, n && (i = !1)), typeof s == "function")
      l = s;
    else if (s && typeof s == "object") {
      if (!(s.enter === null || s.enter === void 0))
        if (typeof s.enter == "function")
          l = s.enter;
        else
          throw new Error(
            "Unexpected value `" + s.enter + "` for `visitors.enter`, expected optional visitor"
          );
      if (typeof s.exit == "function")
        a = s.exit;
      else
        throw new Error(
          "Unexpected value `" + s.exit + "` for `visitors.exit`, expected visitor (pass a visitor directly if you only want an enter visitor)"
        );
    } else
      throw new Error(
        "Unexpected value `" + s + "` for `enter` or `visitors`, expected visitor or object with visitors"
      );
    let u = kn(o), c = i ? 1 : -1;
    f(t, void 0, [])();
    function f(h, p, d) {
      let m = (
        /** @type {Record<string, unknown>} */
        h && typeof h == "object" ? h : {}
      );
      if (typeof m.type == "string") {
        let g = (
          // `hast`
          typeof m.tagName == "string" ? m.tagName : (
            // `xast`
            typeof m.name == "string" ? m.name : void 0
          )
        );
        Object.defineProperty(y, "name", {
          value: "node (" + (h.type + (g ? "<" + g + ">" : "")) + ")"
        });
      }
      return y;
      function y() {
        let g = !o || u(h, p, d[d.length - 1] || void 0), M = Ep;
        if (l && g && (M = vp(l(h, d, p)), M[0] === Et))
          return M;
        if ("children" in h && h.children) {
          let w = (
            /** @type {UnistParent} */
            h
          );
          if (w.children && M[0] !== ct) {
            let T = (i ? -1 : w.children.length) + c, R = [...d, w];
            for (; T > -1 && T < w.children.length; ) {
              let C = w.children[T], L = f(C, T, R)();
              if (L[0] === Et)
                return L;
              T = typeof L[1] == "number" ? L[1] : T + c;
            }
          }
        }
        if (a && g) {
          let w = vp(a(h, d, p));
          if (w[0] === ct)
            throw new Error(
              "Unexpected value `" + w[0] + "` from `exit`, expected `CONTINUE`, `EXIT`, index, or nothing"
            );
          if (w[0] === Et || typeof w[1] == "number")
            return w;
        }
        return M;
      }
    }
  }
  function vp(t) {
    return Array.isArray(t) ? t : typeof t == "number" ? [Xs, t] : t == null ? Ep : [t];
  }

  // node_modules/unist-util-visit/lib/index.js
  function tt(t, e, n, r) {
    let i, o, s;
    typeof n == "function" || n && typeof n == "object" ? (i = /** @type {Test} */
    e, o = n, s = r) : (o = /** @type {Visitor | Visitors} */
    e, s = n), typeof o == "function" ? xn(t, i, Va(o), s) : xn(t, i, Gw(o), s);
  }
  function Gw(t) {
    return !t || typeof t != "object" ? t : {
      enter: typeof t.enter == "function" ? Va(t.enter) : t.enter,
      exit: typeof t.exit == "function" ? Va(t.exit) : t.exit
    };
  }
  function Va(t) {
    return e;
    function e(n, r, i) {
      return t(n, i, r[r.length - 1]);
    }
  }

  // node_modules/mdast-util-to-markdown/lib/util/format-heading-as-setext.js
  function Zs(t, e) {
    let n = !1;
    return tt(t, function(r) {
      if ("value" in r && /\r?\n|\r/.test(r.value) || r.type === "break")
        return n = !0, Et;
    }), !!((!t.depth || t.depth < 3) && Kt(t) && (e.options.setext || n));
  }

  // node_modules/mdast-util-to-markdown/lib/handle/heading.js
  function Op(t, e, n, r) {
    let i = Math.max(Math.min(6, t.depth || 1), 1), o = n.createTracker(r);
    if (Zs(t, n)) {
      let f = n.enter("headingSetext"), h = n.enter("phrasing"), p = n.containerPhrasing(t, {
        ...o.current(),
        before: `
`,
        after: `
`
      });
      return h(), f(), p + `
` + (i === 1 ? "=" : "-").repeat(
        // The whole size\u2026
        p.length - // Minus the position of the character after the last EOL (or
        // 0 if there is none)\u2026
        (Math.max(p.lastIndexOf("\r"), p.lastIndexOf(`
`)) + 1)
      );
    }
    let s = "#".repeat(i), l = n.enter("headingAtx"), a = n.enter("phrasing");
    o.move(s + " ");
    let u = n.containerPhrasing(t, {
      before: "# ",
      after: `
`,
      ...o.current()
    }), c = u.charCodeAt(0);
    return (c === 9 || c === 32) && (u = Vr(c) + u.slice(1)), u = u ? s + " " + u : s, n.options.closeAtx && (u += " " + s), a(), l(), u;
  }

  // node_modules/mdast-util-to-markdown/lib/handle/html.js
  ja.peek = Qw;
  function ja(t) {
    return t.value || "";
  }
  function Qw() {
    return "<";
  }

  // node_modules/mdast-util-to-markdown/lib/handle/image.js
  Ha.peek = Yw;
  function Ha(t, e, n, r) {
    let i = $r(n), o = i === '"' ? "Quote" : "Apostrophe", s = n.enter("image"), l = n.enter("label"), a = n.createTracker(r), u = a.move("![");
    return u += a.move(
      n.safe(t.alt, { before: u, after: "]", ...a.current() })
    ), u += a.move("]("), l(), // If there\u2019s no url but there is a title\u2026
    !t.url && t.title || // If there are control characters, whitespace, or a leading `<`.
    /^<|[\0- \u007F]/.test(t.url) ? (l = n.enter("destinationLiteral"), u += a.move("<"), u += a.move(
      n.safe(t.url, { before: u, after: ">", ...a.current() })
    ), u += a.move(">")) : (l = n.enter("destinationRaw"), u += a.move(
      n.safe(t.url, {
        before: u,
        after: t.title ? " " : ")",
        ...a.current()
      })
    )), l(), t.title && (l = n.enter(`title${o}`), u += a.move(" " + i), u += a.move(
      n.safe(t.title, {
        before: u,
        after: i,
        ...a.current()
      })
    ), u += a.move(i), l()), u += a.move(")"), s(), u;
  }
  function Yw() {
    return "!";
  }

  // node_modules/mdast-util-to-markdown/lib/handle/image-reference.js
  Wa.peek = Xw;
  function Wa(t, e, n, r) {
    let i = t.referenceType, o = n.enter("imageReference"), s = n.enter("label"), l = n.createTracker(r), a = l.move("!["), u = n.safe(t.alt, {
      before: a,
      after: "]",
      ...l.current()
    });
    a += l.move(u + "]["), s();
    let c = n.stack;
    n.stack = c.filter(function(h) {
      return h !== "phrasing";
    }), s = n.enter("reference");
    let f = n.safe(n.associationId(t), {
      before: a,
      after: "]",
      ...l.current()
    });
    return s(), n.stack = c, o(), i === "full" || !u || u !== f ? a += l.move(f + "]") : i === "shortcut" ? a = a.slice(0, -1) : a += l.move("]"), a;
  }
  function Xw() {
    return "!";
  }

  // node_modules/mdast-util-to-markdown/lib/handle/inline-code.js
  qa.peek = Zw;
  function qa(t, e, n) {
    let r = t.value || "", i = "`", o = -1;
    for (; new RegExp("(^|[^`])" + i + "([^`]|$)").test(r); )
      i += "`";
    for (/[^\n\r ]/.test(r) && (/^[\n\r ]/.test(r) && /[\n\r ]$/.test(r) || /^`|`$/.test(r)) && (r = " " + r + " "); ++o < n.unsafe.length; ) {
      let s = n.unsafe[o], l = n.compilePattern(s);
      if (!s.atBreak) continue;
      let a;
      for (; a = l.exec(r); ) {
        let u = a.index;
        r.charCodeAt(u) === 10 && r.charCodeAt(u - 1) === 13 && u--, r = r.slice(0, u) + " " + r.slice(a.index + 1);
      }
    }
    return i + r + i;
  }
  function Zw() {
    return "`";
  }

  // node_modules/mdast-util-to-markdown/lib/util/format-link-as-autolink.js
  function Ka(t, e) {
    let n = Kt(t);
    return !!(!e.options.resourceLink && // If there\u2019s a url\u2026
    t.url && // And there\u2019s no title\u2026
    !t.title && // And the content of `node` is a single text node\u2026
    t.children && t.children.length === 1 && t.children[0].type === "text" && // And if the url is the same as the content\u2026
    (n === t.url || "mailto:" + n === t.url) && // And that starts w/ a protocol\u2026
    /^[a-z][+\-.a-z]+:/i.test(t.url) && // And that doesn\u2019t contain ASCII control codes (character escapes and
    // references don\u2019t work), space, or angle brackets\u2026
    !/[\0- <>\u007F]/.test(t.url));
  }

  // node_modules/mdast-util-to-markdown/lib/handle/link.js
  Ja.peek = e0;
  function Ja(t, e, n, r) {
    let i = $r(n), o = i === '"' ? "Quote" : "Apostrophe", s = n.createTracker(r);
    if (Ka(t, n)) {
      let d = n.stack;
      n.stack = d.filter(function(g) {
        return g !== "phrasing";
      });
      let m = n.enter("autolink"), y = s.move("<");
      return y += s.move(
        n.containerPhrasing(t, {
          before: y,
          after: ">",
          ...s.current()
        })
      ), y += s.move(">"), m(), n.stack = d, y;
    }
    let l = n.enter("link"), a = n.enter("label"), u = s.move("["), c = n.containerPhrasing(t, {
      before: u,
      after: "](",
      ...s.current()
    });
    u += s.move(c), a(), u += s.move("](");
    let f = /^<|[\0- \u007F]/.test(t.url), h = r.before.charAt(r.before.length - 1), p = t.title || void 0;
    if (!p && !f && (h === `
` || h === "\r")) {
      let d = 0;
      for (; d < c.length && c.charCodeAt(d) !== 93; )
        d += c.charCodeAt(d) === 92 ? 2 : 1;
      c.charCodeAt(d + 1) === 58 && (p = "");
    }
    return /* If there\u2019s no url but there is a title\u2026 */ !t.url && typeof p == "string" || // If there are control characters or whitespace.
    f ? (a = n.enter("destinationLiteral"), u += s.move("<"), u += s.move(
      n.safe(t.url, { before: u, after: ">", ...s.current() })
    ), u += s.move(">")) : (a = n.enter("destinationRaw"), u += s.move(
      n.safe(t.url, {
        before: u,
        after: typeof p == "string" ? " " : ")",
        ...s.current()
      })
    )), a(), typeof p == "string" && (a = n.enter(`title${o}`), u += s.move(" " + i), u += s.move(
      n.safe(p, {
        before: u,
        after: i,
        ...s.current()
      })
    ), u += s.move(i), a()), u += s.move(")"), l(), u;
  }
  function e0(t, e, n) {
    return Ka(t, n) ? "<" : "[";
  }

  // node_modules/mdast-util-to-markdown/lib/handle/link-reference.js
  Ua.peek = t0;
  function Ua(t, e, n, r) {
    let i = t.referenceType, o = n.enter("linkReference"), s = n.enter("label"), l = n.createTracker(r), a = l.move("["), u = n.containerPhrasing(t, {
      before: a,
      after: "]",
      ...l.current()
    });
    a += l.move(u + "]["), s();
    let c = n.stack;
    n.stack = c.filter(function(h) {
      return h !== "phrasing";
    }), s = n.enter("reference");
    let f = n.safe(n.associationId(t), {
      before: a,
      after: "]",
      ...l.current()
    });
    return s(), n.stack = c, o(), i === "full" || !u || u !== f ? a += l.move(f + "]") : i === "shortcut" ? a = a.slice(0, -1) : a += l.move("]"), a;
  }
  function t0() {
    return "[";
  }

  // node_modules/mdast-util-to-markdown/lib/util/check-bullet.js
  function jr(t) {
    let e = t.options.bullet || "*";
    if (e !== "*" && e !== "+" && e !== "-")
      throw new Error(
        "Cannot serialize items with `" + e + "` for `options.bullet`, expected `*`, `+`, or `-`"
      );
    return e;
  }

  // node_modules/mdast-util-to-markdown/lib/util/check-bullet-other.js
  function Rp(t) {
    let e = jr(t), n = t.options.bulletOther;
    if (!n)
      return e === "*" ? "-" : "*";
    if (n !== "*" && n !== "+" && n !== "-")
      throw new Error(
        "Cannot serialize items with `" + n + "` for `options.bulletOther`, expected `*`, `+`, or `-`"
      );
    if (n === e)
      throw new Error(
        "Expected `bullet` (`" + e + "`) and `bulletOther` (`" + n + "`) to be different"
      );
    return n;
  }

  // node_modules/mdast-util-to-markdown/lib/util/check-bullet-ordered.js
  function Dp(t) {
    let e = t.options.bulletOrdered || ".";
    if (e !== "." && e !== ")")
      throw new Error(
        "Cannot serialize items with `" + e + "` for `options.bulletOrdered`, expected `.` or `)`"
      );
    return e;
  }

  // node_modules/mdast-util-to-markdown/lib/util/check-rule.js
  function Hr(t) {
    let e = t.options.rule || "*";
    if (e !== "*" && e !== "-" && e !== "_")
      throw new Error(
        "Cannot serialize rules with `" + e + "` for `options.rule`, expected `*`, `-`, or `_`"
      );
    return e;
  }

  // node_modules/mdast-util-to-markdown/lib/handle/list.js
  function Pp(t, e, n, r) {
    let i = n.enter("list"), o = n.bulletCurrent, s = t.ordered ? Dp(n) : jr(n), l = t.ordered ? s === "." ? ")" : "." : Rp(n), a = e && n.bulletLastUsed ? s === n.bulletLastUsed : !1;
    if (!t.ordered) {
      let c = t.children ? t.children[0] : void 0;
      if (
        // Bullet could be used as a thematic break marker:
        (s === "*" || s === "-") && // Empty first list item:
        c && (!c.children || !c.children[0]) && // Directly in two other list items:
        n.stack[n.stack.length - 1] === "list" && n.stack[n.stack.length - 2] === "listItem" && n.stack[n.stack.length - 3] === "list" && n.stack[n.stack.length - 4] === "listItem" && // That are each the first child.
        n.indexStack[n.indexStack.length - 1] === 0 && n.indexStack[n.indexStack.length - 2] === 0 && n.indexStack[n.indexStack.length - 3] === 0 && (a = !0), Hr(n) === s && c
      ) {
        let f = -1;
        for (; ++f < t.children.length; ) {
          let h = t.children[f];
          if (h && h.type === "listItem" && h.children && h.children[0] && h.children[0].type === "thematicBreak") {
            a = !0;
            break;
          }
        }
      }
    }
    a && (s = l), n.bulletCurrent = s;
    let u = n.containerFlow(t, r);
    return n.bulletLastUsed = s, n.bulletCurrent = o, i(), u;
  }

  // node_modules/mdast-util-to-markdown/lib/util/check-list-item-indent.js
  function Lp(t) {
    let e = t.options.listItemIndent || "one";
    if (e !== "tab" && e !== "one" && e !== "mixed")
      throw new Error(
        "Cannot serialize items with `" + e + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`"
      );
    return e;
  }

  // node_modules/mdast-util-to-markdown/lib/handle/list-item.js
  function zp(t, e, n, r) {
    let i = Lp(n), o = n.bulletCurrent || jr(n);
    e && e.type === "list" && e.ordered && (o = (typeof e.start == "number" && e.start > -1 ? e.start : 1) + (n.options.incrementListMarker === !1 ? 0 : e.children.indexOf(t)) + o);
    let s = o.length + 1;
    (i === "tab" || i === "mixed" && (e && e.type === "list" && e.spread || t.spread)) && (s = Math.ceil(s / 4) * 4);
    let l = n.createTracker(r);
    l.move(o + " ".repeat(s - o.length)), l.shift(s);
    let a = n.enter("listItem"), u = n.indentLines(
      n.containerFlow(t, l.current()),
      c
    );
    return a(), u;
    function c(f, h, p) {
      return h ? (p ? "" : " ".repeat(s)) + f : (p ? o : o + " ".repeat(s - o.length)) + f;
    }
  }

  // node_modules/mdast-util-to-markdown/lib/handle/paragraph.js
  function Bp(t, e, n, r) {
    let i = n.enter("paragraph"), o = n.enter("phrasing"), s = n.containerPhrasing(t, r);
    return o(), i(), s;
  }

  // node_modules/mdast-util-to-markdown/lib/handle/root.js
  function Fp(t, e, n, r) {
    if (!t.children.some(function(l) {
      return ao(l);
    })) return n.containerFlow(t, r);
    let o = n.enter("phrasing"), s = n.containerPhrasing(t, r);
    return o(), s;
  }

  // node_modules/mdast-util-to-markdown/lib/util/check-strong.js
  function _p(t) {
    let e = t.options.strong || "*";
    if (e !== "*" && e !== "_")
      throw new Error(
        "Cannot serialize strong with `" + e + "` for `options.strong`, expected `*`, or `_`"
      );
    return e;
  }

  // node_modules/mdast-util-to-markdown/lib/handle/strong.js
  el.attention = $p;
  el.peek = n0;
  function el(t, e, n, r) {
    let i = n.enter("phrasing"), o = fo(t, $p, n, n.createTracker(r)), s = o ? Wn([o], r.before, r.after) : "";
    return i(), s;
  }
  function $p(t, e) {
    return {
      construct: "strong",
      markers: _p(e) === "*" ? ["*", "_"] : ["_", "*"],
      sizes: [2]
    };
  }
  function n0(t, e, n) {
    return n.options.strong || "*";
  }

  // node_modules/mdast-util-to-markdown/lib/handle/text.js
  function Vp(t, e, n, r) {
    let i = e ? e.children : [], o = n.indexStack[n.indexStack.length - 1];
    return n.safe(t.value, {
      ...r,
      afterNode: i[o + 1],
      beforeNode: i[o - 1]
    });
  }

  // node_modules/mdast-util-to-markdown/lib/util/check-rule-repetition.js
  function jp(t) {
    let e = t.options.ruleRepetition || 3;
    if (e < 3)
      throw new Error(
        "Cannot serialize rules with repetition `" + e + "` for `options.ruleRepetition`, expected `3` or more"
      );
    return e;
  }

  // node_modules/mdast-util-to-markdown/lib/handle/thematic-break.js
  function Hp(t, e, n) {
    let r = (Hr(n) + (n.options.ruleSpaces ? " " : "")).repeat(jp(n));
    return n.options.ruleSpaces ? r.slice(0, -1) : r;
  }

  // node_modules/mdast-util-to-markdown/lib/handle/index.js
  var bn = {
    blockquote: mp,
    break: _a,
    code: xp,
    definition: bp,
    emphasis: Ys,
    hardBreak: _a,
    heading: Op,
    html: ja,
    image: Ha,
    imageReference: Wa,
    inlineCode: qa,
    link: Ja,
    linkReference: Ua,
    list: Pp,
    listItem: zp,
    paragraph: Bp,
    root: Fp,
    strong: el,
    text: Vp,
    thematicBreak: Hp
  };

  // node_modules/mdast-util-to-markdown/lib/join.js
  var Wp = [r0];
  function r0(t, e, n, r) {
    if (e.type === "code" && _r(e, r) && (t.type === "list" || t.type === e.type && _r(t, r)))
      return !1;
    if ("spread" in n && typeof n.spread == "boolean") {
      if (n.spread) return 1;
      if (t.type === "html") {
        let o = co(t.value);
        if (o === void 0 || o === 6 || o === 7) return 1;
      }
      if (t.type === "blockquote" && e.type === "blockquote" || (t.type === "definition" || t.type === "paragraph") && e.type === "list" && (e.ordered && typeof e.start == "number" && e.start !== 1 || e.children.length > 0 && e.children[0].children.length === 0) || t.type === "paragraph" && e.type === "thematicBreak" && Hr(r) === "-" && !r.options.ruleSpaces)
        return 1;
      let i = t;
      for (; (i.type === "blockquote" || i.type === "list" || i.type === "listItem") && i.children.length > 0; )
        i = i.children[i.children.length - 1];
      if (i.type !== "definition" && i.type !== "paragraph") return 0;
      if (e.type === "code" && _r(e, r)) return 1;
      if (e.type === "html") {
        let o = co(e.value);
        if (o === void 0 || o === 7) return 1;
      }
      return (t.type === "paragraph" || t !== i) && (e.type === "definition" || e.type === "heading" && Zs(e, r) || e.type === "paragraph") ? 1 : 0;
    }
  }

  // node_modules/mdast-util-to-markdown/lib/unsafe.js
  var qn = [
    "autolink",
    "destinationLiteral",
    "destinationRaw",
    "reference",
    "titleQuote",
    "titleApostrophe"
  ], Ga = [
    { character: "	", after: "[\\r\\n]", inConstruct: "phrasing" },
    { character: "	", before: "[\\r\\n]", inConstruct: "phrasing" },
    {
      character: "	",
      inConstruct: ["codeFencedLangGraveAccent", "codeFencedLangTilde"]
    },
    {
      character: "\r",
      inConstruct: [
        "codeFencedLangGraveAccent",
        "codeFencedLangTilde",
        "codeFencedMetaGraveAccent",
        "codeFencedMetaTilde",
        "destinationLiteral",
        "headingAtx"
      ]
    },
    {
      character: `
`,
      inConstruct: [
        "codeFencedLangGraveAccent",
        "codeFencedLangTilde",
        "codeFencedMetaGraveAccent",
        "codeFencedMetaTilde",
        "destinationLiteral",
        "headingAtx"
      ]
    },
    { character: "\r", before: "[\\r\\n]", inConstruct: "phrasing" },
    { character: "\r", after: "\\r", inConstruct: "phrasing" },
    { character: `
`, before: "\\n", inConstruct: "phrasing" },
    { character: `
`, after: "[\\r\\n]", inConstruct: "phrasing" },
    { character: " ", after: "[\\r\\n]", inConstruct: "phrasing" },
    { character: " ", before: "[\\r\\n]", inConstruct: "phrasing" },
    {
      character: " ",
      inConstruct: ["codeFencedLangGraveAccent", "codeFencedLangTilde"]
    },
    // An exclamation mark can start an image, if it is followed by a link or
    // a link reference.
    {
      character: "!",
      after: "\\[",
      inConstruct: "phrasing",
      notInConstruct: qn
    },
    // A quote can break out of a title.
    { character: '"', inConstruct: "titleQuote" },
    // A number sign could start an ATX heading if it starts a line.
    { atBreak: !0, character: "#" },
    { character: "#", inConstruct: "headingAtx", after: `(?:[\r
]|$)` },
    // Dollar sign and percentage are not used in markdown.
    // An ampersand could start a character reference.
    // Labels match on their source.
    {
      character: "&",
      after: "[#A-Za-z]",
      inConstruct: [
        "codeFencedLangGraveAccent",
        "codeFencedLangTilde",
        "codeFencedMetaGraveAccent",
        "codeFencedMetaTilde",
        "destinationLiteral",
        "destinationRaw",
        "phrasing",
        "titleApostrophe",
        "titleQuote"
      ]
    },
    // An apostrophe can break out of a title.
    { character: "'", inConstruct: "titleApostrophe" },
    // A left paren could break out of a destination raw.
    { character: "(", inConstruct: "destinationRaw" },
    // A left paren followed by `]` could make something into a link or image.
    {
      before: "\\]",
      character: "(",
      inConstruct: "phrasing",
      notInConstruct: qn
    },
    // A right paren could start a list item or break out of a destination
    // raw.
    { atBreak: !0, before: "\\d+", character: ")" },
    { character: ")", inConstruct: "destinationRaw" },
    // An asterisk can start thematic breaks, list items, emphasis, strong.
    { atBreak: !0, character: "*", after: `(?:[ 	\r
*])` },
    { character: "*", inConstruct: "phrasing", notInConstruct: qn },
    // A plus sign could start a list item.
    { atBreak: !0, character: "+", after: `(?:[ 	\r
])` },
    // A dash can start thematic breaks, list items, and setext heading
    // underlines.
    { atBreak: !0, character: "-", after: `(?:[ 	\r
-])` },
    // A dot could start a list item.
    { atBreak: !0, before: "\\d+", character: ".", after: `(?:[ 	\r
]|$)` },
    // Slash, colon, and semicolon are not used in markdown for constructs.
    // A less than can start html (flow or text) or an autolink.
    // HTML could start with an exclamation mark (declaration, cdata, comment),
    // slash (closing tag), question mark (instruction), or a letter (tag).
    // An autolink also starts with a letter.
    // It could break out of a destination literal,
    // or start one at the start of a destination raw.
    { atBreak: !0, character: "<", after: "[!/?A-Za-z]" },
    {
      character: "<",
      after: "[!/?A-Za-z]",
      inConstruct: "phrasing",
      notInConstruct: qn
    },
    { character: "<", inConstruct: "destinationLiteral" },
    { character: "<", before: "[( ]", inConstruct: "destinationRaw" },
    // An equals to can start setext heading underlines.
    { atBreak: !0, character: "=" },
    // A greater than can start block quotes and it can break out of a
    // destination literal.
    { atBreak: !0, character: ">" },
    { character: ">", inConstruct: "destinationLiteral" },
    // Question mark and at sign are not used in markdown for constructs.
    // A left bracket can start definitions, references, labels,
    { atBreak: !0, character: "[" },
    { character: "[", inConstruct: "phrasing", notInConstruct: qn },
    { character: "[", inConstruct: ["label", "reference"] },
    // A backslash can start an escape (when followed by punctuation) or a
    // hard break (when followed by an eol).
    // Note: typical escapes are handled in `safe`!
    { character: "\\", after: "[\\r\\n]", inConstruct: "phrasing" },
    // A right bracket can exit labels.
    { character: "]", inConstruct: ["label", "reference"] },
    // Caret is not used in markdown for constructs.
    // An underscore can start emphasis, strong, or a thematic break.
    { atBreak: !0, character: "_" },
    { character: "_", inConstruct: "phrasing", notInConstruct: qn },
    // A grave accent can start code (fenced or text), or it can break out of
    // a grave accent code fence.
    { atBreak: !0, character: "`" },
    {
      character: "`",
      inConstruct: ["codeFencedLangGraveAccent", "codeFencedMetaGraveAccent"]
    },
    { character: "`", inConstruct: "phrasing", notInConstruct: qn },
    // Left brace, vertical bar, right brace are not used in markdown for
    // constructs.
    // A tilde can start code (fenced).
    { atBreak: !0, character: "~" },
    { character: "<", inConstruct: "autolink" },
    { character: ">", inConstruct: "autolink" },
    { character: "\x7F", inConstruct: "autolink" }
  ], qp = -1;
  for (; ++qp < 33; )
    Ga.push({ character: String.fromCharCode(qp), inConstruct: "autolink" });

  // node_modules/mdast-util-to-markdown/lib/util/association.js
  function Kp(t) {
    return t.label || !t.identifier ? t.label || "" : Ks(t.identifier);
  }

  // node_modules/mdast-util-to-markdown/lib/util/compile-pattern.js
  function Jp(t) {
    if (!t._compiled) {
      let e = (t.atBreak ? "[\\r\\n][\\t ]*" : "") + (t.before ? "(?:" + t.before + ")" : "");
      t._compiled = new RegExp(
        (t.beforeNode ? "^" : e ? "(" + e + ")" : "") + (/[$()*+.?[\\\]^{|}]/.test(t.character) ? "\\" : "") + t.character + (t.afterNode ? "$" : t.after ? "(?:" + t.after + ")" : ""),
        t.unicode ? "gu" : "g"
      );
    }
    return t._compiled;
  }

  // node_modules/mdast-util-to-markdown/lib/util/container-flow.js
  function Up(t, e, n) {
    let r = e.indexStack, i = t.children || [], o = e.createTracker(n), s = [], l = -1;
    for (r.push(-1); ++l < i.length; ) {
      let a = i[l];
      r[r.length - 1] = l, s.push(
        o.move(
          e.handle(a, t, e, {
            before: `
`,
            after: `
`,
            ...o.current()
          })
        )
      ), a.type !== "list" && (e.bulletLastUsed = void 0), l < i.length - 1 && s.push(
        o.move(i0(a, i[l + 1], t, e))
      );
    }
    return r.pop(), s.join("");
  }
  function i0(t, e, n, r) {
    let i = r.join.length;
    for (; i--; ) {
      let o = r.join[i](t, e, n, r);
      if (o === !0 || o === 1)
        break;
      if (typeof o == "number")
        return `
`.repeat(1 + o);
      if (o === !1)
        return `

<!---->

`;
    }
    return `

`;
  }

  // node_modules/mdast-util-to-markdown/lib/util/indent-lines.js
  var o0 = /\r?\n|\r/g;
  function Gp(t, e) {
    let n = [], r = 0, i = 0, o;
    for (; o = o0.exec(t); )
      s(t.slice(r, o.index)), n.push(o[0]), r = o.index + o[0].length, i++;
    return s(t.slice(r)), n.join("");
    function s(l) {
      n.push(e(l, i, !l));
    }
  }

  // node_modules/mdast-util-to-markdown/lib/util/safe.js
  var Qa = {}.hasOwnProperty;
  function Xp(t, e, n) {
    let r = (n.before || "") + (e || "") + (n.after || ""), i = [], o = [], s = {}, l = t.stack.includes("autolink"), a = n.before ? n.before.length : 0, u = r.length - (n.after ? n.after.length : 0), c = -1;
    for (; ++c < t.unsafe.length; ) {
      let p = t.unsafe[c];
      if (!Us(t.stack, p) || !Qp(p.beforeNode, n.beforeNode) || !Qp(p.afterNode, n.afterNode))
        continue;
      let d = t.compilePattern(p), m = p.beforeNode ? a : 0, y = r.slice(m, p.afterNode ? u : void 0), g;
      for (; g = d.exec(y); ) {
        let M = !!(p.before || p.atBreak), w = !!p.after, T = m + g.index + (M ? g[1].length : 0);
        Qa.call(s, T) ? (s[T].before && !M && (s[T].before = !1), s[T].after && !w && (s[T].after = !1)) : (i.push(T), s[T] = { before: M, after: w });
      }
    }
    i.sort(s0);
    let f = a;
    for (c = -1; ++c < i.length; ) {
      let p = i[c];
      if (!(p < f || p >= u)) {
        if (r.charAt(p) === "_" && // Preceded by an unescaped character that is not punctuation or whitespace:
        p > 0 && Le(r.charCodeAt(p - 1)) === void 0 && !Qa.call(s, p - 1) && // Characters next to attention markers can become character references
        // later, turning `a` into `&#x61;`, so those do not count.
        !(p - 1 === a && /[*_]/.test(r.charAt(a - 1)))) {
          let d = p + 1;
          for (; d < u && r.charAt(d) === "_"; )
            d++;
          let m = d - p - 1;
          if (
            // All underscores in the run are unsafe positions, so they can be
            // skipped.
            i[c + m] === d - 1 && // Rest as above.
            d < r.length && Le(r.charCodeAt(d)) === void 0 && !Qa.call(s, d) && !(d === u - 1 && /[*_]/.test(r.charAt(u)))
          ) {
            c += m;
            continue;
          }
        }
        if (!(p + 1 < u && i[c + 1] === p + 1 && s[p].after && !s[p + 1].before && !s[p + 1].after || p - 1 >= a && i[c - 1] === p - 1 && s[p].before && !s[p - 1].before && !s[p - 1].after)) {
          if (f !== p) {
            let d = r.slice(f, p);
            o.push(l ? d : Yp(d, "\\"));
          }
          f = p + 1, l ? o.push(
            "%" + r.charCodeAt(p).toString(16).toUpperCase().padStart(2, "0")
          ) : /[!-/:-@[-`{-~]/.test(r.charAt(p)) && (!n.encode || !n.encode.includes(r.charAt(p))) ? o.push("\\" + r.charAt(p)) : o.push(Vr(r.charCodeAt(p)));
        }
      }
    }
    let h = r.slice(f, u);
    return o.push(l ? h : Yp(h, n.after)), o.join("");
  }
  function Qp(t, e) {
    return t ? e ? typeof t == "string" ? t === e.type : t.includes(e.type) : !1 : !0;
  }
  function s0(t, e) {
    return t - e;
  }
  function Yp(t, e) {
    let n = /\\(?=[!-/:-@[-`{-~])/g, r = [], i = [], o = t + e, s = -1, l = 0, a;
    for (; a = n.exec(o); )
      r.push(a.index);
    for (; ++s < r.length; )
      l !== r[s] && i.push(t.slice(l, r[s])), i.push("\\"), l = r[s];
    return i.push(t.slice(l)), i.join("");
  }

  // node_modules/mdast-util-to-markdown/lib/util/track.js
  function Zp(t) {
    let e = t || {}, n = e.now || {}, r = e.lineShift || 0, i = n.line || 1, o = n.column || 1;
    return { move: a, current: s, shift: l };
    function s() {
      return { now: { line: i, column: o }, lineShift: r };
    }
    function l(u) {
      r += u;
    }
    function a(u) {
      let c = u || "", f = c.split(/\r?\n|\r/g), h = f[f.length - 1];
      return i += f.length - 1, o = f.length === 1 ? o + h.length : 1 + h.length + r, c;
    }
  }

  // node_modules/mdast-util-to-markdown/lib/index.js
  function Ya(t, e) {
    let n = e || {}, r = {
      associationId: Kp,
      bulletCurrent: void 0,
      bulletLastUsed: void 0,
      containerPhrasing: c0,
      containerFlow: f0,
      createTracker: Zp,
      compilePattern: Jp,
      enter: o,
      // @ts-expect-error: GFM / frontmatter are typed in `mdast` but not defined
      // here.
      handlers: { ...bn },
      // @ts-expect-error: add `handle` in a second.
      handle: void 0,
      indentLines: Gp,
      indexStack: [],
      join: [...Wp],
      options: {},
      safe: h0,
      stack: [],
      unsafe: [...Ga]
    };
    Fa(r, n), r.options.tightDefinitions && r.join.push(u0), r.handle = pp("type", {
      invalid: l0,
      unknown: a0,
      handlers: r.handlers
    });
    let i = r.handle(
      ao(t) ? { type: "root", children: [t] } : t,
      void 0,
      r,
      { before: `
`, after: `
`, now: { line: 1, column: 1 }, lineShift: 0 }
    );
    return i && i.charCodeAt(i.length - 1) !== 10 && i.charCodeAt(i.length - 1) !== 13 && (i += `
`), i;
    function o(s) {
      return r.stack.push(s), l;
      function l() {
        r.stack.pop();
      }
    }
  }
  function l0(t) {
    throw new Error("Cannot handle value `" + t + "`, expected node");
  }
  function a0(t) {
    let e = (
      /** @type {Nodes} */
      t
    );
    throw new Error("Cannot handle unknown node `" + e.type + "`");
  }
  function u0(t, e) {
    if (t.type === "definition" && t.type === e.type)
      return 0;
  }
  function c0(t, e) {
    return Np(t, this, e);
  }
  function f0(t, e) {
    return Up(t, this, e);
  }
  function h0(t, e) {
    return Xp(this, t, e);
  }

  // node_modules/remark-stringify/lib/index.js
  function Wr(t) {
    let e = this;
    e.compiler = n;
    function n(r) {
      return Ya(r, {
        ...e.data("settings"),
        ...t,
        // Note: this option is not in the readme.
        // The goal is for it to be set by plugins on `data` instead of being
        // passed by users.
        extensions: e.data("toMarkdownExtensions") || []
      });
    }
  }

  // node_modules/bail/index.js
  function Xa(t) {
    if (t)
      throw t;
  }

  // node_modules/unified/lib/index.js
  var rl = nb(ad(), 1);

  // node_modules/is-plain-obj/index.js
  function ho(t) {
    if (typeof t != "object" || t === null)
      return !1;
    let e = Object.getPrototypeOf(t);
    return (e === null || e === Object.prototype || Object.getPrototypeOf(e) === null) && !(Symbol.toStringTag in t) && !(Symbol.iterator in t);
  }

  // node_modules/trough/lib/index.js
  function Za() {
    let t = [], e = { run: n, use: r };
    return e;
    function n(...i) {
      let o = -1, s = i.pop();
      if (typeof s != "function")
        throw new TypeError("Expected function as last argument, not " + s);
      l(null, ...i);
      function l(a, ...u) {
        let c = t[++o], f = -1;
        if (a) {
          s(a);
          return;
        }
        for (; ++f < i.length; )
          (u[f] === null || u[f] === void 0) && (u[f] = i[f]);
        i = u, c ? ud(c, l)(...u) : s(null, ...u);
      }
    }
    function r(i) {
      if (typeof i != "function")
        throw new TypeError(
          "Expected `middelware` to be a function, not " + i
        );
      return t.push(i), e;
    }
  }
  function ud(t, e) {
    let n;
    return r;
    function r(...s) {
      let l = t.length > s.length, a;
      l && s.push(i);
      try {
        a = t.apply(this, s);
      } catch (u) {
        let c = (
          /** @type {Error} */
          u
        );
        if (l && n)
          throw c;
        return i(c);
      }
      l || (a && a.then && typeof a.then == "function" ? a.then(o, i) : a instanceof Error ? i(a) : o(a));
    }
    function i(s, ...l) {
      n || (n = !0, e(s, ...l));
    }
    function o(s) {
      i(null, s);
    }
  }

  // node_modules/vfile-message/lib/index.js
  var qr = class extends Error {
    /**
     * Create a message for `reason`.
     *
     * > \ud83e\udea6 **Note**: also has obsolete signatures.
     *
     * @overload
     * @param {string} reason
     *   Reason for message, should use markdown.
     * @param {Options | null | undefined} [options]
     *   Configuration (optional).
     * @returns
     *   Instance of `VFileMessage`.
     *
     * @overload
     * @param {string} reason
     *   Reason for message, should use markdown.
     * @param {Node | NodeLike | null | undefined} parent
     *   Node or node-like, used for `ancestors` and `place`.
     * @param {string | null | undefined} [origin]
     *   Place in code where the message originates (optional).
     * @returns
     *   Instance of `VFileMessage`.
     *
     * @overload
     * @param {string} reason
     *   Reason for message, should use markdown.
     * @param {Point | Position | null | undefined} place
     *   Place of message.
     * @param {string | null | undefined} [origin]
     *   Place in code where the message originates (optional).
     * @returns
     *   Instance of `VFileMessage`.
     *
     * @overload
     * @param {string} reason
     *   Reason for message, should use markdown.
     * @param {string | null | undefined} [origin]
     *   Place in code where the message originates (optional).
     * @returns
     *   Instance of `VFileMessage`.
     *
     * @overload
     * @param {Error | VFileMessage} cause
     *   Original error cause of the message.
     * @param {Node | NodeLike | null | undefined} parent
     *   Node or node-like, used for `ancestors` and `place`.
     * @param {string | null | undefined} [origin]
     *   Place in code where the message originates (optional).
     * @returns
     *   Instance of `VFileMessage`.
     *
     * @overload
     * @param {Error | VFileMessage} cause
     *   Original error cause of the message.
     * @param {Point | Position | null | undefined} place
     *   Place of message.
     * @param {string | null | undefined} [origin]
     *   Place in code where the message originates (optional).
     * @returns
     *   Instance of `VFileMessage`.
     *
     * @overload
     * @param {Error | VFileMessage} cause
     *   Original error cause of the message.
     * @param {string | null | undefined} [origin]
     *   Place in code where the message originates (optional).
     * @returns
     *   Instance of `VFileMessage`.
     *
     * @param {Error | VFileMessage | string} causeOrReason
     *   Reason for message, should use markdown.
     * @param {Node | NodeLike | Options | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
     *   Configuration (optional).
     * @param {string | null | undefined} [origin]
     *   Place in code where the message originates (example:
     *   `'my-package:my-rule'` or `'my-rule'`).
     * @returns
     *   Instance of `VFileMessage`.
     */
    // eslint-disable-next-line complexity
    constructor(e, n, r) {
      super(), typeof n == "string" && (r = n, n = void 0);
      let i = "", o = {}, s = !1;
      if (n && ("line" in n && "column" in n ? o = { place: n } : "start" in n && "end" in n ? o = { place: n } : "type" in n ? o = {
        ancestors: [n],
        place: n.position
      } : o = { ...n }), typeof e == "string" ? i = e : !o.cause && e && (s = !0, i = e.message, o.cause = e), !o.ruleId && !o.source && typeof r == "string") {
        let a = r.indexOf(":");
        a === -1 ? o.ruleId = r : (o.source = r.slice(0, a), o.ruleId = r.slice(a + 1));
      }
      if (!o.place && o.ancestors) {
        let a = o.ancestors[o.ancestors.length - 1];
        a && (o.place = a.position);
      }
      let l = o.place && "start" in o.place ? o.place.start : o.place;
      this.ancestors = o.ancestors || void 0, this.cause = o.cause || void 0, this.column = l ? l.column : void 0, this.fatal = void 0, this.file = "", this.message = i, this.line = l ? l.line : void 0, this.name = gn(o.place) || "1:1", this.place = o.place || void 0, this.reason = this.message, this.ruleId = o.ruleId || void 0, this.source = o.source || void 0, this.stack = s && o.cause && typeof o.cause.stack == "string" ? o.cause.stack : "", this.actual = void 0, this.expected = void 0, this.note = void 0, this.url = void 0;
    }
  };
  Object.defineProperties(qr.prototype, {
    file: { configurable: !0, enumerable: !0, value: "", writable: !0 },
    name: { configurable: !0, enumerable: !0, value: "", writable: !0 },
    reason: { configurable: !0, enumerable: !0, value: "", writable: !0 },
    message: { configurable: !0, enumerable: !0, value: "", writable: !0 },
    stack: { configurable: !0, enumerable: !0, value: "", writable: !0 },
    column: { configurable: !0, enumerable: !0, writable: !0 },
    line: { configurable: !0, enumerable: !0, writable: !0 },
    ancestors: { configurable: !0, enumerable: !0, writable: !0 },
    cause: { configurable: !0, enumerable: !0, writable: !0 },
    fatal: { configurable: !0, enumerable: !0, writable: !0 },
    place: { configurable: !0, enumerable: !0, writable: !0 },
    ruleId: { configurable: !0, enumerable: !0, writable: !0 },
    source: { configurable: !0, enumerable: !0, writable: !0 }
  });

  // node_modules/vfile/lib/minpath.browser.js
  var yt = { basename: p0, dirname: d0, extname: m0, join: g0, sep: "/" };
  function p0(t, e) {
    if (e !== void 0 && typeof e != "string")
      throw new TypeError('"ext" argument must be a string');
    po(t);
    let n = 0, r = -1, i = t.length, o;
    if (e === void 0 || e.length === 0 || e.length > t.length) {
      for (; i--; )
        if (t.codePointAt(i) === 47) {
          if (o) {
            n = i + 1;
            break;
          }
        } else r < 0 && (o = !0, r = i + 1);
      return r < 0 ? "" : t.slice(n, r);
    }
    if (e === t)
      return "";
    let s = -1, l = e.length - 1;
    for (; i--; )
      if (t.codePointAt(i) === 47) {
        if (o) {
          n = i + 1;
          break;
        }
      } else
        s < 0 && (o = !0, s = i + 1), l > -1 && (t.codePointAt(i) === e.codePointAt(l--) ? l < 0 && (r = i) : (l = -1, r = s));
    return n === r ? r = s : r < 0 && (r = t.length), t.slice(n, r);
  }
  function d0(t) {
    if (po(t), t.length === 0)
      return ".";
    let e = -1, n = t.length, r;
    for (; --n; )
      if (t.codePointAt(n) === 47) {
        if (r) {
          e = n;
          break;
        }
      } else r || (r = !0);
    return e < 0 ? t.codePointAt(0) === 47 ? "/" : "." : e === 1 && t.codePointAt(0) === 47 ? "//" : t.slice(0, e);
  }
  function m0(t) {
    po(t);
    let e = t.length, n = -1, r = 0, i = -1, o = 0, s;
    for (; e--; ) {
      let l = t.codePointAt(e);
      if (l === 47) {
        if (s) {
          r = e + 1;
          break;
        }
        continue;
      }
      n < 0 && (s = !0, n = e + 1), l === 46 ? i < 0 ? i = e : o !== 1 && (o = 1) : i > -1 && (o = -1);
    }
    return i < 0 || n < 0 || // We saw a non-dot character immediately before the dot.
    o === 0 || // The (right-most) trimmed path component is exactly `..`.
    o === 1 && i === n - 1 && i === r + 1 ? "" : t.slice(i, n);
  }
  function g0(...t) {
    let e = -1, n;
    for (; ++e < t.length; )
      po(t[e]), t[e] && (n = n === void 0 ? t[e] : n + "/" + t[e]);
    return n === void 0 ? "." : y0(n);
  }
  function y0(t) {
    po(t);
    let e = t.codePointAt(0) === 47, n = k0(t, !e);
    return n.length === 0 && !e && (n = "."), n.length > 0 && t.codePointAt(t.length - 1) === 47 && (n += "/"), e ? "/" + n : n;
  }
  function k0(t, e) {
    let n = "", r = 0, i = -1, o = 0, s = -1, l, a;
    for (; ++s <= t.length; ) {
      if (s < t.length)
        l = t.codePointAt(s);
      else {
        if (l === 47)
          break;
        l = 47;
      }
      if (l === 47) {
        if (!(i === s - 1 || o === 1))
          if (i !== s - 1 && o === 2) {
            if (n.length < 2 || r !== 2 || n.codePointAt(n.length - 1) !== 46 || n.codePointAt(n.length - 2) !== 46) {
              if (n.length > 2) {
                if (a = n.lastIndexOf("/"), a !== n.length - 1) {
                  a < 0 ? (n = "", r = 0) : (n = n.slice(0, a), r = n.length - 1 - n.lastIndexOf("/")), i = s, o = 0;
                  continue;
                }
              } else if (n.length > 0) {
                n = "", r = 0, i = s, o = 0;
                continue;
              }
            }
            e && (n = n.length > 0 ? n + "/.." : "..", r = 2);
          } else
            n.length > 0 ? n += "/" + t.slice(i + 1, s) : n = t.slice(i + 1, s), r = s - i - 1;
        i = s, o = 0;
      } else l === 46 && o > -1 ? o++ : o = -1;
    }
    return n;
  }
  function po(t) {
    if (typeof t != "string")
      throw new TypeError(
        "Path must be a string. Received " + JSON.stringify(t)
      );
  }

  // node_modules/vfile/lib/minproc.browser.js
  var cd = { cwd: x0 };
  function x0() {
    return "/";
  }

  // node_modules/vfile/lib/minurl.shared.js
  function Kr(t) {
    return !!(t !== null && typeof t == "object" && "href" in t && t.href && "protocol" in t && t.protocol && // @ts-expect-error: indexing is fine.
    t.auth === void 0);
  }

  // node_modules/vfile/lib/minurl.browser.js
  function fd(t) {
    if (typeof t == "string")
      t = new URL(t);
    else if (!Kr(t)) {
      let e = new TypeError(
        'The "path" argument must be of type string or an instance of URL. Received `' + t + "`"
      );
      throw e.code = "ERR_INVALID_ARG_TYPE", e;
    }
    if (t.protocol !== "file:") {
      let e = new TypeError("The URL must be of scheme file");
      throw e.code = "ERR_INVALID_URL_SCHEME", e;
    }
    return b0(t);
  }
  function b0(t) {
    if (t.hostname !== "") {
      let r = new TypeError(
        'File URL host must be "localhost" or empty on darwin'
      );
      throw r.code = "ERR_INVALID_FILE_URL_HOST", r;
    }
    let e = t.pathname, n = -1;
    for (; ++n < e.length; )
      if (e.codePointAt(n) === 37 && e.codePointAt(n + 1) === 50) {
        let r = e.codePointAt(n + 2);
        if (r === 70 || r === 102) {
          let i = new TypeError(
            "File URL path must not include encoded / characters"
          );
          throw i.code = "ERR_INVALID_FILE_URL_PATH", i;
        }
      }
    return decodeURIComponent(e);
  }

  // node_modules/vfile/lib/index.js
  var eu = (
    /** @type {const} */
    [
      "history",
      "path",
      "basename",
      "stem",
      "extname",
      "dirname"
    ]
  ), mo = class {
    /**
     * Create a new virtual file.
     *
     * `options` is treated as:
     *
     * *   `string` or `Uint8Array` \u2014 `{value: options}`
     * *   `URL` \u2014 `{path: options}`
     * *   `VFile` \u2014 shallow copies its data over to the new file
     * *   `object` \u2014 all fields are shallow copied over to the new file
     *
     * Path related fields are set in the following order (least specific to
     * most specific): `history`, `path`, `basename`, `stem`, `extname`,
     * `dirname`.
     *
     * You cannot set `dirname` or `extname` without setting either `history`,
     * `path`, `basename`, or `stem` too.
     *
     * @param {Compatible | null | undefined} [value]
     *   File value.
     * @returns
     *   New instance.
     */
    constructor(e) {
      let n;
      e ? Kr(e) ? n = { path: e } : typeof e == "string" || w0(e) ? n = { value: e } : n = e : n = {}, this.cwd = "cwd" in n ? "" : cd.cwd(), this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
      let r = -1;
      for (; ++r < eu.length; ) {
        let o = eu[r];
        o in n && n[o] !== void 0 && n[o] !== null && (this[o] = o === "history" ? [...n[o]] : n[o]);
      }
      let i;
      for (i in n)
        eu.includes(i) || (this[i] = n[i]);
    }
    /**
     * Get the basename (including extname) (example: `'index.min.js'`).
     *
     * @returns {string | undefined}
     *   Basename.
     */
    get basename() {
      return typeof this.path == "string" ? yt.basename(this.path) : void 0;
    }
    /**
     * Set basename (including extname) (`'index.min.js'`).
     *
     * Cannot contain path separators (`'/'` on unix, macOS, and browsers, `'\'`
     * on windows).
     * Cannot be nullified (use `file.path = file.dirname` instead).
     *
     * @param {string} basename
     *   Basename.
     * @returns {undefined}
     *   Nothing.
     */
    set basename(e) {
      nu(e, "basename"), tu(e, "basename"), this.path = yt.join(this.dirname || "", e);
    }
    /**
     * Get the parent path (example: `'~'`).
     *
     * @returns {string | undefined}
     *   Dirname.
     */
    get dirname() {
      return typeof this.path == "string" ? yt.dirname(this.path) : void 0;
    }
    /**
     * Set the parent path (example: `'~'`).
     *
     * Cannot be set if there\u2019s no `path` yet.
     *
     * @param {string | undefined} dirname
     *   Dirname.
     * @returns {undefined}
     *   Nothing.
     */
    set dirname(e) {
      hd(this.basename, "dirname"), this.path = yt.join(e || "", this.basename);
    }
    /**
     * Get the extname (including dot) (example: `'.js'`).
     *
     * @returns {string | undefined}
     *   Extname.
     */
    get extname() {
      return typeof this.path == "string" ? yt.extname(this.path) : void 0;
    }
    /**
     * Set the extname (including dot) (example: `'.js'`).
     *
     * Cannot contain path separators (`'/'` on unix, macOS, and browsers, `'\'`
     * on windows).
     * Cannot be set if there\u2019s no `path` yet.
     *
     * @param {string | undefined} extname
     *   Extname.
     * @returns {undefined}
     *   Nothing.
     */
    set extname(e) {
      if (tu(e, "extname"), hd(this.dirname, "extname"), e) {
        if (e.codePointAt(0) !== 46)
          throw new Error("`extname` must start with `.`");
        if (e.includes(".", 1))
          throw new Error("`extname` cannot contain multiple dots");
      }
      this.path = yt.join(this.dirname, this.stem + (e || ""));
    }
    /**
     * Get the full path (example: `'~/index.min.js'`).
     *
     * @returns {string}
     *   Path.
     */
    get path() {
      return this.history[this.history.length - 1];
    }
    /**
     * Set the full path (example: `'~/index.min.js'`).
     *
     * Cannot be nullified.
     * You can set a file URL (a `URL` object with a `file:` protocol) which will
     * be turned into a path with `url.fileURLToPath`.
     *
     * @param {URL | string} path
     *   Path.
     * @returns {undefined}
     *   Nothing.
     */
    set path(e) {
      Kr(e) && (e = fd(e)), nu(e, "path"), this.path !== e && this.history.push(e);
    }
    /**
     * Get the stem (basename w/o extname) (example: `'index.min'`).
     *
     * @returns {string | undefined}
     *   Stem.
     */
    get stem() {
      return typeof this.path == "string" ? yt.basename(this.path, this.extname) : void 0;
    }
    /**
     * Set the stem (basename w/o extname) (example: `'index.min'`).
     *
     * Cannot contain path separators (`'/'` on unix, macOS, and browsers, `'\'`
     * on windows).
     * Cannot be nullified (use `file.path = file.dirname` instead).
     *
     * @param {string} stem
     *   Stem.
     * @returns {undefined}
     *   Nothing.
     */
    set stem(e) {
      nu(e, "stem"), tu(e, "stem"), this.path = yt.join(this.dirname || "", e + (this.extname || ""));
    }
    // Normal prototypal methods.
    /**
     * Create a fatal message for `reason` associated with the file.
     *
     * The `fatal` field of the message is set to `true` (error; file not usable)
     * and the `file` field is set to the current file path.
     * The message is added to the `messages` field on `file`.
     *
     * > \ud83e\udea6 **Note**: also has obsolete signatures.
     *
     * @overload
     * @param {string} reason
     * @param {MessageOptions | null | undefined} [options]
     * @returns {never}
     *
     * @overload
     * @param {string} reason
     * @param {Node | NodeLike | null | undefined} parent
     * @param {string | null | undefined} [origin]
     * @returns {never}
     *
     * @overload
     * @param {string} reason
     * @param {Point | Position | null | undefined} place
     * @param {string | null | undefined} [origin]
     * @returns {never}
     *
     * @overload
     * @param {string} reason
     * @param {string | null | undefined} [origin]
     * @returns {never}
     *
     * @overload
     * @param {Error | VFileMessage} cause
     * @param {Node | NodeLike | null | undefined} parent
     * @param {string | null | undefined} [origin]
     * @returns {never}
     *
     * @overload
     * @param {Error | VFileMessage} cause
     * @param {Point | Position | null | undefined} place
     * @param {string | null | undefined} [origin]
     * @returns {never}
     *
     * @overload
     * @param {Error | VFileMessage} cause
     * @param {string | null | undefined} [origin]
     * @returns {never}
     *
     * @param {Error | VFileMessage | string} causeOrReason
     *   Reason for message, should use markdown.
     * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
     *   Configuration (optional).
     * @param {string | null | undefined} [origin]
     *   Place in code where the message originates (example:
     *   `'my-package:my-rule'` or `'my-rule'`).
     * @returns {never}
     *   Never.
     * @throws {VFileMessage}
     *   Message.
     */
    fail(e, n, r) {
      let i = this.message(e, n, r);
      throw i.fatal = !0, i;
    }
    /**
     * Create an info message for `reason` associated with the file.
     *
     * The `fatal` field of the message is set to `undefined` (info; change
     * likely not needed) and the `file` field is set to the current file path.
     * The message is added to the `messages` field on `file`.
     *
     * > \ud83e\udea6 **Note**: also has obsolete signatures.
     *
     * @overload
     * @param {string} reason
     * @param {MessageOptions | null | undefined} [options]
     * @returns {VFileMessage}
     *
     * @overload
     * @param {string} reason
     * @param {Node | NodeLike | null | undefined} parent
     * @param {string | null | undefined} [origin]
     * @returns {VFileMessage}
     *
     * @overload
     * @param {string} reason
     * @param {Point | Position | null | undefined} place
     * @param {string | null | undefined} [origin]
     * @returns {VFileMessage}
     *
     * @overload
     * @param {string} reason
     * @param {string | null | undefined} [origin]
     * @returns {VFileMessage}
     *
     * @overload
     * @param {Error | VFileMessage} cause
     * @param {Node | NodeLike | null | undefined} parent
     * @param {string | null | undefined} [origin]
     * @returns {VFileMessage}
     *
     * @overload
     * @param {Error | VFileMessage} cause
     * @param {Point | Position | null | undefined} place
     * @param {string | null | undefined} [origin]
     * @returns {VFileMessage}
     *
     * @overload
     * @param {Error | VFileMessage} cause
     * @param {string | null | undefined} [origin]
     * @returns {VFileMessage}
     *
     * @param {Error | VFileMessage | string} causeOrReason
     *   Reason for message, should use markdown.
     * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
     *   Configuration (optional).
     * @param {string | null | undefined} [origin]
     *   Place in code where the message originates (example:
     *   `'my-package:my-rule'` or `'my-rule'`).
     * @returns {VFileMessage}
     *   Message.
     */
    info(e, n, r) {
      let i = this.message(e, n, r);
      return i.fatal = void 0, i;
    }
    /**
     * Create a message for `reason` associated with the file.
     *
     * The `fatal` field of the message is set to `false` (warning; change may be
     * needed) and the `file` field is set to the current file path.
     * The message is added to the `messages` field on `file`.
     *
     * > \ud83e\udea6 **Note**: also has obsolete signatures.
     *
     * @overload
     * @param {string} reason
     * @param {MessageOptions | null | undefined} [options]
     * @returns {VFileMessage}
     *
     * @overload
     * @param {string} reason
     * @param {Node | NodeLike | null | undefined} parent
     * @param {string | null | undefined} [origin]
     * @returns {VFileMessage}
     *
     * @overload
     * @param {string} reason
     * @param {Point | Position | null | undefined} place
     * @param {string | null | undefined} [origin]
     * @returns {VFileMessage}
     *
     * @overload
     * @param {string} reason
     * @param {string | null | undefined} [origin]
     * @returns {VFileMessage}
     *
     * @overload
     * @param {Error | VFileMessage} cause
     * @param {Node | NodeLike | null | undefined} parent
     * @param {string | null | undefined} [origin]
     * @returns {VFileMessage}
     *
     * @overload
     * @param {Error | VFileMessage} cause
     * @param {Point | Position | null | undefined} place
     * @param {string | null | undefined} [origin]
     * @returns {VFileMessage}
     *
     * @overload
     * @param {Error | VFileMessage} cause
     * @param {string | null | undefined} [origin]
     * @returns {VFileMessage}
     *
     * @param {Error | VFileMessage | string} causeOrReason
     *   Reason for message, should use markdown.
     * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
     *   Configuration (optional).
     * @param {string | null | undefined} [origin]
     *   Place in code where the message originates (example:
     *   `'my-package:my-rule'` or `'my-rule'`).
     * @returns {VFileMessage}
     *   Message.
     */
    message(e, n, r) {
      let i = new qr(
        // @ts-expect-error: the overloads are fine.
        e,
        n,
        r
      );
      return this.path && (i.name = this.path + ":" + i.name, i.file = this.path), i.fatal = !1, this.messages.push(i), i;
    }
    /**
     * Serialize the file.
     *
     * > **Note**: which encodings are supported depends on the engine.
     * > For info on Node.js, see:
     * > <https://nodejs.org/api/util.html#whatwg-supported-encodings>.
     *
     * @param {string | null | undefined} [encoding='utf8']
     *   Character encoding to understand `value` as when it\u2019s a `Uint8Array`
     *   (default: `'utf-8'`).
     * @returns {string}
     *   Serialized file.
     */
    toString(e) {
      return this.value === void 0 ? "" : typeof this.value == "string" ? this.value : new TextDecoder(e || void 0).decode(this.value);
    }
  };
  function tu(t, e) {
    if (t && t.includes(yt.sep))
      throw new Error(
        "`" + e + "` cannot be a path: did not expect `" + yt.sep + "`"
      );
  }
  function nu(t, e) {
    if (!t)
      throw new Error("`" + e + "` cannot be empty");
  }
  function hd(t, e) {
    if (!t)
      throw new Error("Setting `" + e + "` requires `path` to be set too");
  }
  function w0(t) {
    return !!(t && typeof t == "object" && "byteLength" in t && "byteOffset" in t);
  }

  // node_modules/unified/lib/callable-instance.js
  var pd = (
    /**
     * @type {new <Parameters extends Array<unknown>, Result>(property: string | symbol) => (...parameters: Parameters) => Result}
     */
    /** @type {unknown} */
    /**
     * @this {Function}
     * @param {string | symbol} property
     * @returns {(...parameters: Array<unknown>) => unknown}
     */
    (function(t) {
      let r = (
        /** @type {Record<string | symbol, Function>} */
        // Prototypes do exist.
        // type-coverage:ignore-next-line
        this.constructor.prototype
      ), i = r[t], o = function() {
        return i.apply(o, arguments);
      };
      return Object.setPrototypeOf(o, r), o;
    })
  );

  // node_modules/unified/lib/index.js
  var C0 = {}.hasOwnProperty, su = class t extends pd {
    /**
     * Create a processor.
     */
    constructor() {
      super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = Za();
    }
    /**
     * Copy a processor.
     *
     * @deprecated
     *   This is a private internal method and should not be used.
     * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
     *   New *unfrozen* processor ({@linkcode Processor}) that is
     *   configured to work the same as its ancestor.
     *   When the descendant processor is configured in the future it does not
     *   affect the ancestral processor.
     */
    copy() {
      let e = (
        /** @type {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>} */
        new t()
      ), n = -1;
      for (; ++n < this.attachers.length; ) {
        let r = this.attachers[n];
        e.use(...r);
      }
      return e.data((0, rl.default)(!0, {}, this.namespace)), e;
    }
    /**
     * Configure the processor with info available to all plugins.
     * Information is stored in an object.
     *
     * Typically, options can be given to a specific plugin, but sometimes it
     * makes sense to have information shared with several plugins.
     * For example, a list of HTML elements that are self-closing, which is
     * needed during all phases.
     *
     * > **Note**: setting information cannot occur on *frozen* processors.
     * > Call the processor first to create a new unfrozen processor.
     *
     * > **Note**: to register custom data in TypeScript, augment the
     * > {@linkcode Data} interface.
     *
     * @example
     *   This example show how to get and set info:
     *
     *   ```js
     *   import {unified} from 'unified'
     *
     *   const processor = unified().data('alpha', 'bravo')
     *
     *   processor.data('alpha') // => 'bravo'
     *
     *   processor.data() // => {alpha: 'bravo'}
     *
     *   processor.data({charlie: 'delta'})
     *
     *   processor.data() // => {charlie: 'delta'}
     *   ```
     *
     * @template {keyof Data} Key
     *
     * @overload
     * @returns {Data}
     *
     * @overload
     * @param {Data} dataset
     * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
     *
     * @overload
     * @param {Key} key
     * @returns {Data[Key]}
     *
     * @overload
     * @param {Key} key
     * @param {Data[Key]} value
     * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
     *
     * @param {Data | Key} [key]
     *   Key to get or set, or entire dataset to set, or nothing to get the
     *   entire dataset (optional).
     * @param {Data[Key]} [value]
     *   Value to set (optional).
     * @returns {unknown}
     *   The current processor when setting, the value at `key` when getting, or
     *   the entire dataset when getting without key.
     */
    data(e, n) {
      return typeof e == "string" ? arguments.length === 2 ? (ou("data", this.frozen), this.namespace[e] = n, this) : C0.call(this.namespace, e) && this.namespace[e] || void 0 : e ? (ou("data", this.frozen), this.namespace = e, this) : this.namespace;
    }
    /**
     * Freeze a processor.
     *
     * Frozen processors are meant to be extended and not to be configured
     * directly.
     *
     * When a processor is frozen it cannot be unfrozen.
     * New processors working the same way can be created by calling the
     * processor.
     *
     * It\u2019s possible to freeze processors explicitly by calling `.freeze()`.
     * Processors freeze automatically when `.parse()`, `.run()`, `.runSync()`,
     * `.stringify()`, `.process()`, or `.processSync()` are called.
     *
     * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
     *   The current processor.
     */
    freeze() {
      if (this.frozen)
        return this;
      let e = (
        /** @type {Processor} */
        /** @type {unknown} */
        this
      );
      for (; ++this.freezeIndex < this.attachers.length; ) {
        let [n, ...r] = this.attachers[this.freezeIndex];
        if (r[0] === !1)
          continue;
        r[0] === !0 && (r[0] = void 0);
        let i = n.call(e, ...r);
        typeof i == "function" && this.transformers.use(i);
      }
      return this.frozen = !0, this.freezeIndex = Number.POSITIVE_INFINITY, this;
    }
    /**
     * Parse text to a syntax tree.
     *
     * > **Note**: `parse` freezes the processor if not already *frozen*.
     *
     * > **Note**: `parse` performs the parse phase, not the run phase or other
     * > phases.
     *
     * @param {Compatible | undefined} [file]
     *   file to parse (optional); typically `string` or `VFile`; any value
     *   accepted as `x` in `new VFile(x)`.
     * @returns {ParseTree extends undefined ? Node : ParseTree}
     *   Syntax tree representing `file`.
     */
    parse(e) {
      this.freeze();
      let n = nl(e), r = this.parser || this.Parser;
      return ru("parse", r), r(String(n), n);
    }
    /**
     * Process the given file as configured on the processor.
     *
     * > **Note**: `process` freezes the processor if not already *frozen*.
     *
     * > **Note**: `process` performs the parse, run, and stringify phases.
     *
     * @overload
     * @param {Compatible | undefined} file
     * @param {ProcessCallback<VFileWithOutput<CompileResult>>} done
     * @returns {undefined}
     *
     * @overload
     * @param {Compatible | undefined} [file]
     * @returns {Promise<VFileWithOutput<CompileResult>>}
     *
     * @param {Compatible | undefined} [file]
     *   File (optional); typically `string` or `VFile`]; any value accepted as
     *   `x` in `new VFile(x)`.
     * @param {ProcessCallback<VFileWithOutput<CompileResult>> | undefined} [done]
     *   Callback (optional).
     * @returns {Promise<VFile> | undefined}
     *   Nothing if `done` is given.
     *   Otherwise a promise, rejected with a fatal error or resolved with the
     *   processed file.
     *
     *   The parsed, transformed, and compiled value is available at
     *   `file.value` (see note).
     *
     *   > **Note**: unified typically compiles by serializing: most
     *   > compilers return `string` (or `Uint8Array`).
     *   > Some compilers, such as the one configured with
     *   > [`rehype-react`][rehype-react], return other values (in this case, a
     *   > React tree).
     *   > If you\u2019re using a compiler that doesn\u2019t serialize, expect different
     *   > result values.
     *   >
     *   > To register custom results in TypeScript, add them to
     *   > {@linkcode CompileResultMap}.
     *
     *   [rehype-react]: https://github.com/rehypejs/rehype-react
     */
    process(e, n) {
      let r = this;
      return this.freeze(), ru("process", this.parser || this.Parser), iu("process", this.compiler || this.Compiler), n ? i(void 0, n) : new Promise(i);
      function i(o, s) {
        let l = nl(e), a = (
          /** @type {HeadTree extends undefined ? Node : HeadTree} */
          /** @type {unknown} */
          r.parse(l)
        );
        r.run(a, l, function(c, f, h) {
          if (c || !f || !h)
            return u(c);
          let p = (
            /** @type {CompileTree extends undefined ? Node : CompileTree} */
            /** @type {unknown} */
            f
          ), d = r.stringify(p, h);
          M0(d) ? h.value = d : h.result = d, u(
            c,
            /** @type {VFileWithOutput<CompileResult>} */
            h
          );
        });
        function u(c, f) {
          c || !f ? s(c) : o ? o(f) : n(void 0, f);
        }
      }
    }
    /**
     * Process the given file as configured on the processor.
     *
     * An error is thrown if asynchronous transforms are configured.
     *
     * > **Note**: `processSync` freezes the processor if not already *frozen*.
     *
     * > **Note**: `processSync` performs the parse, run, and stringify phases.
     *
     * @param {Compatible | undefined} [file]
     *   File (optional); typically `string` or `VFile`; any value accepted as
     *   `x` in `new VFile(x)`.
     * @returns {VFileWithOutput<CompileResult>}
     *   The processed file.
     *
     *   The parsed, transformed, and compiled value is available at
     *   `file.value` (see note).
     *
     *   > **Note**: unified typically compiles by serializing: most
     *   > compilers return `string` (or `Uint8Array`).
     *   > Some compilers, such as the one configured with
     *   > [`rehype-react`][rehype-react], return other values (in this case, a
     *   > React tree).
     *   > If you\u2019re using a compiler that doesn\u2019t serialize, expect different
     *   > result values.
     *   >
     *   > To register custom results in TypeScript, add them to
     *   > {@linkcode CompileResultMap}.
     *
     *   [rehype-react]: https://github.com/rehypejs/rehype-react
     */
    processSync(e) {
      let n = !1, r;
      return this.freeze(), ru("processSync", this.parser || this.Parser), iu("processSync", this.compiler || this.Compiler), this.process(e, i), md("processSync", "process", n), r;
      function i(o, s) {
        n = !0, Xa(o), r = s;
      }
    }
    /**
     * Run *transformers* on a syntax tree.
     *
     * > **Note**: `run` freezes the processor if not already *frozen*.
     *
     * > **Note**: `run` performs the run phase, not other phases.
     *
     * @overload
     * @param {HeadTree extends undefined ? Node : HeadTree} tree
     * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} done
     * @returns {undefined}
     *
     * @overload
     * @param {HeadTree extends undefined ? Node : HeadTree} tree
     * @param {Compatible | undefined} file
     * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} done
     * @returns {undefined}
     *
     * @overload
     * @param {HeadTree extends undefined ? Node : HeadTree} tree
     * @param {Compatible | undefined} [file]
     * @returns {Promise<TailTree extends undefined ? Node : TailTree>}
     *
     * @param {HeadTree extends undefined ? Node : HeadTree} tree
     *   Tree to transform and inspect.
     * @param {(
     *   RunCallback<TailTree extends undefined ? Node : TailTree> |
     *   Compatible
     * )} [file]
     *   File associated with `node` (optional); any value accepted as `x` in
     *   `new VFile(x)`.
     * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} [done]
     *   Callback (optional).
     * @returns {Promise<TailTree extends undefined ? Node : TailTree> | undefined}
     *   Nothing if `done` is given.
     *   Otherwise, a promise rejected with a fatal error or resolved with the
     *   transformed tree.
     */
    run(e, n, r) {
      dd(e), this.freeze();
      let i = this.transformers;
      return !r && typeof n == "function" && (r = n, n = void 0), r ? o(void 0, r) : new Promise(o);
      function o(s, l) {
        let a = nl(n);
        i.run(e, a, u);
        function u(c, f, h) {
          let p = (
            /** @type {TailTree extends undefined ? Node : TailTree} */
            f || e
          );
          c ? l(c) : s ? s(p) : r(void 0, p, h);
        }
      }
    }
    /**
     * Run *transformers* on a syntax tree.
     *
     * An error is thrown if asynchronous transforms are configured.
     *
     * > **Note**: `runSync` freezes the processor if not already *frozen*.
     *
     * > **Note**: `runSync` performs the run phase, not other phases.
     *
     * @param {HeadTree extends undefined ? Node : HeadTree} tree
     *   Tree to transform and inspect.
     * @param {Compatible | undefined} [file]
     *   File associated with `node` (optional); any value accepted as `x` in
     *   `new VFile(x)`.
     * @returns {TailTree extends undefined ? Node : TailTree}
     *   Transformed tree.
     */
    runSync(e, n) {
      let r = !1, i;
      return this.run(e, n, o), md("runSync", "run", r), i;
      function o(s, l) {
        Xa(s), i = l, r = !0;
      }
    }
    /**
     * Compile a syntax tree.
     *
     * > **Note**: `stringify` freezes the processor if not already *frozen*.
     *
     * > **Note**: `stringify` performs the stringify phase, not the run phase
     * > or other phases.
     *
     * @param {CompileTree extends undefined ? Node : CompileTree} tree
     *   Tree to compile.
     * @param {Compatible | undefined} [file]
     *   File associated with `node` (optional); any value accepted as `x` in
     *   `new VFile(x)`.
     * @returns {CompileResult extends undefined ? Value : CompileResult}
     *   Textual representation of the tree (see note).
     *
     *   > **Note**: unified typically compiles by serializing: most compilers
     *   > return `string` (or `Uint8Array`).
     *   > Some compilers, such as the one configured with
     *   > [`rehype-react`][rehype-react], return other values (in this case, a
     *   > React tree).
     *   > If you\u2019re using a compiler that doesn\u2019t serialize, expect different
     *   > result values.
     *   >
     *   > To register custom results in TypeScript, add them to
     *   > {@linkcode CompileResultMap}.
     *
     *   [rehype-react]: https://github.com/rehypejs/rehype-react
     */
    stringify(e, n) {
      this.freeze();
      let r = nl(n), i = this.compiler || this.Compiler;
      return iu("stringify", i), dd(e), i(e, r);
    }
    /**
     * Configure the processor to use a plugin, a list of usable values, or a
     * preset.
     *
     * If the processor is already using a plugin, the previous plugin
     * configuration is changed based on the options that are passed in.
     * In other words, the plugin is not added a second time.
     *
     * > **Note**: `use` cannot be called on *frozen* processors.
     * > Call the processor first to create a new unfrozen processor.
     *
     * @example
     *   There are many ways to pass plugins to `.use()`.
     *   This example gives an overview:
     *
     *   ```js
     *   import {unified} from 'unified'
     *
     *   unified()
     *     // Plugin with options:
     *     .use(pluginA, {x: true, y: true})
     *     // Passing the same plugin again merges configuration (to `{x: true, y: false, z: true}`):
     *     .use(pluginA, {y: false, z: true})
     *     // Plugins:
     *     .use([pluginB, pluginC])
     *     // Two plugins, the second with options:
     *     .use([pluginD, [pluginE, {}]])
     *     // Preset with plugins and settings:
     *     .use({plugins: [pluginF, [pluginG, {}]], settings: {position: false}})
     *     // Settings only:
     *     .use({settings: {position: false}})
     *   ```
     *
     * @template {Array<unknown>} [Parameters=[]]
     * @template {Node | string | undefined} [Input=undefined]
     * @template [Output=Input]
     *
     * @overload
     * @param {Preset | null | undefined} [preset]
     * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
     *
     * @overload
     * @param {PluggableList} list
     * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
     *
     * @overload
     * @param {Plugin<Parameters, Input, Output>} plugin
     * @param {...(Parameters | [boolean])} parameters
     * @returns {UsePlugin<ParseTree, HeadTree, TailTree, CompileTree, CompileResult, Input, Output>}
     *
     * @param {PluggableList | Plugin | Preset | null | undefined} value
     *   Usable value.
     * @param {...unknown} parameters
     *   Parameters, when a plugin is given as a usable value.
     * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
     *   Current processor.
     */
    use(e, ...n) {
      let r = this.attachers, i = this.namespace;
      if (ou("use", this.frozen), e != null)
        if (typeof e == "function")
          a(e, n);
        else if (typeof e == "object")
          Array.isArray(e) ? l(e) : s(e);
        else
          throw new TypeError("Expected usable value, not `" + e + "`");
      return this;
      function o(u) {
        if (typeof u == "function")
          a(u, []);
        else if (typeof u == "object")
          if (Array.isArray(u)) {
            let [c, ...f] = (
              /** @type {PluginTuple<Array<unknown>>} */
              u
            );
            a(c, f);
          } else
            s(u);
        else
          throw new TypeError("Expected usable value, not `" + u + "`");
      }
      function s(u) {
        if (!("plugins" in u) && !("settings" in u))
          throw new Error(
            "Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither"
          );
        l(u.plugins), u.settings && (i.settings = (0, rl.default)(!0, i.settings, u.settings));
      }
      function l(u) {
        let c = -1;
        if (u != null)
          if (Array.isArray(u))
            for (; ++c < u.length; ) {
              let f = u[c];
              o(f);
            }
          else
            throw new TypeError("Expected a list of plugins, not `" + u + "`");
      }
      function a(u, c) {
        let f = -1, h = -1;
        for (; ++f < r.length; )
          if (r[f][0] === u) {
            h = f;
            break;
          }
        if (h === -1)
          r.push([u, ...c]);
        else if (c.length > 0) {
          let [p, ...d] = c, m = r[h][1];
          ho(m) && ho(p) && (p = (0, rl.default)(!0, m, p)), r[h] = [u, p, ...d];
        }
      }
    }
  }, go = new su().freeze();
  function ru(t, e) {
    if (typeof e != "function")
      throw new TypeError("Cannot `" + t + "` without `parser`");
  }
  function iu(t, e) {
    if (typeof e != "function")
      throw new TypeError("Cannot `" + t + "` without `compiler`");
  }
  function ou(t, e) {
    if (e)
      throw new Error(
        "Cannot call `" + t + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`."
      );
  }
  function dd(t) {
    if (!ho(t) || typeof t.type != "string")
      throw new TypeError("Expected node, got `" + t + "`");
  }
  function md(t, e, n) {
    if (!n)
      throw new Error(
        "`" + t + "` finished async. Use `" + e + "` instead"
      );
  }
  function nl(t) {
    return S0(t) ? t : new mo(t);
  }
  function S0(t) {
    return !!(t && typeof t == "object" && "message" in t && "messages" in t);
  }
  function M0(t) {
    return typeof t == "string" || N0(t);
  }
  function N0(t) {
    return !!(t && typeof t == "object" && "byteLength" in t && "byteOffset" in t);
  }

  // node_modules/orderedmap/dist/index.js
  function Ee(t) {
    this.content = t;
  }
  Ee.prototype = {
    constructor: Ee,
    find: function(t) {
      for (var e = 0; e < this.content.length; e += 2)
        if (this.content[e] === t) return e;
      return -1;
    },
    // :: (string) \u2192 ?any
    // Retrieve the value stored under `key`, or return undefined when
    // no such key exists.
    get: function(t) {
      var e = this.find(t);
      return e == -1 ? void 0 : this.content[e + 1];
    },
    // :: (string, any, ?string) \u2192 OrderedMap
    // Create a new map by replacing the value of `key` with a new
    // value, or adding a binding to the end of the map. If `newKey` is
    // given, the key of the binding will be replaced with that key.
    update: function(t, e, n) {
      var r = n && n != t ? this.remove(n) : this, i = r.find(t), o = r.content.slice();
      return i == -1 ? o.push(n || t, e) : (o[i + 1] = e, n && (o[i] = n)), new Ee(o);
    },
    // :: (string) \u2192 OrderedMap
    // Return a map with the given key removed, if it existed.
    remove: function(t) {
      var e = this.find(t);
      if (e == -1) return this;
      var n = this.content.slice();
      return n.splice(e, 2), new Ee(n);
    },
    // :: (string, any) \u2192 OrderedMap
    // Add a new key to the start of the map.
    addToStart: function(t, e) {
      return new Ee([t, e].concat(this.remove(t).content));
    },
    // :: (string, any) \u2192 OrderedMap
    // Add a new key to the end of the map.
    addToEnd: function(t, e) {
      var n = this.remove(t).content.slice();
      return n.push(t, e), new Ee(n);
    },
    // :: (string, string, any) \u2192 OrderedMap
    // Add a key after the given key. If `place` is not found, the new
    // key is added to the end.
    addBefore: function(t, e, n) {
      var r = this.remove(e), i = r.content.slice(), o = r.find(t);
      return i.splice(o == -1 ? i.length : o, 0, e, n), new Ee(i);
    },
    // :: ((key: string, value: any))
    // Call the given function for each key/value pair in the map, in
    // order.
    forEach: function(t) {
      for (var e = 0; e < this.content.length; e += 2)
        t(this.content[e], this.content[e + 1]);
    },
    // :: (union<Object, OrderedMap>) \u2192 OrderedMap
    // Create a new map by prepending the keys in this map that don't
    // appear in `map` before the keys in `map`.
    prepend: function(t) {
      return t = Ee.from(t), t.size ? new Ee(t.content.concat(this.subtract(t).content)) : this;
    },
    // :: (union<Object, OrderedMap>) \u2192 OrderedMap
    // Create a new map by appending the keys in this map that don't
    // appear in `map` after the keys in `map`.
    append: function(t) {
      return t = Ee.from(t), t.size ? new Ee(this.subtract(t).content.concat(t.content)) : this;
    },
    // :: (union<Object, OrderedMap>) \u2192 OrderedMap
    // Create a map containing all the keys in this map that don't
    // appear in `map`.
    subtract: function(t) {
      var e = this;
      t = Ee.from(t);
      for (var n = 0; n < t.content.length; n += 2)
        e = e.remove(t.content[n]);
      return e;
    },
    // :: () \u2192 Object
    // Turn ordered map into a plain object.
    toObject: function() {
      var t = {};
      return this.forEach(function(e, n) {
        t[e] = n;
      }), t;
    },
    // :: number
    // The amount of keys in this map.
    get size() {
      return this.content.length >> 1;
    }
  };
  Ee.from = function(t) {
    if (t instanceof Ee) return t;
    var e = [];
    if (t) for (var n in t) e.push(n, t[n]);
    return new Ee(e);
  };
  var lu = Ee;

  // node_modules/prosemirror-model/dist/index.js
  function Td(t, e, n) {
    for (let r = 0; ; r++) {
      if (r == t.childCount || r == e.childCount)
        return t.childCount == e.childCount ? null : n;
      let i = t.child(r), o = e.child(r);
      if (i == o) {
        n += i.nodeSize;
        continue;
      }
      if (!i.sameMarkup(o))
        return n;
      if (i.isText && i.text != o.text) {
        let s = i.text, l = o.text, a = 0;
        for (; s[a] == l[a]; a++)
          n++;
        return a && a < s.length && a < l.length && Ed(s.charCodeAt(a - 1)) && vd(s.charCodeAt(a)) && n--, n;
      }
      if (i.content.size || o.content.size) {
        let s = Td(i.content, o.content, n + 1);
        if (s != null)
          return s;
      }
      n += i.nodeSize;
    }
  }
  function Ad(t, e, n, r) {
    for (let i = t.childCount, o = e.childCount; ; ) {
      if (i == 0 || o == 0)
        return i == o ? null : { a: n, b: r };
      let s = t.child(--i), l = e.child(--o), a = s.nodeSize;
      if (s == l) {
        n -= a, r -= a;
        continue;
      }
      if (!s.sameMarkup(l))
        return { a: n, b: r };
      if (s.isText && s.text != l.text) {
        let u = s.text, c = l.text, f = u.length, h = c.length;
        for (; f > 0 && h > 0 && u[f - 1] == c[h - 1]; )
          f--, h--, n--, r--;
        return f && h && f < u.length && Ed(u.charCodeAt(f - 1)) && vd(u.charCodeAt(f)) && (n++, r++), { a: n, b: r };
      }
      if (s.content.size || l.content.size) {
        let u = Ad(s.content, l.content, n - 1, r - 1);
        if (u)
          return u;
      }
      n -= a, r -= a;
    }
  }
  function vd(t) {
    return t >= 56320 && t < 57344;
  }
  function Ed(t) {
    return t >= 55296 && t < 56320;
  }
  var A = class t {
    /**
    @internal
    */
    constructor(e, n) {
      if (this.content = e, this.size = n || 0, n == null)
        for (let r = 0; r < e.length; r++)
          this.size += e[r].nodeSize;
    }
    /**
    Invoke a callback for all descendant nodes between the given two
    positions (relative to start of this fragment). Doesn't descend
    into a node when the callback returns `false`.
    */
    nodesBetween(e, n, r, i = 0, o) {
      for (let s = 0, l = 0; l < n; s++) {
        let a = this.content[s], u = l + a.nodeSize;
        if (u > e && r(a, i + l, o || null, s) !== !1 && a.content.size) {
          let c = l + 1;
          a.nodesBetween(Math.max(0, e - c), Math.min(a.content.size, n - c), r, i + c);
        }
        l = u;
      }
    }
    /**
    Call the given callback for every descendant node. `pos` will be
    relative to the start of the fragment. The callback may return
    `false` to prevent traversal of a given node's children.
    */
    descendants(e) {
      this.nodesBetween(0, this.size, e);
    }
    /**
    Extract the text between `from` and `to`. See the same method on
    [`Node`](https://prosemirror.net/docs/ref/#model.Node.textBetween).
    */
    textBetween(e, n, r, i) {
      let o = "", s = !0;
      return this.nodesBetween(e, n, (l, a) => {
        let u = l.isText ? l.text.slice(Math.max(e, a) - a, n - a) : l.isLeaf ? i ? typeof i == "function" ? i(l) : i : l.type.spec.leafText ? l.type.spec.leafText(l) : "" : "";
        l.isBlock && (l.isLeaf && u || l.isTextblock) && r && (s ? s = !1 : o += r), o += u;
      }, 0), o;
    }
    /**
    Create a new fragment containing the combined content of this
    fragment and the other.
    */
    append(e) {
      if (!e.size)
        return this;
      if (!this.size)
        return e;
      let n = this.lastChild, r = e.firstChild, i = this.content.slice(), o = 0;
      for (n.isText && n.sameMarkup(r) && (i[i.length - 1] = n.withText(n.text + r.text), o = 1); o < e.content.length; o++)
        i.push(e.content[o]);
      return new t(i, this.size + e.size);
    }
    /**
    Cut out the sub-fragment between the two given positions.
    */
    cut(e, n = this.size) {
      if (e == 0 && n == this.size)
        return this;
      let r = [], i = 0;
      if (n > e)
        for (let o = 0, s = 0; s < n; o++) {
          let l = this.content[o], a = s + l.nodeSize;
          a > e && ((s < e || a > n) && (l.isText ? l = l.cut(Math.max(0, e - s), Math.min(l.text.length, n - s)) : l = l.cut(Math.max(0, e - s - 1), Math.min(l.content.size, n - s - 1))), r.push(l), i += l.nodeSize), s = a;
        }
      return new t(r, i);
    }
    /**
    @internal
    */
    cutByIndex(e, n) {
      return e == n ? t.empty : e == 0 && n == this.content.length ? this : new t(this.content.slice(e, n));
    }
    /**
    Create a new fragment in which the node at the given index is
    replaced by the given node.
    */
    replaceChild(e, n) {
      let r = this.content[e];
      if (r == n)
        return this;
      let i = this.content.slice(), o = this.size + n.nodeSize - r.nodeSize;
      return i[e] = n, new t(i, o);
    }
    /**
    Create a new fragment by prepending the given node to this
    fragment.
    */
    addToStart(e) {
      return new t([e].concat(this.content), this.size + e.nodeSize);
    }
    /**
    Create a new fragment by appending the given node to this
    fragment.
    */
    addToEnd(e) {
      return new t(this.content.concat(e), this.size + e.nodeSize);
    }
    /**
    Compare this fragment to another one.
    */
    eq(e) {
      if (this.content.length != e.content.length)
        return !1;
      for (let n = 0; n < this.content.length; n++)
        if (!this.content[n].eq(e.content[n]))
          return !1;
      return !0;
    }
    /**
    The first child of the fragment, or `null` if it is empty.
    */
    get firstChild() {
      return this.content.length ? this.content[0] : null;
    }
    /**
    The last child of the fragment, or `null` if it is empty.
    */
    get lastChild() {
      return this.content.length ? this.content[this.content.length - 1] : null;
    }
    /**
    The number of child nodes in this fragment.
    */
    get childCount() {
      return this.content.length;
    }
    /**
    Get the child node at the given index. Raise an error when the
    index is out of range.
    */
    child(e) {
      let n = this.content[e];
      if (!n)
        throw new RangeError("Index " + e + " out of range for " + this);
      return n;
    }
    /**
    Get the child node at the given index, if it exists.
    */
    maybeChild(e) {
      return this.content[e] || null;
    }
    /**
    Call `f` for every child node, passing the node, its offset
    into this parent node, and its index.
    */
    forEach(e) {
      for (let n = 0, r = 0; n < this.content.length; n++) {
        let i = this.content[n];
        e(i, r, n), r += i.nodeSize;
      }
    }
    /**
    Find the first position at which this fragment and another
    fragment differ, or `null` if they are the same.
    */
    findDiffStart(e, n = 0) {
      return Td(this, e, n);
    }
    /**
    Find the first position, searching from the end, at which this
    fragment and the given fragment differ, or `null` if they are
    the same. Since this position will not be the same in both
    nodes, an object with two separate positions is returned.
    */
    findDiffEnd(e, n = this.size, r = e.size) {
      return Ad(this, e, n, r);
    }
    /**
    Find the index and inner offset corresponding to a given relative
    position in this fragment. The result object will be reused
    (overwritten) the next time the function is called. @internal
    */
    findIndex(e) {
      if (e == 0)
        return il(0, e);
      if (e == this.size)
        return il(this.content.length, e);
      if (e > this.size || e < 0)
        throw new RangeError(`Position ${e} outside of fragment (${this})`);
      for (let n = 0, r = 0; ; n++) {
        let i = this.child(n), o = r + i.nodeSize;
        if (o >= e)
          return o == e ? il(n + 1, o) : il(n, r);
        r = o;
      }
    }
    /**
    Return a debugging string that describes this fragment.
    */
    toString() {
      return "<" + this.toStringInner() + ">";
    }
    /**
    @internal
    */
    toStringInner() {
      return this.content.join(", ");
    }
    /**
    Create a JSON-serializeable representation of this fragment.
    */
    toJSON() {
      return this.content.length ? this.content.map((e) => e.toJSON()) : null;
    }
    /**
    Deserialize a fragment from its JSON representation.
    */
    static fromJSON(e, n) {
      if (!n)
        return t.empty;
      if (!Array.isArray(n))
        throw new RangeError("Invalid input for Fragment.fromJSON");
      return t.fromArray(n.map(e.nodeFromJSON));
    }
    /**
    Build a fragment from an array of nodes. Ensures that adjacent
    text nodes with the same marks are joined together.
    */
    static fromArray(e) {
      if (!e.length)
        return t.empty;
      let n, r = 0;
      for (let i = 0; i < e.length; i++) {
        let o = e[i];
        r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (n || (n = e.slice(0, i)), n[n.length - 1] = o.withText(n[n.length - 1].text + o.text)) : n && n.push(o);
      }
      return new t(n || e, r);
    }
    /**
    Create a fragment from something that can be interpreted as a
    set of nodes. For `null`, it returns the empty fragment. For a
    fragment, the fragment itself. For a node or array of nodes, a
    fragment containing those nodes.
    */
    static from(e) {
      if (!e)
        return t.empty;
      if (e instanceof t)
        return e;
      if (Array.isArray(e))
        return this.fromArray(e);
      if (e.attrs)
        return new t([e], e.nodeSize);
      throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
    }
  };
  A.empty = new A([], 0);
  var au = { index: 0, offset: 0 };
  function il(t, e) {
    return au.index = t, au.offset = e, au;
  }
  function ll(t, e) {
    if (t === e)
      return !0;
    if (!(t && typeof t == "object") || !(e && typeof e == "object"))
      return !1;
    let n = Array.isArray(t);
    if (Array.isArray(e) != n)
      return !1;
    if (n) {
      if (t.length != e.length)
        return !1;
      for (let r = 0; r < t.length; r++)
        if (!ll(t[r], e[r]))
          return !1;
    } else {
      for (let r in t)
        if (!(r in e) || !ll(t[r], e[r]))
          return !1;
      for (let r in e)
        if (!(r in t))
          return !1;
    }
    return !0;
  }
  var Z = class t {
    /**
    @internal
    */
    constructor(e, n) {
      this.type = e, this.attrs = n;
    }
    /**
    Given a set of marks, create a new set which contains this one as
    well, in the right position. If this mark is already in the set,
    the set itself is returned. If any marks that are set to be
    [exclusive](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) with this mark are present,
    those are replaced by this one.
    */
    addToSet(e) {
      let n, r = !1;
      for (let i = 0; i < e.length; i++) {
        let o = e[i];
        if (this.eq(o))
          return e;
        if (this.type.excludes(o.type))
          n || (n = e.slice(0, i));
        else {
          if (o.type.excludes(this.type))
            return e;
          !r && o.type.rank > this.type.rank && (n || (n = e.slice(0, i)), n.push(this), r = !0), n && n.push(o);
        }
      }
      return n || (n = e.slice()), r || n.push(this), n;
    }
    /**
    Remove this mark from the given set, returning a new set. If this
    mark is not in the set, the set itself is returned.
    */
    removeFromSet(e) {
      for (let n = 0; n < e.length; n++)
        if (this.eq(e[n]))
          return e.slice(0, n).concat(e.slice(n + 1));
      return e;
    }
    /**
    Test whether this mark is in the given set of marks.
    */
    isInSet(e) {
      for (let n = 0; n < e.length; n++)
        if (this.eq(e[n]))
          return !0;
      return !1;
    }
    /**
    Test whether this mark has the same type and attributes as
    another mark.
    */
    eq(e) {
      return this == e || this.type == e.type && ll(this.attrs, e.attrs);
    }
    /**
    Convert this mark to a JSON-serializeable representation.
    */
    toJSON() {
      let e = { type: this.type.name };
      for (let n in this.attrs) {
        e.attrs = this.attrs;
        break;
      }
      return e;
    }
    /**
    Deserialize a mark from JSON.
    */
    static fromJSON(e, n) {
      if (!n)
        throw new RangeError("Invalid input for Mark.fromJSON");
      let r = e.marks[n.type];
      if (!r)
        throw new RangeError(`There is no mark type ${n.type} in this schema`);
      return r.create(n.attrs);
    }
    /**
    Test whether two sets of marks are identical.
    */
    static sameSet(e, n) {
      if (e == n)
        return !0;
      if (e.length != n.length)
        return !1;
      for (let r = 0; r < e.length; r++)
        if (!e[r].eq(n[r]))
          return !1;
      return !0;
    }
    /**
    Create a properly sorted mark set from null, a single mark, or an
    unsorted array of marks.
    */
    static setFrom(e) {
      if (!e || Array.isArray(e) && e.length == 0)
        return t.none;
      if (e instanceof t)
        return [e];
      let n = e.slice();
      return n.sort((r, i) => r.type.rank - i.type.rank), n;
    }
  };
  Z.none = [];
  var wn = class extends Error {
  }, E = class t {
    /**
    Create a slice. When specifying a non-zero open depth, you must
    make sure that there are nodes of at least that depth at the
    appropriate side of the fragment\u2014i.e. if the fragment is an
    empty paragraph node, `openStart` and `openEnd` can't be greater
    than 1.
    
    It is not necessary for the content of open nodes to conform to
    the schema's content constraints, though it should be a valid
    start/end/middle for such a node, depending on which sides are
    open.
    */
    constructor(e, n, r) {
      this.content = e, this.openStart = n, this.openEnd = r;
    }
    /**
    The size this slice would add when inserted into a document.
    */
    get size() {
      return this.content.size - this.openStart - this.openEnd;
    }
    /**
    @internal
    */
    insertAt(e, n) {
      let r = Rd(this.content, e + this.openStart, n, this.openStart + 1, this.openEnd + 1);
      return r && new t(r, this.openStart, this.openEnd);
    }
    /**
    @internal
    */
    removeBetween(e, n) {
      return new t(Od(this.content, e + this.openStart, n + this.openStart), this.openStart, this.openEnd);
    }
    /**
    Tests whether this slice is equal to another slice.
    */
    eq(e) {
      return this.content.eq(e.content) && this.openStart == e.openStart && this.openEnd == e.openEnd;
    }
    /**
    @internal
    */
    toString() {
      return this.content + "(" + this.openStart + "," + this.openEnd + ")";
    }
    /**
    Convert a slice to a JSON-serializable representation.
    */
    toJSON() {
      if (!this.content.size)
        return null;
      let e = { content: this.content.toJSON() };
      return this.openStart > 0 && (e.openStart = this.openStart), this.openEnd > 0 && (e.openEnd = this.openEnd), e;
    }
    /**
    Deserialize a slice from its JSON representation.
    */
    static fromJSON(e, n) {
      if (!n)
        return t.empty;
      let r = n.openStart || 0, i = n.openEnd || 0;
      if (typeof r != "number" || typeof i != "number")
        throw new RangeError("Invalid input for Slice.fromJSON");
      return new t(A.fromJSON(e, n.content), r, i);
    }
    /**
    Create a slice from a fragment by taking the maximum possible
    open value on both side of the fragment.
    */
    static maxOpen(e, n = !0) {
      let r = 0, i = 0;
      for (let o = e.firstChild; o && !o.isLeaf && (n || !o.type.spec.isolating); o = o.firstChild)
        r++;
      for (let o = e.lastChild; o && !o.isLeaf && (n || !o.type.spec.isolating); o = o.lastChild)
        i++;
      return new t(e, r, i);
    }
  };
  E.empty = new E(A.empty, 0, 0);
  function Od(t, e, n) {
    let { index: r, offset: i } = t.findIndex(e), o = t.maybeChild(r), { index: s, offset: l } = t.findIndex(n);
    if (i == e || o.isText) {
      if (l != n && !t.child(s).isText)
        throw new RangeError("Removing non-flat range");
      return t.cut(0, e).append(t.cut(n));
    }
    if (r != s)
      throw new RangeError("Removing non-flat range");
    return t.replaceChild(r, o.copy(Od(o.content, e - i - 1, n - i - 1)));
  }
  function Rd(t, e, n, r, i, o) {
    let { index: s, offset: l } = t.findIndex(e), a = t.maybeChild(s);
    if (l == e || a.isText)
      return o && r <= 0 && i <= 0 && !o.canReplace(s, s, n) ? null : t.cut(0, e).append(n).append(t.cut(e));
    let u = Rd(a.content, e - l - 1, n, s == 0 ? r - 1 : 0, s == t.childCount - 1 ? i - 1 : 0, a);
    return u && t.replaceChild(s, a.copy(u));
  }
  function I0(t, e, n) {
    if (n.openStart > t.depth)
      throw new wn("Inserted content deeper than insertion position");
    if (t.depth - n.openStart != e.depth - n.openEnd)
      throw new wn("Inconsistent open depths");
    return Dd(t, e, n, 0);
  }
  function Dd(t, e, n, r) {
    let i = t.index(r), o = t.node(r);
    if (i == e.index(r) && r < t.depth - n.openStart) {
      let s = Dd(t, e, n, r + 1);
      return o.copy(o.content.replaceChild(i, s));
    } else if (n.content.size)
      if (!n.openStart && !n.openEnd && t.depth == r && e.depth == r) {
        let s = t.parent, l = s.content;
        return Jn(s, l.cut(0, t.parentOffset).append(n.content).append(l.cut(e.parentOffset)));
      } else {
        let { start: s, end: l } = T0(n, t);
        return Jn(o, Ld(t, s, l, e, r));
      }
    else return Jn(o, al(t, e, r));
  }
  function Pd(t, e) {
    if (!e.type.compatibleContent(t.type))
      throw new wn("Cannot join " + e.type.name + " onto " + t.type.name);
  }
  function uu(t, e, n) {
    let r = t.node(n);
    return Pd(r, e.node(n)), r;
  }
  function Kn(t, e) {
    let n = e.length - 1;
    n >= 0 && t.isText && t.sameMarkup(e[n]) ? e[n] = t.withText(e[n].text + t.text) : e.push(t);
  }
  function yo(t, e, n, r) {
    let i = (e || t).node(n), o = 0, s = e ? e.index(n) : i.childCount;
    t && (o = t.index(n), t.depth > n ? o++ : t.textOffset && (Kn(t.nodeAfter, r), o++));
    for (let l = o; l < s; l++)
      Kn(i.child(l), r);
    e && e.depth == n && e.textOffset && Kn(e.nodeBefore, r);
  }
  function Jn(t, e) {
    if (!t.type.validContent(e))
      throw new wn("Invalid content for node " + t.type.name);
    return t.copy(e);
  }
  function Ld(t, e, n, r, i) {
    let o = t.depth > i && uu(t, e, i + 1), s = r.depth > i && uu(n, r, i + 1), l = [];
    return yo(null, t, i, l), o && s && e.index(i) == n.index(i) ? (Pd(o, s), Kn(Jn(o, Ld(t, e, n, r, i + 1)), l)) : (o && Kn(Jn(o, al(t, e, i + 1)), l), yo(e, n, i, l), s && Kn(Jn(s, al(n, r, i + 1)), l)), yo(r, null, i, l), new A(l);
  }
  function al(t, e, n) {
    let r = [];
    if (yo(null, t, n, r), t.depth > n) {
      let i = uu(t, e, n + 1);
      Kn(Jn(i, al(t, e, n + 1)), r);
    }
    return yo(e, null, n, r), new A(r);
  }
  function T0(t, e) {
    let n = e.depth - t.openStart, i = e.node(n).copy(t.content);
    for (let o = n - 1; o >= 0; o--)
      i = e.node(o).copy(A.from(i));
    return {
      start: i.resolveNoCache(t.openStart + n),
      end: i.resolveNoCache(i.content.size - t.openEnd - n)
    };
  }
  var ul = class t {
    /**
    @internal
    */
    constructor(e, n, r) {
      this.pos = e, this.path = n, this.parentOffset = r, this.depth = n.length / 3 - 1;
    }
    /**
    @internal
    */
    resolveDepth(e) {
      return e == null ? this.depth : e < 0 ? this.depth + e : e;
    }
    /**
    The parent node that the position points into. Note that even if
    a position points into a text node, that node is not considered
    the parent\u2014text nodes are \u2018flat\u2019 in this model, and have no content.
    */
    get parent() {
      return this.node(this.depth);
    }
    /**
    The root node in which the position was resolved.
    */
    get doc() {
      return this.node(0);
    }
    /**
    The ancestor node at the given level. `p.node(p.depth)` is the
    same as `p.parent`.
    */
    node(e) {
      return this.path[this.resolveDepth(e) * 3];
    }
    /**
    The index into the ancestor at the given level. If this points
    at the 3rd node in the 2nd paragraph on the top level, for
    example, `p.index(0)` is 1 and `p.index(1)` is 2.
    */
    index(e) {
      return this.path[this.resolveDepth(e) * 3 + 1];
    }
    /**
    The index pointing after this position into the ancestor at the
    given level.
    */
    indexAfter(e) {
      return e = this.resolveDepth(e), this.index(e) + (e == this.depth && !this.textOffset ? 0 : 1);
    }
    /**
    The (absolute) position at the start of the node at the given
    level.
    */
    start(e) {
      return e = this.resolveDepth(e), e == 0 ? 0 : this.path[e * 3 - 1] + 1;
    }
    /**
    The (absolute) position at the end of the node at the given
    level.
    */
    end(e) {
      return e = this.resolveDepth(e), this.start(e) + this.node(e).content.size;
    }
    /**
    The (absolute) position directly before the wrapping node at the
    given level, or, when `depth` is `this.depth + 1`, the original
    position.
    */
    before(e) {
      if (e = this.resolveDepth(e), !e)
        throw new RangeError("There is no position before the top-level node");
      return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1];
    }
    /**
    The (absolute) position directly after the wrapping node at the
    given level, or the original position when `depth` is `this.depth + 1`.
    */
    after(e) {
      if (e = this.resolveDepth(e), !e)
        throw new RangeError("There is no position after the top-level node");
      return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1] + this.path[e * 3].nodeSize;
    }
    /**
    When this position points into a text node, this returns the
    distance between the position and the start of the text node.
    Will be zero for positions that point between nodes.
    */
    get textOffset() {
      return this.pos - this.path[this.path.length - 1];
    }
    /**
    Get the node directly after the position, if any. If the position
    points into a text node, only the part of that node after the
    position is returned.
    */
    get nodeAfter() {
      let e = this.parent, n = this.index(this.depth);
      if (n == e.childCount)
        return null;
      let r = this.pos - this.path[this.path.length - 1], i = e.child(n);
      return r ? e.child(n).cut(r) : i;
    }
    /**
    Get the node directly before the position, if any. If the
    position points into a text node, only the part of that node
    before the position is returned.
    */
    get nodeBefore() {
      let e = this.index(this.depth), n = this.pos - this.path[this.path.length - 1];
      return n ? this.parent.child(e).cut(0, n) : e == 0 ? null : this.parent.child(e - 1);
    }
    /**
    Get the position at the given index in the parent node at the
    given depth (which defaults to `this.depth`).
    */
    posAtIndex(e, n) {
      n = this.resolveDepth(n);
      let r = this.path[n * 3], i = n == 0 ? 0 : this.path[n * 3 - 1] + 1;
      for (let o = 0; o < e; o++)
        i += r.child(o).nodeSize;
      return i;
    }
    /**
    Get the marks at this position, factoring in the surrounding
    marks' [`inclusive`](https://prosemirror.net/docs/ref/#model.MarkSpec.inclusive) property. If the
    position is at the start of a non-empty node, the marks of the
    node after it (if any) are returned.
    */
    marks() {
      let e = this.parent, n = this.index();
      if (e.content.size == 0)
        return Z.none;
      if (this.textOffset)
        return e.child(n).marks;
      let r = e.maybeChild(n - 1), i = e.maybeChild(n);
      if (!r) {
        let l = r;
        r = i, i = l;
      }
      let o = r.marks;
      for (var s = 0; s < o.length; s++)
        o[s].type.spec.inclusive === !1 && (!i || !o[s].isInSet(i.marks)) && (o = o[s--].removeFromSet(o));
      return o;
    }
    /**
    Get the marks after the current position, if any, except those
    that are non-inclusive and not present at position `$end`. This
    is mostly useful for getting the set of marks to preserve after a
    deletion. Will return `null` if this position is at the end of
    its parent node or its parent node isn't a textblock (in which
    case no marks should be preserved).
    */
    marksAcross(e) {
      let n = this.parent.maybeChild(this.index());
      if (!n || !n.isInline)
        return null;
      let r = n.marks, i = e.parent.maybeChild(e.index());
      for (var o = 0; o < r.length; o++)
        r[o].type.spec.inclusive === !1 && (!i || !r[o].isInSet(i.marks)) && (r = r[o--].removeFromSet(r));
      return r;
    }
    /**
    The depth up to which this position and the given (non-resolved)
    position share the same parent nodes.
    */
    sharedDepth(e) {
      for (let n = this.depth; n > 0; n--)
        if (this.start(n) <= e && this.end(n) >= e)
          return n;
      return 0;
    }
    /**
    Returns a range based on the place where this position and the
    given position diverge around block content. If both point into
    the same textblock, for example, a range around that textblock
    will be returned. If they point into different blocks, the range
    around those blocks in their shared ancestor is returned. You can
    pass in an optional predicate that will be called with a parent
    node to see if a range into that parent is acceptable.
    */
    blockRange(e = this, n) {
      if (e.pos < this.pos)
        return e.blockRange(this);
      for (let r = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); r >= 0; r--)
        if (e.pos <= this.end(r) && (!n || n(this.node(r))))
          return new xo(this, e, r);
      return null;
    }
    /**
    Query whether the given position shares the same parent node.
    */
    sameParent(e) {
      return this.pos - this.parentOffset == e.pos - e.parentOffset;
    }
    /**
    Return the greater of this and the given position.
    */
    max(e) {
      return e.pos > this.pos ? e : this;
    }
    /**
    Return the smaller of this and the given position.
    */
    min(e) {
      return e.pos < this.pos ? e : this;
    }
    /**
    @internal
    */
    toString() {
      let e = "";
      for (let n = 1; n <= this.depth; n++)
        e += (e ? "/" : "") + this.node(n).type.name + "_" + this.index(n - 1);
      return e + ":" + this.parentOffset;
    }
    /**
    @internal
    */
    static resolve(e, n) {
      if (!(n >= 0 && n <= e.content.size))
        throw new RangeError("Position " + n + " out of range");
      let r = [], i = 0, o = n;
      for (let s = e; ; ) {
        let { index: l, offset: a } = s.content.findIndex(o), u = o - a;
        if (r.push(s, l, i + a), !u || (s = s.child(l), s.isText))
          break;
        o = u - 1, i += a + 1;
      }
      return new t(n, r, o);
    }
    /**
    @internal
    */
    static resolveCached(e, n) {
      let r = gd.get(e);
      if (r)
        for (let o = 0; o < r.elts.length; o++) {
          let s = r.elts[o];
          if (s.pos == n)
            return s;
        }
      else
        gd.set(e, r = new cu());
      let i = r.elts[r.i] = t.resolve(e, n);
      return r.i = (r.i + 1) % A0, i;
    }
  }, cu = class {
    constructor() {
      this.elts = [], this.i = 0;
    }
  }, A0 = 12, gd = /* @__PURE__ */ new WeakMap(), xo = class {
    /**
    Construct a node range. `$from` and `$to` should point into the
    same node until at least the given `depth`, since a node range
    denotes an adjacent set of nodes in a single parent node.
    */
    constructor(e, n, r) {
      this.$from = e, this.$to = n, this.depth = r;
    }
    /**
    The position at the start of the range.
    */
    get start() {
      return this.$from.before(this.depth + 1);
    }
    /**
    The position at the end of the range.
    */
    get end() {
      return this.$to.after(this.depth + 1);
    }
    /**
    The parent node that the range points into.
    */
    get parent() {
      return this.$from.node(this.depth);
    }
    /**
    The start index of the range in the parent node.
    */
    get startIndex() {
      return this.$from.index(this.depth);
    }
    /**
    The end index of the range in the parent node.
    */
    get endIndex() {
      return this.$to.indexAfter(this.depth);
    }
  }, v0 = /* @__PURE__ */ Object.create(null), We = class t {
    /**
    @internal
    */
    constructor(e, n, r, i = Z.none) {
      this.type = e, this.attrs = n, this.marks = i, this.content = r || A.empty;
    }
    /**
    The array of this node's child nodes.
    */
    get children() {
      return this.content.content;
    }
    /**
    The size of this node, as defined by the integer-based [indexing
    scheme](https://prosemirror.net/docs/guide/#doc.indexing). For text nodes, this is the
    amount of characters. For other leaf nodes, it is one. For
    non-leaf nodes, it is the size of the content plus two (the
    start and end token).
    */
    get nodeSize() {
      return this.isLeaf ? 1 : 2 + this.content.size;
    }
    /**
    The number of children that the node has.
    */
    get childCount() {
      return this.content.childCount;
    }
    /**
    Get the child node at the given index. Raises an error when the
    index is out of range.
    */
    child(e) {
      return this.content.child(e);
    }
    /**
    Get the child node at the given index, if it exists.
    */
    maybeChild(e) {
      return this.content.maybeChild(e);
    }
    /**
    Call `f` for every child node, passing the node, its offset
    into this parent node, and its index.
    */
    forEach(e) {
      this.content.forEach(e);
    }
    /**
    Invoke a callback for all descendant nodes recursively overlapping
    the given two positions that are relative to start of this
    node's content. This includes all ancestors of the nodes
    containing the two positions. The callback is invoked with the
    node, its position relative to the original node (method receiver),
    its parent node, and its child index. When the callback returns
    false for a given node, that node's children will not be
    recursed over. The last parameter can be used to specify a
    starting position to count from.
    */
    nodesBetween(e, n, r, i = 0) {
      this.content.nodesBetween(e, n, r, i, this);
    }
    /**
    Call the given callback for every descendant node. Doesn't
    descend into a node when the callback returns `false`.
    */
    descendants(e) {
      this.nodesBetween(0, this.content.size, e);
    }
    /**
    Concatenates all the text nodes found in this fragment and its
    children.
    */
    get textContent() {
      return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
    }
    /**
    Get all text between positions `from` and `to`. When
    `blockSeparator` is given, it will be inserted to separate text
    from different block nodes. If `leafText` is given, it'll be
    inserted for every non-text leaf node encountered, otherwise
    [`leafText`](https://prosemirror.net/docs/ref/#model.NodeSpec.leafText) will be used.
    */
    textBetween(e, n, r, i) {
      return this.content.textBetween(e, n, r, i);
    }
    /**
    Returns this node's first child, or `null` if there are no
    children.
    */
    get firstChild() {
      return this.content.firstChild;
    }
    /**
    Returns this node's last child, or `null` if there are no
    children.
    */
    get lastChild() {
      return this.content.lastChild;
    }
    /**
    Test whether two nodes represent the same piece of document.
    */
    eq(e) {
      return this == e || this.sameMarkup(e) && this.content.eq(e.content);
    }
    /**
    Compare the markup (type, attributes, and marks) of this node to
    those of another. Returns `true` if both have the same markup.
    */
    sameMarkup(e) {
      return this.hasMarkup(e.type, e.attrs, e.marks);
    }
    /**
    Check whether this node's markup correspond to the given type,
    attributes, and marks.
    */
    hasMarkup(e, n, r) {
      return this.type == e && ll(this.attrs, n || e.defaultAttrs || v0) && Z.sameSet(this.marks, r || Z.none);
    }
    /**
    Create a new node with the same markup as this node, containing
    the given content (or empty, if no content is given).
    */
    copy(e = null) {
      return e == this.content ? this : new t(this.type, this.attrs, e, this.marks);
    }
    /**
    Create a copy of this node, with the given set of marks instead
    of the node's own marks.
    */
    mark(e) {
      return e == this.marks ? this : new t(this.type, this.attrs, this.content, e);
    }
    /**
    Create a copy of this node with only the content between the
    given positions. If `to` is not given, it defaults to the end of
    the node.
    */
    cut(e, n = this.content.size) {
      return e == 0 && n == this.content.size ? this : this.copy(this.content.cut(e, n));
    }
    /**
    Cut out the part of the document between the given positions, and
    return it as a `Slice` object.
    */
    slice(e, n = this.content.size, r = !1) {
      if (e == n)
        return E.empty;
      let i = this.resolve(e), o = this.resolve(n), s = r ? 0 : i.sharedDepth(n), l = i.start(s), u = i.node(s).content.cut(i.pos - l, o.pos - l);
      return new E(u, i.depth - s, o.depth - s);
    }
    /**
    Replace the part of the document between the given positions with
    the given slice. The slice must 'fit', meaning its open sides
    must be able to connect to the surrounding content, and its
    content nodes must be valid children for the node they are placed
    into. If any of this is violated, an error of type
    [`ReplaceError`](https://prosemirror.net/docs/ref/#model.ReplaceError) is thrown.
    */
    replace(e, n, r) {
      return I0(this.resolve(e), this.resolve(n), r);
    }
    /**
    Find the node directly after the given position.
    */
    nodeAt(e) {
      for (let n = this; ; ) {
        let { index: r, offset: i } = n.content.findIndex(e);
        if (n = n.maybeChild(r), !n)
          return null;
        if (i == e || n.isText)
          return n;
        e -= i + 1;
      }
    }
    /**
    Find the (direct) child node after the given offset, if any,
    and return it along with its index and offset relative to this
    node.
    */
    childAfter(e) {
      let { index: n, offset: r } = this.content.findIndex(e);
      return { node: this.content.maybeChild(n), index: n, offset: r };
    }
    /**
    Find the (direct) child node before the given offset, if any,
    and return it along with its index and offset relative to this
    node.
    */
    childBefore(e) {
      if (e == 0)
        return { node: null, index: 0, offset: 0 };
      let { index: n, offset: r } = this.content.findIndex(e);
      if (r < e)
        return { node: this.content.child(n), index: n, offset: r };
      let i = this.content.child(n - 1);
      return { node: i, index: n - 1, offset: r - i.nodeSize };
    }
    /**
    Resolve the given position in the document, returning an
    [object](https://prosemirror.net/docs/ref/#model.ResolvedPos) with information about its context.
    */
    resolve(e) {
      return ul.resolveCached(this, e);
    }
    /**
    @internal
    */
    resolveNoCache(e) {
      return ul.resolve(this, e);
    }
    /**
    Test whether a given mark or mark type occurs in this document
    between the two given positions.
    */
    rangeHasMark(e, n, r) {
      let i = !1;
      return n > e && this.nodesBetween(e, n, (o) => (r.isInSet(o.marks) && (i = !0), !i)), i;
    }
    /**
    True when this is a block (non-inline node)
    */
    get isBlock() {
      return this.type.isBlock;
    }
    /**
    True when this is a textblock node, a block node with inline
    content.
    */
    get isTextblock() {
      return this.type.isTextblock;
    }
    /**
    True when this node allows inline content.
    */
    get inlineContent() {
      return this.type.inlineContent;
    }
    /**
    True when this is an inline node (a text node or a node that can
    appear among text).
    */
    get isInline() {
      return this.type.isInline;
    }
    /**
    True when this is a text node.
    */
    get isText() {
      return this.type.isText;
    }
    /**
    True when this is a leaf node.
    */
    get isLeaf() {
      return this.type.isLeaf;
    }
    /**
    True when this is an atom, i.e. when it does not have directly
    editable content. This is usually the same as `isLeaf`, but can
    be configured with the [`atom` property](https://prosemirror.net/docs/ref/#model.NodeSpec.atom)
    on a node's spec (typically used when the node is displayed as
    an uneditable [node view](https://prosemirror.net/docs/ref/#view.NodeView)).
    */
    get isAtom() {
      return this.type.isAtom;
    }
    /**
    Return a string representation of this node for debugging
    purposes.
    */
    toString() {
      if (this.type.spec.toDebugString)
        return this.type.spec.toDebugString(this);
      let e = this.type.name;
      return this.content.size && (e += "(" + this.content.toStringInner() + ")"), zd(this.marks, e);
    }
    /**
    Get the content match in this node at the given index.
    */
    contentMatchAt(e) {
      let n = this.type.contentMatch.matchFragment(this.content, 0, e);
      if (!n)
        throw new Error("Called contentMatchAt on a node with invalid content");
      return n;
    }
    /**
    Test whether replacing the range between `from` and `to` (by
    child index) with the given replacement fragment (which defaults
    to the empty fragment) would leave the node's content valid. You
    can optionally pass `start` and `end` indices into the
    replacement fragment.
    */
    canReplace(e, n, r = A.empty, i = 0, o = r.childCount) {
      let s = this.contentMatchAt(e).matchFragment(r, i, o), l = s && s.matchFragment(this.content, n);
      if (!l || !l.validEnd)
        return !1;
      for (let a = i; a < o; a++)
        if (!this.type.allowsMarks(r.child(a).marks))
          return !1;
      return !0;
    }
    /**
    Test whether replacing the range `from` to `to` (by index) with
    a node of the given type would leave the node's content valid.
    */
    canReplaceWith(e, n, r, i) {
      if (i && !this.type.allowsMarks(i))
        return !1;
      let o = this.contentMatchAt(e).matchType(r), s = o && o.matchFragment(this.content, n);
      return s ? s.validEnd : !1;
    }
    /**
    Test whether the given node's content could be appended to this
    node. If that node is empty, this will only return true if there
    is at least one node type that can appear in both nodes (to avoid
    merging completely incompatible nodes).
    */
    canAppend(e) {
      return e.content.size ? this.canReplace(this.childCount, this.childCount, e.content) : this.type.compatibleContent(e.type);
    }
    /**
    Check whether this node and its descendants conform to the
    schema, and raise an exception when they do not.
    */
    check() {
      this.type.checkContent(this.content), kd(this.type.attrs, this.attrs, "node", this.type.name);
      let e = Z.none;
      for (let n = 0; n < this.marks.length; n++) {
        let r = this.marks[n];
        kd(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
      }
      if (!Z.sameSet(e, this.marks))
        throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((n) => n.type.name)}`);
      this.content.forEach((n) => n.check());
    }
    /**
    Return a JSON-serializeable representation of this node.
    */
    toJSON() {
      let e = { type: this.type.name };
      for (let n in this.attrs) {
        e.attrs = this.attrs;
        break;
      }
      return this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map((n) => n.toJSON())), e;
    }
    /**
    Deserialize a node from its JSON representation.
    */
    static fromJSON(e, n) {
      if (!n)
        throw new RangeError("Invalid input for Node.fromJSON");
      let r;
      if (n.marks) {
        if (!Array.isArray(n.marks))
          throw new RangeError("Invalid mark data for Node.fromJSON");
        r = n.marks.map(e.markFromJSON);
      }
      if (n.type == "text") {
        if (typeof n.text != "string")
          throw new RangeError("Invalid text node in JSON");
        return e.text(n.text, r);
      }
      let i = A.fromJSON(e, n.content);
      return e.nodeType(n.type).create(n.attrs, i, r);
    }
  };
  We.prototype.text = void 0;
  var yd = (() => {
    let { stack: t } = new Error("/");
    if (!t || !/\n\s*at\s/.test(t))
      return (n) => n;
    let e = /* @__PURE__ */ Object.create(null);
    return (n) => (e[n], n);
  })(), fu = class t extends We {
    /**
    @internal
    */
    constructor(e, n, r, i) {
      if (super(e, n, null, i), !r)
        throw new RangeError("Empty text nodes are not allowed");
      this.text = r;
    }
    toString() {
      return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : zd(this.marks, JSON.stringify(this.text));
    }
    get textContent() {
      return this.text;
    }
    textBetween(e, n) {
      return yd(this.text.slice(e, n));
    }
    get nodeSize() {
      return this.text.length;
    }
    mark(e) {
      return e == this.marks ? this : new t(this.type, this.attrs, this.text, e);
    }
    withText(e) {
      return e == this.text ? this : new t(this.type, this.attrs, e, this.marks);
    }
    cut(e = 0, n = this.text.length) {
      return e == 0 && n == this.text.length ? this : this.withText(yd(this.text.slice(e, n)));
    }
    eq(e) {
      return this.sameMarkup(e) && this.text == e.text;
    }
    toJSON() {
      let e = super.toJSON();
      return e.text = this.text, e;
    }
  };
  function zd(t, e) {
    for (let n = t.length - 1; n >= 0; n--)
      e = t[n].type.name + "(" + e + ")";
    return e;
  }
  function kd(t, e, n, r) {
    for (let i in e)
      if (!(i in t))
        throw new RangeError(`Unsupported attribute ${i} for ${n} of type ${r}`);
    for (let i in t)
      t[i].validate && t[i].validate(e[i]);
  }
  var Un = class t {
    /**
    @internal
    */
    constructor(e) {
      this.validEnd = e, this.next = [], this.wrapCache = [];
    }
    /**
    @internal
    */
    static parse(e, n) {
      let r = new hu(e, n);
      if (r.next == null)
        return t.empty;
      let i = Bd(r);
      r.next && r.err("Unexpected trailing text");
      let o = z0(L0(i));
      return B0(o, r), o;
    }
    /**
    Match a node type, returning a match after that node if
    successful.
    */
    matchType(e) {
      for (let n = 0; n < this.next.length; n++)
        if (this.next[n].type == e)
          return this.next[n].next;
      return null;
    }
    /**
    Try to match a fragment. Returns the resulting match when
    successful.
    */
    matchFragment(e, n = 0, r = e.childCount) {
      let i = this;
      for (let o = n; i && o < r; o++)
        i = i.matchType(e.child(o).type);
      return i;
    }
    /**
    @internal
    */
    get inlineContent() {
      return this.next.length != 0 && this.next[0].type.isInline;
    }
    /**
    Get the first matching node type at this match position that can
    be generated.
    */
    get defaultType() {
      for (let e = 0; e < this.next.length; e++) {
        let { type: n } = this.next[e];
        if (!(n.isText || n.hasRequiredAttrs()))
          return n;
      }
      return null;
    }
    /**
    @internal
    */
    compatible(e) {
      for (let n = 0; n < this.next.length; n++)
        for (let r = 0; r < e.next.length; r++)
          if (this.next[n].type == e.next[r].type)
            return !0;
      return !1;
    }
    /**
    Try to match the given fragment, and if that fails, see if it can
    be made to match by inserting nodes in front of it. When
    successful, return a fragment of inserted nodes (which may be
    empty if nothing had to be inserted). When `toEnd` is true, only
    return a fragment if the resulting match goes to the end of the
    content expression.
    */
    fillBefore(e, n = !1, r = 0) {
      let i = [this];
      function o(s, l) {
        let a = s.matchFragment(e, r);
        if (a && (!n || a.validEnd))
          return A.from(l.map((u) => u.createAndFill()));
        for (let u = 0; u < s.next.length; u++) {
          let { type: c, next: f } = s.next[u];
          if (!(c.isText || c.hasRequiredAttrs()) && i.indexOf(f) == -1) {
            i.push(f);
            let h = o(f, l.concat(c));
            if (h)
              return h;
          }
        }
        return null;
      }
      return o(this, []);
    }
    /**
    Find a set of wrapping node types that would allow a node of the
    given type to appear at this position. The result may be empty
    (when it fits directly) and will be null when no such wrapping
    exists.
    */
    findWrapping(e) {
      for (let r = 0; r < this.wrapCache.length; r += 2)
        if (this.wrapCache[r] == e)
          return this.wrapCache[r + 1];
      let n = this.computeWrapping(e);
      return this.wrapCache.push(e, n), n;
    }
    /**
    @internal
    */
    computeWrapping(e) {
      let n = /* @__PURE__ */ Object.create(null), r = [{ match: this, type: null, via: null }];
      for (; r.length; ) {
        let i = r.shift(), o = i.match;
        if (o.matchType(e)) {
          let s = [];
          for (let l = i; l.type; l = l.via)
            s.push(l.type);
          return s.reverse();
        }
        for (let s = 0; s < o.next.length; s++) {
          let { type: l, next: a } = o.next[s];
          !l.isLeaf && !l.hasRequiredAttrs() && !(l.name in n) && (!i.type || a.validEnd) && (r.push({ match: l.contentMatch, type: l, via: i }), n[l.name] = !0);
        }
      }
      return null;
    }
    /**
    The number of outgoing edges this node has in the finite
    automaton that describes the content expression.
    */
    get edgeCount() {
      return this.next.length;
    }
    /**
    Get the _n_\u200bth outgoing edge from this node in the finite
    automaton that describes the content expression.
    */
    edge(e) {
      if (e >= this.next.length)
        throw new RangeError(`There's no ${e}th edge in this content match`);
      return this.next[e];
    }
    /**
    @internal
    */
    toString() {
      let e = [];
      function n(r) {
        e.push(r);
        for (let i = 0; i < r.next.length; i++)
          e.indexOf(r.next[i].next) == -1 && n(r.next[i].next);
      }
      return n(this), e.map((r, i) => {
        let o = i + (r.validEnd ? "*" : " ") + " ";
        for (let s = 0; s < r.next.length; s++)
          o += (s ? ", " : "") + r.next[s].type.name + "->" + e.indexOf(r.next[s].next);
        return o;
      }).join(`
`);
    }
  };
  Un.empty = new Un(!0);
  var hu = class {
    constructor(e, n) {
      this.string = e, this.nodeTypes = n, this.inline = null, this.pos = 0, this.tokens = e.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
    }
    get next() {
      return this.tokens[this.pos];
    }
    eat(e) {
      return this.next == e && (this.pos++ || !0);
    }
    err(e) {
      throw new SyntaxError(e + " (in content expression '" + this.string + "')");
    }
  };
  function Bd(t) {
    let e = [];
    do
      e.push(E0(t));
    while (t.eat("|"));
    return e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
  function E0(t) {
    let e = [];
    do
      e.push(O0(t));
    while (t.next && t.next != ")" && t.next != "|");
    return e.length == 1 ? e[0] : { type: "seq", exprs: e };
  }
  function O0(t) {
    let e = P0(t);
    for (; ; )
      if (t.eat("+"))
        e = { type: "plus", expr: e };
      else if (t.eat("*"))
        e = { type: "star", expr: e };
      else if (t.eat("?"))
        e = { type: "opt", expr: e };
      else if (t.eat("{"))
        e = R0(t, e);
      else
        break;
    return e;
  }
  function xd(t) {
    /\D/.test(t.next) && t.err("Expected number, got '" + t.next + "'");
    let e = Number(t.next);
    return t.pos++, e;
  }
  function R0(t, e) {
    let n = xd(t), r = n;
    return t.eat(",") && (t.next != "}" ? r = xd(t) : r = -1), t.eat("}") || t.err("Unclosed braced range"), { type: "range", min: n, max: r, expr: e };
  }
  function D0(t, e) {
    let n = t.nodeTypes, r = n[e];
    if (r)
      return [r];
    let i = [];
    for (let o in n) {
      let s = n[o];
      s.isInGroup(e) && i.push(s);
    }
    return i.length == 0 && t.err("No node type or group '" + e + "' found"), i;
  }
  function P0(t) {
    if (t.eat("(")) {
      let e = Bd(t);
      return t.eat(")") || t.err("Missing closing paren"), e;
    } else if (/\W/.test(t.next))
      t.err("Unexpected token '" + t.next + "'");
    else {
      let e = D0(t, t.next).map((n) => (t.inline == null ? t.inline = n.isInline : t.inline != n.isInline && t.err("Mixing inline and block content"), { type: "name", value: n }));
      return t.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
    }
  }
  function L0(t) {
    let e = [[]];
    return i(o(t, 0), n()), e;
    function n() {
      return e.push([]) - 1;
    }
    function r(s, l, a) {
      let u = { term: a, to: l };
      return e[s].push(u), u;
    }
    function i(s, l) {
      s.forEach((a) => a.to = l);
    }
    function o(s, l) {
      if (s.type == "choice")
        return s.exprs.reduce((a, u) => a.concat(o(u, l)), []);
      if (s.type == "seq")
        for (let a = 0; ; a++) {
          let u = o(s.exprs[a], l);
          if (a == s.exprs.length - 1)
            return u;
          i(u, l = n());
        }
      else if (s.type == "star") {
        let a = n();
        return r(l, a), i(o(s.expr, a), a), [r(a)];
      } else if (s.type == "plus") {
        let a = n();
        return i(o(s.expr, l), a), i(o(s.expr, a), a), [r(a)];
      } else {
        if (s.type == "opt")
          return [r(l)].concat(o(s.expr, l));
        if (s.type == "range") {
          let a = l;
          for (let u = 0; u < s.min; u++) {
            let c = n();
            i(o(s.expr, a), c), a = c;
          }
          if (s.max == -1)
            i(o(s.expr, a), a);
          else
            for (let u = s.min; u < s.max; u++) {
              let c = n();
              r(a, c), i(o(s.expr, a), c), a = c;
            }
          return [r(a)];
        } else {
          if (s.type == "name")
            return [r(l, void 0, s.value)];
          throw new Error("Unknown expr type");
        }
      }
    }
  }
  function Fd(t, e) {
    return e - t;
  }
  function bd(t, e) {
    let n = [];
    return r(e), n.sort(Fd);
    function r(i) {
      let o = t[i];
      if (o.length == 1 && !o[0].term)
        return r(o[0].to);
      n.push(i);
      for (let s = 0; s < o.length; s++) {
        let { term: l, to: a } = o[s];
        !l && n.indexOf(a) == -1 && r(a);
      }
    }
  }
  function z0(t) {
    let e = /* @__PURE__ */ Object.create(null);
    return n(bd(t, 0));
    function n(r) {
      let i = [];
      r.forEach((s) => {
        t[s].forEach(({ term: l, to: a }) => {
          if (!l)
            return;
          let u;
          for (let c = 0; c < i.length; c++)
            i[c][0] == l && (u = i[c][1]);
          bd(t, a).forEach((c) => {
            u || i.push([l, u = []]), u.indexOf(c) == -1 && u.push(c);
          });
        });
      });
      let o = e[r.join(",")] = new Un(r.indexOf(t.length - 1) > -1);
      for (let s = 0; s < i.length; s++) {
        let l = i[s][1].sort(Fd);
        o.next.push({ type: i[s][0], next: e[l.join(",")] || n(l) });
      }
      return o;
    }
  }
  function B0(t, e) {
    for (let n = 0, r = [t]; n < r.length; n++) {
      let i = r[n], o = !i.validEnd, s = [];
      for (let l = 0; l < i.next.length; l++) {
        let { type: a, next: u } = i.next[l];
        s.push(a.name), o && !(a.isText || a.hasRequiredAttrs()) && (o = !1), r.indexOf(u) == -1 && r.push(u);
      }
      o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
    }
  }
  function _d(t) {
    let e = /* @__PURE__ */ Object.create(null);
    for (let n in t) {
      let r = t[n];
      if (!r.hasDefault)
        return null;
      e[n] = r.default;
    }
    return e;
  }
  function $d(t, e) {
    let n = /* @__PURE__ */ Object.create(null);
    for (let r in t) {
      let i = t[r], o = e && e[r];
      if (o === void 0)
        if (i.hasDefault)
          o = i.default;
        else
          throw new RangeError("No value supplied for attribute " + r);
      else i.validate && i.validate(o);
      n[r] = o;
    }
    return n;
  }
  function Vd(t, e) {
    let n = /* @__PURE__ */ Object.create(null);
    if (e)
      for (let r in e)
        n[r] = new pu(t, r, e[r]);
    return n;
  }
  var Ot = class t {
    /**
    @internal
    */
    constructor(e, n, r) {
      this.name = e, this.schema = n, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Vd(e, r.attrs), this.defaultAttrs = _d(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
    }
    /**
    True if this is an inline type.
    */
    get isInline() {
      return !this.isBlock;
    }
    /**
    True if this is a textblock type, a block that contains inline
    content.
    */
    get isTextblock() {
      return this.isBlock && this.inlineContent;
    }
    /**
    True for node types that allow no content.
    */
    get isLeaf() {
      return this.contentMatch == Un.empty;
    }
    /**
    True when this node is an atom, i.e. when it does not have
    directly editable content.
    */
    get isAtom() {
      return this.isLeaf || !!this.spec.atom;
    }
    /**
    Return true when this node type is part of the given
    [group](https://prosemirror.net/docs/ref/#model.NodeSpec.group).
    */
    isInGroup(e) {
      return this.groups.indexOf(e) > -1;
    }
    /**
    The node type's [whitespace](https://prosemirror.net/docs/ref/#model.NodeSpec.whitespace) option.
    */
    get whitespace() {
      return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
    }
    /**
    Tells you whether this node type has any required attributes.
    */
    hasRequiredAttrs() {
      for (let e in this.attrs)
        if (this.attrs[e].isRequired)
          return !0;
      return !1;
    }
    /**
    Indicates whether this node allows some of the same content as
    the given node type.
    */
    compatibleContent(e) {
      return this == e || this.contentMatch.compatible(e.contentMatch);
    }
    /**
    @internal
    */
    computeAttrs(e) {
      return !e && this.defaultAttrs ? this.defaultAttrs : $d(this.attrs, e);
    }
    /**
    Create a `Node` of this type. The given attributes are
    checked and defaulted (you can pass `null` to use the type's
    defaults entirely, if no required attributes exist). `content`
    may be a `Fragment`, a node, an array of nodes, or
    `null`. Similarly `marks` may be `null` to default to the empty
    set of marks.
    */
    create(e = null, n, r) {
      if (this.isText)
        throw new Error("NodeType.create can't construct text nodes");
      return new We(this, this.computeAttrs(e), A.from(n), Z.setFrom(r));
    }
    /**
    Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
    against the node type's content restrictions, and throw an error
    if it doesn't match.
    */
    createChecked(e = null, n, r) {
      return n = A.from(n), this.checkContent(n), new We(this, this.computeAttrs(e), n, Z.setFrom(r));
    }
    /**
    Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but see if it is
    necessary to add nodes to the start or end of the given fragment
    to make it fit the node. If no fitting wrapping can be found,
    return null. Note that, due to the fact that required nodes can
    always be created, this will always succeed if you pass null or
    `Fragment.empty` as content.
    */
    createAndFill(e = null, n, r) {
      if (e = this.computeAttrs(e), n = A.from(n), n.size) {
        let s = this.contentMatch.fillBefore(n);
        if (!s)
          return null;
        n = s.append(n);
      }
      let i = this.contentMatch.matchFragment(n), o = i && i.fillBefore(A.empty, !0);
      return o ? new We(this, e, n.append(o), Z.setFrom(r)) : null;
    }
    /**
    Returns true if the given fragment is valid content for this node
    type.
    */
    validContent(e) {
      let n = this.contentMatch.matchFragment(e);
      if (!n || !n.validEnd)
        return !1;
      for (let r = 0; r < e.childCount; r++)
        if (!this.allowsMarks(e.child(r).marks))
          return !1;
      return !0;
    }
    /**
    Throws a RangeError if the given fragment is not valid content for this
    node type.
    @internal
    */
    checkContent(e) {
      if (!this.validContent(e))
        throw new RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0, 50)}`);
    }
    /**
    @internal no longer useful, but called by old prosemirror-view versions
    */
    checkAttrs(e) {
    }
    /**
    Check whether the given mark type is allowed in this node.
    */
    allowsMarkType(e) {
      return this.markSet == null || this.markSet.indexOf(e) > -1;
    }
    /**
    Test whether the given set of marks are allowed in this node.
    */
    allowsMarks(e) {
      if (this.markSet == null)
        return !0;
      for (let n = 0; n < e.length; n++)
        if (!this.allowsMarkType(e[n].type))
          return !1;
      return !0;
    }
    /**
    Removes the marks that are not allowed in this node from the given set.
    */
    allowedMarks(e) {
      if (this.markSet == null)
        return e;
      let n;
      for (let r = 0; r < e.length; r++)
        this.allowsMarkType(e[r].type) ? n && n.push(e[r]) : n || (n = e.slice(0, r));
      return n ? n.length ? n : Z.none : e;
    }
    /**
    @internal
    */
    static compile(e, n) {
      let r = /* @__PURE__ */ Object.create(null);
      e.forEach((o, s) => r[o] = new t(o, n, s));
      let i = n.spec.topNode || "doc";
      if (!r[i])
        throw new RangeError("Schema is missing its top node type ('" + i + "')");
      if (!r.text)
        throw new RangeError("Every schema needs a 'text' type");
      for (let o in r.text.attrs)
        throw new RangeError("The text node type should not have attributes");
      return r;
    }
  };
  function F0(t, e, n) {
    let r = n.split("|");
    return (i) => {
      let o = i === null ? "null" : typeof i;
      if (r.indexOf(o) < 0)
        throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${t}, got ${o}`);
    };
  }
  var pu = class {
    constructor(e, n, r) {
      this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? F0(e, n, r.validate) : r.validate;
    }
    get isRequired() {
      return !this.hasDefault;
    }
  }, bo = class t {
    /**
    @internal
    */
    constructor(e, n, r, i) {
      this.name = e, this.rank = n, this.schema = r, this.spec = i, this.attrs = Vd(e, i.attrs), this.excluded = null;
      let o = _d(this.attrs);
      this.instance = o ? new Z(this, o) : null;
    }
    /**
    Create a mark of this type. `attrs` may be `null` or an object
    containing only some of the mark's attributes. The others, if
    they have defaults, will be added.
    */
    create(e = null) {
      return !e && this.instance ? this.instance : new Z(this, $d(this.attrs, e));
    }
    /**
    @internal
    */
    static compile(e, n) {
      let r = /* @__PURE__ */ Object.create(null), i = 0;
      return e.forEach((o, s) => r[o] = new t(o, i++, n, s)), r;
    }
    /**
    When there is a mark of this type in the given set, a new set
    without it is returned. Otherwise, the input set is returned.
    */
    removeFromSet(e) {
      for (var n = 0; n < e.length; n++)
        e[n].type == this && (e = e.slice(0, n).concat(e.slice(n + 1)), n--);
      return e;
    }
    /**
    Tests whether there is a mark of this type in the given set.
    */
    isInSet(e) {
      for (let n = 0; n < e.length; n++)
        if (e[n].type == this)
          return e[n];
    }
    /**
    Queries whether a given mark type is
    [excluded](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) by this one.
    */
    excludes(e) {
      return this.excluded.indexOf(e) > -1;
    }
  }, cl = class {
    /**
    Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
    */
    constructor(e) {
      this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
      let n = this.spec = {};
      for (let i in e)
        n[i] = e[i];
      n.nodes = lu.from(e.nodes), n.marks = lu.from(e.marks || {}), this.nodes = Ot.compile(this.spec.nodes, this), this.marks = bo.compile(this.spec.marks, this);
      let r = /* @__PURE__ */ Object.create(null);
      for (let i in this.nodes) {
        if (i in this.marks)
          throw new RangeError(i + " can not be both a node and a mark");
        let o = this.nodes[i], s = o.spec.content || "", l = o.spec.marks;
        if (o.contentMatch = r[s] || (r[s] = Un.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
          if (this.linebreakReplacement)
            throw new RangeError("Multiple linebreak nodes defined");
          if (!o.isInline || !o.isLeaf)
            throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
          this.linebreakReplacement = o;
        }
        o.markSet = l == "_" ? null : l ? wd(this, l.split(" ")) : l == "" || !o.inlineContent ? [] : null;
      }
      for (let i in this.marks) {
        let o = this.marks[i], s = o.spec.excludes;
        o.excluded = s == null ? [o] : s == "" ? [] : wd(this, s.split(" "));
      }
      this.nodeFromJSON = (i) => We.fromJSON(this, i), this.markFromJSON = (i) => Z.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
    }
    /**
    Create a node in this schema. The `type` may be a string or a
    `NodeType` instance. Attributes will be extended with defaults,
    `content` may be a `Fragment`, `null`, a `Node`, or an array of
    nodes.
    */
    node(e, n = null, r, i) {
      if (typeof e == "string")
        e = this.nodeType(e);
      else if (e instanceof Ot) {
        if (e.schema != this)
          throw new RangeError("Node type from different schema used (" + e.name + ")");
      } else throw new RangeError("Invalid node type: " + e);
      return e.createChecked(n, r, i);
    }
    /**
    Create a text node in the schema. Empty text nodes are not
    allowed.
    */
    text(e, n) {
      let r = this.nodes.text;
      return new fu(r, r.defaultAttrs, e, Z.setFrom(n));
    }
    /**
    Create a mark with the given type and attributes.
    */
    mark(e, n) {
      return typeof e == "string" && (e = this.marks[e]), e.create(n);
    }
    /**
    @internal
    */
    nodeType(e) {
      let n = this.nodes[e];
      if (!n)
        throw new RangeError("Unknown node type: " + e);
      return n;
    }
  };
  function wd(t, e) {
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e[r], o = t.marks[i], s = o;
      if (o)
        n.push(o);
      else
        for (let l in t.marks) {
          let a = t.marks[l];
          (i == "_" || a.spec.group && a.spec.group.split(" ").indexOf(i) > -1) && n.push(s = a);
        }
      if (!s)
        throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
    }
    return n;
  }
  function _0(t) {
    return t.tag != null;
  }
  function $0(t) {
    return t.style != null;
  }
  var kt = class t {
    /**
    Create a parser that targets the given schema, using the given
    parsing rules.
    */
    constructor(e, n) {
      this.schema = e, this.rules = n, this.tags = [], this.styles = [];
      let r = this.matchedStyles = [];
      n.forEach((i) => {
        if (_0(i))
          this.tags.push(i);
        else if ($0(i)) {
          let o = /[^=]*/.exec(i.style)[0];
          r.indexOf(o) < 0 && r.push(o), this.styles.push(i);
        }
      }), this.normalizeLists = !this.tags.some((i) => {
        if (!/^(ul|ol)\b/.test(i.tag) || !i.node)
          return !1;
        let o = e.nodes[i.node];
        return o.contentMatch.matchType(o);
      });
    }
    /**
    Parse a document from the content of a DOM node.
    */
    parse(e, n = {}) {
      let r = new fl(this, n, !1);
      return r.addAll(e, Z.none, n.from, n.to), r.finish();
    }
    /**
    Parses the content of the given DOM node, like
    [`parse`](https://prosemirror.net/docs/ref/#model.DOMParser.parse), and takes the same set of
    options. But unlike that method, which produces a whole node,
    this one returns a slice that is open at the sides, meaning that
    the schema constraints aren't applied to the start of nodes to
    the left of the input and the end of nodes at the end.
    */
    parseSlice(e, n = {}) {
      let r = new fl(this, n, !0);
      return r.addAll(e, Z.none, n.from, n.to), E.maxOpen(r.finish());
    }
    /**
    @internal
    */
    matchTag(e, n, r) {
      for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
        let o = this.tags[i];
        if (H0(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || n.matchesContext(o.context))) {
          if (o.getAttrs) {
            let s = o.getAttrs(e);
            if (s === !1)
              continue;
            o.attrs = s || void 0;
          }
          return o;
        }
      }
    }
    /**
    @internal
    */
    matchStyle(e, n, r, i) {
      for (let o = i ? this.styles.indexOf(i) + 1 : 0; o < this.styles.length; o++) {
        let s = this.styles[o], l = s.style;
        if (!(l.indexOf(e) != 0 || s.context && !r.matchesContext(s.context) || // Test that the style string either precisely matches the prop,
        // or has an '=' sign after the prop, followed by the given
        // value.
        l.length > e.length && (l.charCodeAt(e.length) != 61 || l.slice(e.length + 1) != n))) {
          if (s.getAttrs) {
            let a = s.getAttrs(n);
            if (a === !1)
              continue;
            s.attrs = a || void 0;
          }
          return s;
        }
      }
    }
    /**
    @internal
    */
    static schemaRules(e) {
      let n = [];
      function r(i) {
        let o = i.priority == null ? 50 : i.priority, s = 0;
        for (; s < n.length; s++) {
          let l = n[s];
          if ((l.priority == null ? 50 : l.priority) < o)
            break;
        }
        n.splice(s, 0, i);
      }
      for (let i in e.marks) {
        let o = e.marks[i].spec.parseDOM;
        o && o.forEach((s) => {
          r(s = Sd(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
        });
      }
      for (let i in e.nodes) {
        let o = e.nodes[i].spec.parseDOM;
        o && o.forEach((s) => {
          r(s = Sd(s)), s.node || s.ignore || s.mark || (s.node = i);
        });
      }
      return n;
    }
    /**
    Construct a DOM parser using the parsing rules listed in a
    schema's [node specs](https://prosemirror.net/docs/ref/#model.NodeSpec.parseDOM), reordered by
    [priority](https://prosemirror.net/docs/ref/#model.GenericParseRule.priority).
    */
    static fromSchema(e) {
      return e.cached.domParser || (e.cached.domParser = new t(e, t.schemaRules(e)));
    }
  }, jd = {
    address: !0,
    article: !0,
    aside: !0,
    blockquote: !0,
    body: !0,
    canvas: !0,
    dd: !0,
    div: !0,
    dl: !0,
    fieldset: !0,
    figcaption: !0,
    figure: !0,
    footer: !0,
    form: !0,
    h1: !0,
    h2: !0,
    h3: !0,
    h4: !0,
    h5: !0,
    h6: !0,
    header: !0,
    hgroup: !0,
    hr: !0,
    li: !0,
    noscript: !0,
    ol: !0,
    output: !0,
    p: !0,
    pre: !0,
    section: !0,
    table: !0,
    tfoot: !0,
    ul: !0
  }, V0 = {
    head: !0,
    noscript: !0,
    object: !0,
    script: !0,
    style: !0,
    title: !0
  }, Hd = { ol: !0, ul: !0 }, wo = 1, du = 2, ko = 4;
  function Cd(t, e, n) {
    return e != null ? (e ? wo : 0) | (e === "full" ? du : 0) : t && t.whitespace == "pre" ? wo | du : n & ~ko;
  }
  var Jr = class {
    constructor(e, n, r, i, o, s) {
      this.type = e, this.attrs = n, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = Z.none, this.match = o || (s & ko ? null : e.contentMatch);
    }
    findWrapping(e) {
      if (!this.match) {
        if (!this.type)
          return [];
        let n = this.type.contentMatch.fillBefore(A.from(e));
        if (n)
          this.match = this.type.contentMatch.matchFragment(n);
        else {
          let r = this.type.contentMatch, i;
          return (i = r.findWrapping(e.type)) ? (this.match = r, i) : null;
        }
      }
      return this.match.findWrapping(e.type);
    }
    finish(e) {
      if (!(this.options & wo)) {
        let r = this.content[this.content.length - 1], i;
        if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
          let o = r;
          r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
        }
      }
      let n = A.from(this.content);
      return !e && this.match && (n = n.append(this.match.fillBefore(A.empty, !0))), this.type ? this.type.create(this.attrs, n, this.marks) : n;
    }
    inlineContext(e) {
      return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !jd.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
    }
  }, fl = class {
    constructor(e, n, r) {
      this.parser = e, this.options = n, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
      let i = n.topNode, o, s = Cd(null, n.preserveWhitespace, 0) | (r ? ko : 0);
      i ? o = new Jr(i.type, i.attrs, Z.none, !0, n.topMatch || i.type.contentMatch, s) : r ? o = new Jr(null, null, Z.none, !0, null, s) : o = new Jr(e.schema.topNodeType, null, Z.none, !0, null, s), this.nodes = [o], this.find = n.findPositions, this.needsBlock = !1;
    }
    get top() {
      return this.nodes[this.open];
    }
    // Add a DOM node to the content. Text is inserted as text node,
    // otherwise, the node is passed to `addElement` or, if it has a
    // `style` attribute, `addElementWithStyles`.
    addDOM(e, n) {
      e.nodeType == 3 ? this.addTextNode(e, n) : e.nodeType == 1 && this.addElement(e, n);
    }
    addTextNode(e, n) {
      let r = e.nodeValue, i = this.top, o = i.options & du ? "full" : this.localPreserveWS || (i.options & wo) > 0, { schema: s } = this.parser;
      if (o === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
        if (o)
          if (o === "full")
            r = r.replace(/\r\n?/g, `
`);
          else if (s.linebreakReplacement && /[\r\n]/.test(r) && this.top.findWrapping(s.linebreakReplacement.create())) {
            let l = r.split(/\r?\n|\r/);
            for (let a = 0; a < l.length; a++)
              a && this.insertNode(s.linebreakReplacement.create(), n, !0), l[a] && this.insertNode(s.text(l[a]), n, !/\S/.test(l[a]));
            r = "";
          } else
            r = r.replace(/\r?\n|\r/g, " ");
        else if (r = r.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1) {
          let l = i.content[i.content.length - 1], a = e.previousSibling;
          (!l || a && a.nodeName == "BR" || l.isText && /[ \t\r\n\u000c]$/.test(l.text)) && (r = r.slice(1));
        }
        r && this.insertNode(s.text(r), n, !/\S/.test(r)), this.findInText(e);
      } else
        this.findInside(e);
    }
    // Try to find a handler for the given tag and use that to parse. If
    // none is found, the element's content nodes are added directly.
    addElement(e, n, r) {
      let i = this.localPreserveWS, o = this.top;
      (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
      let s = e.nodeName.toLowerCase(), l;
      Hd.hasOwnProperty(s) && this.parser.normalizeLists && j0(e);
      let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
      e: if (a ? a.ignore : V0.hasOwnProperty(s))
        this.findInside(e), this.ignoreFallback(e, n);
      else if (!a || a.skip || a.closeParent) {
        a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
        let u, c = this.needsBlock;
        if (jd.hasOwnProperty(s))
          o.content.length && o.content[0].isInline && this.open && (this.open--, o = this.top), u = !0, o.type || (this.needsBlock = !0);
        else if (!e.firstChild) {
          this.leafFallback(e, n);
          break e;
        }
        let f = a && a.skip ? n : this.readStyles(e, n);
        f && this.addAll(e, f), u && this.sync(o), this.needsBlock = c;
      } else {
        let u = this.readStyles(e, n);
        u && this.addElementByRule(e, a, u, a.consuming === !1 ? l : void 0);
      }
      this.localPreserveWS = i;
    }
    // Called for leaf DOM nodes that would otherwise be ignored
    leafFallback(e, n) {
      e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode(`
`), n);
    }
    // Called for ignored nodes
    ignoreFallback(e, n) {
      e.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), n, !0);
    }
    // Run any style parser associated with the node's styles. Either
    // return an updated array of marks, or null to indicate some of the
    // styles had a rule with `ignore` set.
    readStyles(e, n) {
      let r = e.style;
      if (r && r.length)
        for (let i = 0; i < this.parser.matchedStyles.length; i++) {
          let o = this.parser.matchedStyles[i], s = r.getPropertyValue(o);
          if (s)
            for (let l = void 0; ; ) {
              let a = this.parser.matchStyle(o, s, this, l);
              if (!a)
                break;
              if (a.ignore)
                return null;
              if (a.clearMark ? n = n.filter((u) => !a.clearMark(u)) : n = n.concat(this.parser.schema.marks[a.mark].create(a.attrs)), a.consuming === !1)
                l = a;
              else
                break;
            }
        }
      return n;
    }
    // Look up a handler for the given node. If none are found, return
    // false. Otherwise, apply it, use its return value to drive the way
    // the node's content is wrapped, and return true.
    addElementByRule(e, n, r, i) {
      let o, s;
      if (n.node)
        if (s = this.parser.schema.nodes[n.node], s.isLeaf)
          this.insertNode(s.create(n.attrs), r, e.nodeName == "BR") || this.leafFallback(e, r);
        else {
          let a = this.enter(s, n.attrs || null, r, n.preserveWhitespace);
          a && (o = !0, r = a);
        }
      else {
        let a = this.parser.schema.marks[n.mark];
        r = r.concat(a.create(n.attrs));
      }
      let l = this.top;
      if (s && s.isLeaf)
        this.findInside(e);
      else if (i)
        this.addElement(e, r, i);
      else if (n.getContent)
        this.findInside(e), n.getContent(e, this.parser.schema).forEach((a) => this.insertNode(a, r, !1));
      else {
        let a = e;
        typeof n.contentElement == "string" ? a = e.querySelector(n.contentElement) : typeof n.contentElement == "function" ? a = n.contentElement(e) : n.contentElement && (a = n.contentElement), this.findAround(e, a, !0), this.addAll(a, r), this.findAround(e, a, !1);
      }
      o && this.sync(l) && this.open--;
    }
    // Add all child nodes between `startIndex` and `endIndex` (or the
    // whole node, if not given). If `sync` is passed, use it to
    // synchronize after every block element.
    addAll(e, n, r, i) {
      let o = r || 0;
      for (let s = r ? e.childNodes[r] : e.firstChild, l = i == null ? null : e.childNodes[i]; s != l; s = s.nextSibling, ++o)
        this.findAtPoint(e, o), this.addDOM(s, n);
      this.findAtPoint(e, o);
    }
    // Try to find a way to fit the given node type into the current
    // context. May add intermediate wrappers and/or leave non-solid
    // nodes that we're in.
    findPlace(e, n, r) {
      let i, o;
      for (let s = this.open, l = 0; s >= 0; s--) {
        let a = this.nodes[s], u = a.findWrapping(e);
        if (u && (!i || i.length > u.length + l) && (i = u, o = a, !u.length))
          break;
        if (a.solid) {
          if (r)
            break;
          l += 2;
        }
      }
      if (!i)
        return null;
      this.sync(o);
      for (let s = 0; s < i.length; s++)
        n = this.enterInner(i[s], null, n, !1);
      return n;
    }
    // Try to insert the given node, adjusting the context when needed.
    insertNode(e, n, r) {
      if (e.isInline && this.needsBlock && !this.top.type) {
        let o = this.textblockFromContext();
        o && (n = this.enterInner(o, null, n));
      }
      let i = this.findPlace(e, n, r);
      if (i) {
        this.closeExtra();
        let o = this.top;
        o.match && (o.match = o.match.matchType(e.type));
        let s = Z.none;
        for (let l of i.concat(e.marks))
          (o.type ? o.type.allowsMarkType(l.type) : Md(l.type, e.type)) && (s = l.addToSet(s));
        return o.content.push(e.mark(s)), !0;
      }
      return !1;
    }
    // Try to start a node of the given type, adjusting the context when
    // necessary.
    enter(e, n, r, i) {
      let o = this.findPlace(e.create(n), r, !1);
      return o && (o = this.enterInner(e, n, r, !0, i)), o;
    }
    // Open a node of the given type
    enterInner(e, n, r, i = !1, o) {
      this.closeExtra();
      let s = this.top;
      s.match = s.match && s.match.matchType(e);
      let l = Cd(e, o, s.options);
      s.options & ko && s.content.length == 0 && (l |= ko);
      let a = Z.none;
      return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : Md(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new Jr(e, n, a, i, null, l)), this.open++, r;
    }
    // Make sure all nodes above this.open are finished and added to
    // their parents
    closeExtra(e = !1) {
      let n = this.nodes.length - 1;
      if (n > this.open) {
        for (; n > this.open; n--)
          this.nodes[n - 1].content.push(this.nodes[n].finish(e));
        this.nodes.length = this.open + 1;
      }
    }
    finish() {
      return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
    }
    sync(e) {
      for (let n = this.open; n >= 0; n--) {
        if (this.nodes[n] == e)
          return this.open = n, !0;
        this.localPreserveWS && (this.nodes[n].options |= wo);
      }
      return !1;
    }
    get currentPos() {
      this.closeExtra();
      let e = 0;
      for (let n = this.open; n >= 0; n--) {
        let r = this.nodes[n].content;
        for (let i = r.length - 1; i >= 0; i--)
          e += r[i].nodeSize;
        n && e++;
      }
      return e;
    }
    findAtPoint(e, n) {
      if (this.find)
        for (let r = 0; r < this.find.length; r++)
          this.find[r].node == e && this.find[r].offset == n && (this.find[r].pos = this.currentPos);
    }
    findInside(e) {
      if (this.find)
        for (let n = 0; n < this.find.length; n++)
          this.find[n].pos == null && e.nodeType == 1 && e.contains(this.find[n].node) && (this.find[n].pos = this.currentPos);
    }
    findAround(e, n, r) {
      if (e != n && this.find)
        for (let i = 0; i < this.find.length; i++)
          this.find[i].pos == null && e.nodeType == 1 && e.contains(this.find[i].node) && n.compareDocumentPosition(this.find[i].node) & (r ? 2 : 4) && (this.find[i].pos = this.currentPos);
    }
    findInText(e) {
      if (this.find)
        for (let n = 0; n < this.find.length; n++)
          this.find[n].node == e && (this.find[n].pos = this.currentPos - (e.nodeValue.length - this.find[n].offset));
    }
    // Determines whether the given context string matches this context.
    matchesContext(e) {
      if (e.indexOf("|") > -1)
        return e.split(/\s*\|\s*/).some(this.matchesContext, this);
      let n = e.split("/"), r = this.options.context, i = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), o = -(r ? r.depth + 1 : 0) + (i ? 0 : 1), s = (l, a) => {
        for (; l >= 0; l--) {
          let u = n[l];
          if (u == "") {
            if (l == n.length - 1 || l == 0)
              continue;
            for (; a >= o; a--)
              if (s(l - 1, a))
                return !0;
            return !1;
          } else {
            let c = a > 0 || a == 0 && i ? this.nodes[a].type : r && a >= o ? r.node(a - o).type : null;
            if (!c || c.name != u && !c.isInGroup(u))
              return !1;
            a--;
          }
        }
        return !0;
      };
      return s(n.length - 1, this.open);
    }
    textblockFromContext() {
      let e = this.options.context;
      if (e)
        for (let n = e.depth; n >= 0; n--) {
          let r = e.node(n).contentMatchAt(e.indexAfter(n)).defaultType;
          if (r && r.isTextblock && r.defaultAttrs)
            return r;
        }
      for (let n in this.parser.schema.nodes) {
        let r = this.parser.schema.nodes[n];
        if (r.isTextblock && r.defaultAttrs)
          return r;
      }
    }
  };
  function j0(t) {
    for (let e = t.firstChild, n = null; e; e = e.nextSibling) {
      let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
      r && Hd.hasOwnProperty(r) && n ? (n.appendChild(e), e = n) : r == "li" ? n = e : r && (n = null);
    }
  }
  function H0(t, e) {
    return (t.matches || t.msMatchesSelector || t.webkitMatchesSelector || t.mozMatchesSelector).call(t, e);
  }
  function Sd(t) {
    let e = {};
    for (let n in t)
      e[n] = t[n];
    return e;
  }
  function Md(t, e) {
    let n = e.schema.nodes;
    for (let r in n) {
      let i = n[r];
      if (!i.allowsMarkType(t))
        continue;
      let o = [], s = (l) => {
        o.push(l);
        for (let a = 0; a < l.edgeCount; a++) {
          let { type: u, next: c } = l.edge(a);
          if (u == e || o.indexOf(c) < 0 && s(c))
            return !0;
        }
      };
      if (s(i.contentMatch))
        return !0;
    }
  }
  var xt = class t {
    /**
    Create a serializer. `nodes` should map node names to functions
    that take a node and return a description of the corresponding
    DOM. `marks` does the same for mark names, but also gets an
    argument that tells it whether the mark's content is block or
    inline content (for typical use, it'll always be inline). A mark
    serializer may be `null` to indicate that marks of that type
    should not be serialized.
    */
    constructor(e, n) {
      this.nodes = e, this.marks = n;
    }
    /**
    Serialize the content of this fragment to a DOM fragment. When
    not in the browser, the `document` option, containing a DOM
    document, should be passed so that the serializer can create
    nodes.
    */
    serializeFragment(e, n = {}, r) {
      r || (r = ol(n).createDocumentFragment());
      let i = r, o = [];
      return e.forEach((s) => {
        if (o.length || s.marks.length) {
          let l = 0, a = 0;
          for (; l < o.length && a < s.marks.length; ) {
            let u = s.marks[a];
            if (!this.marks[u.type.name]) {
              a++;
              continue;
            }
            if (!u.eq(o[l][0]) || u.type.spec.spanning === !1)
              break;
            l++, a++;
          }
          for (; l < o.length; )
            i = o.pop()[1];
          for (; a < s.marks.length; ) {
            let u = s.marks[a++], c = this.serializeMark(u, s.isInline, n);
            c && (o.push([u, i]), i.appendChild(c.dom), i = c.contentDOM || c.dom);
          }
        }
        i.appendChild(this.serializeNodeInner(s, n));
      }), r;
    }
    /**
    @internal
    */
    serializeNodeInner(e, n) {
      if (e.isText)
        return ol(n).createTextNode(e.text);
      let { dom: r, contentDOM: i } = sl(ol(n), this.nodes[e.type.name](e), null, e.attrs);
      if (i) {
        if (e.isLeaf)
          throw new RangeError("Content hole not allowed in a leaf node spec");
        this.serializeFragment(e.content, n, i);
      }
      return r;
    }
    /**
    Serialize this node to a DOM node. This can be useful when you
    need to serialize a part of a document, as opposed to the whole
    document. To serialize a whole document, use
    [`serializeFragment`](https://prosemirror.net/docs/ref/#model.DOMSerializer.serializeFragment) on
    its [content](https://prosemirror.net/docs/ref/#model.Node.content).
    */
    serializeNode(e, n = {}) {
      let r = this.serializeNodeInner(e, n);
      for (let i = e.marks.length - 1; i >= 0; i--) {
        let o = this.serializeMark(e.marks[i], e.isInline, n);
        o && ((o.contentDOM || o.dom).appendChild(r), r = o.dom);
      }
      return r;
    }
    /**
    @internal
    */
    serializeMark(e, n, r = {}) {
      let i = this.marks[e.type.name];
      return i && sl(ol(r), i(e, n), null, e.attrs);
    }
    static renderSpec(e, n, r = null, i) {
      return typeof n == "string" ? { dom: e.createTextNode(n) } : sl(e, n, r, i);
    }
    /**
    Build a serializer using the [`toDOM`](https://prosemirror.net/docs/ref/#model.NodeSpec.toDOM)
    properties in a schema's node and mark specs.
    */
    static fromSchema(e) {
      return e.cached.domSerializer || (e.cached.domSerializer = new t(this.nodesFromSchema(e), this.marksFromSchema(e)));
    }
    /**
    Gather the serializers in a schema's node specs into an object.
    This can be useful as a base to build a custom serializer from.
    */
    static nodesFromSchema(e) {
      let n = Nd(e.nodes);
      return n.text || (n.text = (r) => r.text), n;
    }
    /**
    Gather the serializers in a schema's mark specs into an object.
    */
    static marksFromSchema(e) {
      return Nd(e.marks);
    }
  };
  function Nd(t) {
    let e = {};
    for (let n in t) {
      let r = t[n].spec.toDOM;
      r && (e[n] = r);
    }
    return e;
  }
  function ol(t) {
    return t.document || window.document;
  }
  var Id = /* @__PURE__ */ new WeakMap();
  function W0(t) {
    let e = Id.get(t);
    return e === void 0 && Id.set(t, e = q0(t)), e;
  }
  function q0(t) {
    let e = null;
    function n(r) {
      if (r && typeof r == "object")
        if (Array.isArray(r))
          if (typeof r[0] == "string")
            e || (e = []), e.push(r);
          else
            for (let i = 0; i < r.length; i++)
              n(r[i]);
        else
          for (let i in r)
            n(r[i]);
    }
    return n(t), e;
  }
  function sl(t, e, n, r) {
    if (e.nodeType == 1)
      return { dom: e };
    if (e.dom && e.dom.nodeType == 1)
      return e;
    let i = e[0], o;
    if (typeof i != "string")
      throw new RangeError("Invalid array passed to renderSpec");
    if (r && (o = W0(r)) && o.indexOf(e) > -1)
      throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
    let s = i.indexOf(" ");
    s > 0 && (n = i.slice(0, s), i = i.slice(s + 1));
    let l, a = n ? t.createElementNS(n, i) : t.createElement(i), u = e[1], c = 1;
    if (u && typeof u == "object" && u.nodeType == null && !Array.isArray(u)) {
      c = 2;
      for (let f in u)
        if (u[f] != null) {
          let h = f.indexOf(" ");
          h > 0 ? a.setAttributeNS(f.slice(0, h), f.slice(h + 1), u[f]) : f == "style" && a.style ? a.style.cssText = u[f] : a.setAttribute(f, u[f]);
        }
    }
    for (let f = c; f < e.length; f++) {
      let h = e[f];
      if (h === 0) {
        if (f < e.length - 1 || f > c)
          throw new RangeError("Content hole must be the only child of its parent node");
        return { dom: a, contentDOM: a };
      } else if (typeof h == "string")
        a.appendChild(t.createTextNode(h));
      else {
        let { dom: p, contentDOM: d } = sl(t, h, n, r);
        if (a.appendChild(p), d) {
          if (l)
            throw new RangeError("Multiple content holes");
          l = d;
        }
      }
    }
    return { dom: a, contentDOM: l };
  }

  // node_modules/prosemirror-transform/dist/index.js
  var Ud = 65535, Gd = Math.pow(2, 16);
  function K0(t, e) {
    return t + e * Gd;
  }
  function Wd(t) {
    return t & Ud;
  }
  function J0(t) {
    return (t - (t & Ud)) / Gd;
  }
  var Qd = 1, Yd = 2, hl = 4, Xd = 8, Mo = class {
    /**
    @internal
    */
    constructor(e, n, r) {
      this.pos = e, this.delInfo = n, this.recover = r;
    }
    /**
    Tells you whether the position was deleted, that is, whether the
    step removed the token on the side queried (via the `assoc`)
    argument from the document.
    */
    get deleted() {
      return (this.delInfo & Xd) > 0;
    }
    /**
    Tells you whether the token before the mapped position was deleted.
    */
    get deletedBefore() {
      return (this.delInfo & (Qd | hl)) > 0;
    }
    /**
    True when the token after the mapped position was deleted.
    */
    get deletedAfter() {
      return (this.delInfo & (Yd | hl)) > 0;
    }
    /**
    Tells whether any of the steps mapped through deletes across the
    position (including both the token before and after the
    position).
    */
    get deletedAcross() {
      return (this.delInfo & hl) > 0;
    }
  }, Ut = class t {
    /**
    Create a position map. The modifications to the document are
    represented as an array of numbers, in which each group of three
    represents a modified chunk as `[start, oldSize, newSize]`.
    */
    constructor(e, n = !1) {
      if (this.ranges = e, this.inverted = n, !e.length && t.empty)
        return t.empty;
    }
    /**
    @internal
    */
    recover(e) {
      let n = 0, r = Wd(e);
      if (!this.inverted)
        for (let i = 0; i < r; i++)
          n += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
      return this.ranges[r * 3] + n + J0(e);
    }
    mapResult(e, n = 1) {
      return this._map(e, n, !1);
    }
    map(e, n = 1) {
      return this._map(e, n, !0);
    }
    /**
    @internal
    */
    _map(e, n, r) {
      let i = 0, o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
      for (let l = 0; l < this.ranges.length; l += 3) {
        let a = this.ranges[l] - (this.inverted ? i : 0);
        if (a > e)
          break;
        let u = this.ranges[l + o], c = this.ranges[l + s], f = a + u;
        if (e <= f) {
          let h = u ? e == a ? -1 : e == f ? 1 : n : n, p = a + i + (h < 0 ? 0 : c);
          if (r)
            return p;
          let d = e == (n < 0 ? a : f) ? null : K0(l / 3, e - a), m = 0;
          return u && (m |= e == a ? Yd : e == f ? Qd : hl, (n < 0 ? e != a : e != f) && (m |= Xd)), new Mo(p, m, d);
        }
        i += c - u;
      }
      return r ? e + i : new Mo(e + i, 0, null);
    }
    /**
    @internal
    */
    touches(e, n) {
      let r = 0, i = Wd(n), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
      for (let l = 0; l < this.ranges.length; l += 3) {
        let a = this.ranges[l] - (this.inverted ? r : 0);
        if (a > e)
          break;
        let u = this.ranges[l + o], c = a + u;
        if (e <= c && l == i * 3)
          return !0;
        r += this.ranges[l + s] - u;
      }
      return !1;
    }
    /**
    Calls the given function on each of the changed ranges included in
    this map.
    */
    forEach(e) {
      let n = this.inverted ? 2 : 1, r = this.inverted ? 1 : 2;
      for (let i = 0, o = 0; i < this.ranges.length; i += 3) {
        let s = this.ranges[i], l = s - (this.inverted ? o : 0), a = s + (this.inverted ? 0 : o), u = this.ranges[i + n], c = this.ranges[i + r];
        e(l, l + u, a, a + c), o += c - u;
      }
    }
    /**
    Create an inverted version of this map. The result can be used to
    map positions in the post-step document to the pre-step document.
    */
    invert() {
      return new t(this.ranges, !this.inverted);
    }
    /**
    @internal
    */
    toString() {
      return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
    }
    /**
    Create a map that moves all positions by offset `n` (which may be
    negative). This can be useful when applying steps meant for a
    sub-document to a larger document, or vice-versa.
    */
    static offset(e) {
      return e == 0 ? t.empty : new t(e < 0 ? [0, -e, 0] : [0, 0, e]);
    }
  };
  Ut.empty = new Ut([]);
  var No = class t {
    /**
    Create a new mapping with the given position maps.
    */
    constructor(e, n, r = 0, i = e ? e.length : 0) {
      this.mirror = n, this.from = r, this.to = i, this._maps = e || [], this.ownData = !(e || n);
    }
    /**
    The step maps in this mapping.
    */
    get maps() {
      return this._maps;
    }
    /**
    Create a mapping that maps only through a part of this one.
    */
    slice(e = 0, n = this.maps.length) {
      return new t(this._maps, this.mirror, e, n);
    }
    /**
    Add a step map to the end of this mapping. If `mirrors` is
    given, it should be the index of the step map that is the mirror
    image of this one.
    */
    appendMap(e, n) {
      this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(e), n != null && this.setMirror(this._maps.length - 1, n);
    }
    /**
    Add all the step maps in a given mapping to this one (preserving
    mirroring information).
    */
    appendMapping(e) {
      for (let n = e.from, r = this._maps.length; n < e.to; n++) {
        let i = e.getMirror(n);
        i != null && (i = i < n && i >= e.from ? r + (i - e.from) : void 0), this.appendMap(e._maps[n], i);
      }
    }
    /**
    Finds the offset of the step map that mirrors the map at the
    given offset, in this mapping (as per the second argument to
    `appendMap`).
    */
    getMirror(e) {
      if (this.mirror) {
        for (let n = 0; n < this.mirror.length; n++)
          if (this.mirror[n] == e)
            return this.mirror[n + (n % 2 ? -1 : 1)];
      }
    }
    /**
    @internal
    */
    setMirror(e, n) {
      this.mirror || (this.mirror = []), this.mirror.push(e, n);
    }
    /**
    Append the inverse of the given mapping to this one.
    */
    appendMappingInverted(e) {
      for (let n = e.to - 1, r = this._maps.length + e._maps.length; n >= e.from; n--) {
        let i = e.getMirror(n);
        i != null && (i = i > n && i < e.to ? r - (i - e.from) - 1 : void 0), this.appendMap(e._maps[n].invert(), i);
      }
    }
    /**
    Create an inverted version of this mapping.
    */
    invert() {
      let e = new t();
      return e.appendMappingInverted(this), e;
    }
    /**
    Map a position through this mapping.
    */
    map(e, n = 1) {
      if (this.mirror)
        return this._map(e, n, !0);
      for (let r = this.from; r < this.to; r++)
        e = this._maps[r].map(e, n);
      return e;
    }
    /**
    Map a position through this mapping, returning a mapping
    result.
    */
    mapResult(e, n = 1) {
      return this._map(e, n, !1);
    }
    /**
    @internal
    */
    _map(e, n, r) {
      let i = 0;
      for (let o = this.from; o < this.to; o++) {
        let s = this._maps[o], l = s.mapResult(e, n);
        if (l.recover != null) {
          let a = this.getMirror(o);
          if (a != null && a > o && a < this.to) {
            o = a, e = this._maps[a].recover(l.recover);
            continue;
          }
        }
        i |= l.delInfo, e = l.pos;
      }
      return r ? e : new Mo(e, i, null);
    }
  }, mu = /* @__PURE__ */ Object.create(null), he = class {
    /**
    Get the step map that represents the changes made by this step,
    and which can be used to transform between positions in the old
    and the new document.
    */
    getMap() {
      return Ut.empty;
    }
    /**
    Try to merge this step with another one, to be applied directly
    after it. Returns the merged step when possible, null if the
    steps can't be merged.
    */
    merge(e) {
      return null;
    }
    /**
    Deserialize a step from its JSON representation. Will call
    through to the step class' own implementation of this method.
    */
    static fromJSON(e, n) {
      if (!n || !n.stepType)
        throw new RangeError("Invalid input for Step.fromJSON");
      let r = mu[n.stepType];
      if (!r)
        throw new RangeError(`No step type ${n.stepType} defined`);
      return r.fromJSON(e, n);
    }
    /**
    To be able to serialize steps to JSON, each step needs a string
    ID to attach to its JSON representation. Use this method to
    register an ID for your step classes. Try to pick something
    that's unlikely to clash with steps from other modules.
    */
    static jsonID(e, n) {
      if (e in mu)
        throw new RangeError("Duplicate use of step JSON ID " + e);
      return mu[e] = n, n.prototype.jsonID = e, n;
    }
  }, be = class t {
    /**
    @internal
    */
    constructor(e, n) {
      this.doc = e, this.failed = n;
    }
    /**
    Create a successful step result.
    */
    static ok(e) {
      return new t(e, null);
    }
    /**
    Create a failed step result.
    */
    static fail(e) {
      return new t(null, e);
    }
    /**
    Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
    arguments. Create a successful result if it succeeds, and a
    failed one if it throws a `ReplaceError`.
    */
    static fromReplace(e, n, r, i) {
      try {
        return t.ok(e.replace(n, r, i));
      } catch (o) {
        if (o instanceof wn)
          return t.fail(o.message);
        throw o;
      }
    }
  };
  function xu(t, e, n) {
    let r = [];
    for (let i = 0; i < t.childCount; i++) {
      let o = t.child(i);
      o.content.size && (o = o.copy(xu(o.content, e, o))), o.isInline && (o = e(o, n, i)), r.push(o);
    }
    return A.fromArray(r);
  }
  var Gt = class t extends he {
    /**
    Create a mark step.
    */
    constructor(e, n, r) {
      super(), this.from = e, this.to = n, this.mark = r;
    }
    apply(e) {
      let n = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new E(xu(n.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), n.openStart, n.openEnd);
      return be.fromReplace(e, this.from, this.to, o);
    }
    invert(e) {
      let n = [];
      return e.nodesBetween(this.from, this.to, (r, i) => {
        if (r.isInline && r.isAtom) {
          let o = this.mark.addToSet(r.marks);
          if (!Z.sameSet(o, r.marks)) {
            let s = Math.max(this.from, i), l = Math.min(this.to, i + r.nodeSize);
            pl(Cn, s, l, this.mark, n);
            for (let a of r.marks)
              a.isInSet(o) || pl(t, s, l, a, n);
          }
        }
      }), n.length == 1 ? n[0] : new Io(n);
    }
    map(e) {
      let n = e.map(this.from, 1), r = e.map(this.to, -1);
      return n >= r ? null : new t(n, r, this.mark);
    }
    merge(e) {
      return e instanceof t && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new t(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
    }
    toJSON() {
      return {
        stepType: "addMark",
        mark: this.mark.toJSON(),
        from: this.from,
        to: this.to
      };
    }
    /**
    @internal
    */
    static fromJSON(e, n) {
      if (typeof n.from != "number" || typeof n.to != "number")
        throw new RangeError("Invalid input for AddMarkStep.fromJSON");
      return new t(n.from, n.to, e.markFromJSON(n.mark));
    }
  };
  he.jsonID("addMark", Gt);
  var Cn = class t extends he {
    /**
    Create a mark-removing step.
    */
    constructor(e, n, r) {
      super(), this.from = e, this.to = n, this.mark = r;
    }
    apply(e) {
      let n = e.slice(this.from, this.to), r = new E(xu(n.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), n.openStart, n.openEnd);
      return be.fromReplace(e, this.from, this.to, r);
    }
    invert(e) {
      let n = [];
      return e.nodesBetween(this.from, this.to, (r, i) => {
        r.isInline && r.isAtom && this.mark.isInSet(r.marks) && pl(Gt, Math.max(this.from, i), Math.min(this.to, i + r.nodeSize), this.mark, n);
      }), n.length == 1 ? n[0] : new Io(n);
    }
    map(e) {
      let n = e.map(this.from, 1), r = e.map(this.to, -1);
      return n >= r ? null : new t(n, r, this.mark);
    }
    merge(e) {
      return e instanceof t && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new t(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
    }
    toJSON() {
      return {
        stepType: "removeMark",
        mark: this.mark.toJSON(),
        from: this.from,
        to: this.to
      };
    }
    /**
    @internal
    */
    static fromJSON(e, n) {
      if (typeof n.from != "number" || typeof n.to != "number")
        throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
      return new t(n.from, n.to, e.markFromJSON(n.mark));
    }
  };
  he.jsonID("removeMark", Cn);
  function pl(t, e, n, r, i) {
    let o = i.length ? i[i.length - 1] : null;
    o && o instanceof t && o.to == e && o.mark.eq(r) ? i[i.length - 1] = new t(o.from, n, r) : i.push(new t(e, n, r));
  }
  var Io = class t extends he {
    constructor(e) {
      super(), this.steps = e;
    }
    apply(e) {
      for (let n of this.steps) {
        let r = n.apply(e);
        if (!r.doc)
          return r;
        e = r.doc;
      }
      return new be(e, null);
    }
    invert(e) {
      return new t(this.steps.map((n) => n.invert(e)));
    }
    map(e) {
      let n = [];
      for (let r of this.steps) {
        let i = r.map(e);
        i && n.push(i);
      }
      return n.length ? new t(n) : null;
    }
    toJSON() {
      return { stepType: "markSet", steps: this.steps.map((e) => e.toJSON()) };
    }
    static fromJSON(e, n) {
      if (!Array.isArray(n.steps) || !n.steps.every((r) => r.stepType == "addMark" || r.stepType == "removeMark"))
        throw new RangeError("Invalid JSON for MarkSetStep");
      return new t(n.steps.map((r) => he.fromJSON(e, r)));
    }
  };
  he.jsonID("markSet", Io);
  var To = class t extends he {
    /**
    Create a node mark step.
    */
    constructor(e, n) {
      super(), this.pos = e, this.mark = n;
    }
    apply(e) {
      let n = e.nodeAt(this.pos);
      if (!n)
        return be.fail("No node at mark step's position");
      let r = n.type.create(n.attrs, null, this.mark.addToSet(n.marks));
      return be.fromReplace(e, this.pos, this.pos + 1, new E(A.from(r), 0, n.isLeaf ? 0 : 1));
    }
    invert(e) {
      let n = e.nodeAt(this.pos);
      if (n) {
        let r = this.mark.addToSet(n.marks);
        if (r.length == n.marks.length) {
          for (let i = 0; i < n.marks.length; i++)
            if (!n.marks[i].isInSet(r))
              return new t(this.pos, n.marks[i]);
          return new t(this.pos, this.mark);
        }
      }
      return new Ur(this.pos, this.mark);
    }
    map(e) {
      let n = e.mapResult(this.pos, 1);
      return n.deletedAfter ? null : new t(n.pos, this.mark);
    }
    toJSON() {
      return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
    }
    /**
    @internal
    */
    static fromJSON(e, n) {
      if (typeof n.pos != "number")
        throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
      return new t(n.pos, e.markFromJSON(n.mark));
    }
  };
  he.jsonID("addNodeMark", To);
  var Ur = class t extends he {
    /**
    Create a mark-removing step.
    */
    constructor(e, n) {
      super(), this.pos = e, this.mark = n;
    }
    apply(e) {
      let n = e.nodeAt(this.pos);
      if (!n)
        return be.fail("No node at mark step's position");
      let r = n.type.create(n.attrs, null, this.mark.removeFromSet(n.marks));
      return be.fromReplace(e, this.pos, this.pos + 1, new E(A.from(r), 0, n.isLeaf ? 0 : 1));
    }
    invert(e) {
      let n = e.nodeAt(this.pos);
      return !n || !this.mark.isInSet(n.marks) ? this : new To(this.pos, this.mark);
    }
    map(e) {
      let n = e.mapResult(this.pos, 1);
      return n.deletedAfter ? null : new t(n.pos, this.mark);
    }
    toJSON() {
      return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
    }
    /**
    @internal
    */
    static fromJSON(e, n) {
      if (typeof n.pos != "number")
        throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
      return new t(n.pos, e.markFromJSON(n.mark));
    }
  };
  he.jsonID("removeNodeMark", Ur);
  var Se = class t extends he {
    /**
    The given `slice` should fit the 'gap' between `from` and
    `to`\u2014the depths must line up, and the surrounding nodes must be
    able to be joined with the open sides of the slice. When
    `structure` is true, the step will fail if the content between
    from and to is not just a sequence of closing and then opening
    tokens (this is to guard against rebased replace steps
    overwriting something they weren't supposed to).
    */
    constructor(e, n, r, i = !1) {
      super(), this.from = e, this.to = n, this.slice = r, this.structure = i;
    }
    apply(e) {
      return this.structure && yu(e, this.from, this.to) ? be.fail("Structure replace would overwrite content") : be.fromReplace(e, this.from, this.to, this.slice);
    }
    getMap() {
      return new Ut([this.from, this.to - this.from, this.slice.size]);
    }
    invert(e) {
      return new t(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
    }
    map(e) {
      let n = e.mapResult(this.to, -1), r = this.from == this.to && t.MAP_BIAS < 0 ? n : e.mapResult(this.from, 1);
      return r.deletedAcross && n.deletedAcross ? null : new t(r.pos, Math.max(r.pos, n.pos), this.slice, this.structure);
    }
    merge(e) {
      if (!(e instanceof t) || e.structure || this.structure)
        return null;
      if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
        let n = this.slice.size + e.slice.size == 0 ? E.empty : new E(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
        return new t(this.from, this.to + (e.to - e.from), n, this.structure);
      } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
        let n = this.slice.size + e.slice.size == 0 ? E.empty : new E(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
        return new t(e.from, this.to, n, this.structure);
      } else
        return null;
    }
    toJSON() {
      let e = { stepType: "replace", from: this.from, to: this.to };
      return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
    }
    /**
    @internal
    */
    static fromJSON(e, n) {
      if (typeof n.from != "number" || typeof n.to != "number")
        throw new RangeError("Invalid input for ReplaceStep.fromJSON");
      return new t(n.from, n.to, E.fromJSON(e, n.slice), !!n.structure);
    }
  };
  Se.MAP_BIAS = 1;
  he.jsonID("replace", Se);
  var Me = class t extends he {
    /**
    Create a replace-around step with the given range and gap.
    `insert` should be the point in the slice into which the content
    of the gap should be moved. `structure` has the same meaning as
    it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
    */
    constructor(e, n, r, i, o, s, l = !1) {
      super(), this.from = e, this.to = n, this.gapFrom = r, this.gapTo = i, this.slice = o, this.insert = s, this.structure = l;
    }
    apply(e) {
      if (this.structure && (yu(e, this.from, this.gapFrom) || yu(e, this.gapTo, this.to)))
        return be.fail("Structure gap-replace would overwrite content");
      let n = e.slice(this.gapFrom, this.gapTo);
      if (n.openStart || n.openEnd)
        return be.fail("Gap is not a flat range");
      let r = this.slice.insertAt(this.insert, n.content);
      return r ? be.fromReplace(e, this.from, this.to, r) : be.fail("Content does not fit in gap");
    }
    getMap() {
      return new Ut([
        this.from,
        this.gapFrom - this.from,
        this.insert,
        this.gapTo,
        this.to - this.gapTo,
        this.slice.size - this.insert
      ]);
    }
    invert(e) {
      let n = this.gapTo - this.gapFrom;
      return new t(this.from, this.from + this.slice.size + n, this.from + this.insert, this.from + this.insert + n, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
    }
    map(e) {
      let n = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? n.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
      return n.deletedAcross && r.deletedAcross || i < n.pos || o > r.pos || i > o ? null : new t(n.pos, r.pos, i, o, this.slice, this.insert, this.structure);
    }
    toJSON() {
      let e = {
        stepType: "replaceAround",
        from: this.from,
        to: this.to,
        gapFrom: this.gapFrom,
        gapTo: this.gapTo,
        insert: this.insert
      };
      return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
    }
    /**
    @internal
    */
    static fromJSON(e, n) {
      if (typeof n.from != "number" || typeof n.to != "number" || typeof n.gapFrom != "number" || typeof n.gapTo != "number" || typeof n.insert != "number")
        throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
      return new t(n.from, n.to, n.gapFrom, n.gapTo, E.fromJSON(e, n.slice), n.insert, !!n.structure);
    }
  };
  he.jsonID("replaceAround", Me);
  function yu(t, e, n) {
    let r = t.resolve(e), i = n - e, o = r.depth;
    for (; i > 0 && o > 0 && r.indexAfter(o) == r.node(o).childCount; )
      o--, i--;
    if (i > 0) {
      let s = r.node(o).maybeChild(r.indexAfter(o));
      for (; i > 0; ) {
        if (!s || s.isLeaf)
          return !0;
        s = s.firstChild, i--;
      }
    }
    return !1;
  }
  function U0(t, e, n, r) {
    let i = [];
    t.doc.nodesBetween(e, n, (o, s, l) => {
      if (!o.isInline)
        return;
      let a = o.marks;
      if (!r.isInSet(a) && l.type.allowsMarkType(r.type)) {
        let u = Math.max(s, e), c = Math.min(s + o.nodeSize, n);
        pl(Gt, u, c, r, i);
      }
    }), i.forEach((o) => t.step(o));
  }
  function G0(t, e, n, r) {
    let i = [], o = 0;
    t.doc.nodesBetween(e, n, (s, l) => {
      if (!s.isInline || !s.isAtom)
        return;
      o++;
      let a = null;
      if (r instanceof bo) {
        let u = s.marks, c;
        for (; c = r.isInSet(u); )
          (a || (a = [])).push(c), u = c.removeFromSet(u);
      } else r ? r.isInSet(s.marks) && (a = [r]) : a = s.marks;
      if (a && a.length) {
        let u = Math.min(l + s.nodeSize, n);
        for (let c = 0; c < a.length; c++) {
          let f = a[c], h;
          for (let p = 0; p < i.length; p++) {
            let d = i[p];
            d.step == o - 1 && f.eq(i[p].style) && (h = d);
          }
          h ? (h.to = u, h.step = o) : i.push({ style: f, from: Math.max(l, e), to: u, step: o });
        }
      }
    }), i.forEach((s) => t.step(new Cn(s.from, s.to, s.style)));
  }
  function bu(t, e, n, r = n.contentMatch, i = !0) {
    let o = t.doc.nodeAt(e), s = [], l = e + 1;
    for (let a = 0; a < o.childCount; a++) {
      let u = o.child(a), c = l + u.nodeSize, f = r.matchType(u.type);
      if (!f)
        s.push(new Se(l, c, E.empty));
      else {
        r = f;
        for (let h = 0; h < u.marks.length; h++)
          n.allowsMarkType(u.marks[h].type) || t.step(new Cn(l, c, u.marks[h]));
        if (i && u.isText && n.whitespace != "pre") {
          let h, p = /\r?\n|\r/g, d;
          for (; h = p.exec(u.text); )
            d || (d = new E(A.from(n.schema.text(" ", n.allowedMarks(u.marks))), 0, 0)), s.push(new Se(l + h.index, l + h.index + h[0].length, d));
        }
      }
      l = c;
    }
    if (!r.validEnd) {
      let a = r.fillBefore(A.empty, !0);
      t.replace(l, l, new E(a, 0, 0));
    }
    for (let a = s.length - 1; a >= 0; a--)
      t.step(s[a]);
  }
  function Q0(t, e, n) {
    return (e == 0 || t.canReplace(e, t.childCount)) && (n == t.childCount || t.canReplace(0, n));
  }
  function Yr(t) {
    let n = t.parent.content.cutByIndex(t.startIndex, t.endIndex);
    for (let r = t.depth, i = 0, o = 0; ; --r) {
      let s = t.$from.node(r), l = t.$from.index(r) + i, a = t.$to.indexAfter(r) - o;
      if (r < t.depth && s.canReplace(l, a, n))
        return r;
      if (r == 0 || s.type.spec.isolating || !Q0(s, l, a))
        break;
      l && (i = 1), a < s.childCount && (o = 1);
    }
    return null;
  }
  function Y0(t, e, n) {
    let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = A.empty, f = 0;
    for (let d = o, m = !1; d > n; d--)
      m || r.index(d) > 0 ? (m = !0, c = A.from(r.node(d).copy(c)), f++) : a--;
    let h = A.empty, p = 0;
    for (let d = o, m = !1; d > n; d--)
      m || i.after(d + 1) < i.end(d) ? (m = !0, h = A.from(i.node(d).copy(h)), p++) : u++;
    t.step(new Me(a, u, s, l, new E(c.append(h), f, p), c.size - f, !0));
  }
  function Gn(t, e, n = null, r = t) {
    let i = X0(t, e), o = i && Z0(r, e);
    return o ? i.map(qd).concat({ type: e, attrs: n }).concat(o.map(qd)) : null;
  }
  function qd(t) {
    return { type: t, attrs: null };
  }
  function X0(t, e) {
    let { parent: n, startIndex: r, endIndex: i } = t, o = n.contentMatchAt(r).findWrapping(e);
    if (!o)
      return null;
    let s = o.length ? o[0] : e;
    return n.canReplaceWith(r, i, s) ? o : null;
  }
  function Z0(t, e) {
    let { parent: n, startIndex: r, endIndex: i } = t, o = n.child(r), s = e.contentMatch.findWrapping(o.type);
    if (!s)
      return null;
    let a = (s.length ? s[s.length - 1] : e).contentMatch;
    for (let u = r; a && u < i; u++)
      a = a.matchType(n.child(u).type);
    return !a || !a.validEnd ? null : s;
  }
  function e1(t, e, n) {
    let r = A.empty;
    for (let s = n.length - 1; s >= 0; s--) {
      if (r.size) {
        let l = n[s].type.contentMatch.matchFragment(r);
        if (!l || !l.validEnd)
          throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
      }
      r = A.from(n[s].type.create(n[s].attrs, r));
    }
    let i = e.start, o = e.end;
    t.step(new Me(i, o, i, o, new E(r, 0, 0), n.length, !0));
  }
  function t1(t, e, n, r, i) {
    if (!r.isTextblock)
      throw new RangeError("Type given to setBlockType should be a textblock");
    let o = t.steps.length;
    t.doc.nodesBetween(e, n, (s, l) => {
      let a = typeof i == "function" ? i(s) : i;
      if (s.isTextblock && !s.hasMarkup(r, a) && n1(t.doc, t.mapping.slice(o).map(l), r)) {
        let u = null;
        if (r.schema.linebreakReplacement) {
          let p = r.whitespace == "pre", d = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
          p && !d ? u = !1 : !p && d && (u = !0);
        }
        u === !1 && em(t, s, l, o), bu(t, t.mapping.slice(o).map(l, 1), r, void 0, u === null);
        let c = t.mapping.slice(o), f = c.map(l, 1), h = c.map(l + s.nodeSize, 1);
        return t.step(new Me(f, h, f + 1, h - 1, new E(A.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && Zd(t, s, l, o), !1;
      }
    });
  }
  function Zd(t, e, n, r) {
    e.forEach((i, o) => {
      if (i.isText) {
        let s, l = /\r?\n|\r/g;
        for (; s = l.exec(i.text); ) {
          let a = t.mapping.slice(r).map(n + 1 + o + s.index);
          t.replaceWith(a, a + 1, e.type.schema.linebreakReplacement.create());
        }
      }
    });
  }
  function em(t, e, n, r) {
    e.forEach((i, o) => {
      if (i.type == i.type.schema.linebreakReplacement) {
        let s = t.mapping.slice(r).map(n + 1 + o);
        t.replaceWith(s, s + 1, e.type.schema.text(`
`));
      }
    });
  }
  function n1(t, e, n) {
    let r = t.resolve(e), i = r.index();
    return r.parent.canReplaceWith(i, i + 1, n);
  }
  function r1(t, e, n, r, i) {
    let o = t.doc.nodeAt(e);
    if (!o)
      throw new RangeError("No node at given position");
    n || (n = o.type);
    let s = n.create(r, null, i || o.marks);
    if (o.isLeaf)
      return t.replaceWith(e, e + o.nodeSize, s);
    if (!n.validContent(o.content))
      throw new RangeError("Invalid content for node type " + n.name);
    t.step(new Me(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new E(A.from(s), 0, 0), 1, !0));
  }
  function Qn(t, e, n = 1, r) {
    let i = t.resolve(e), o = i.depth - n, s = r && r[r.length - 1] || i.parent;
    if (o < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !s.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
      return !1;
    for (let u = i.depth - 1, c = n - 2; u > o; u--, c--) {
      let f = i.node(u), h = i.index(u);
      if (f.type.spec.isolating)
        return !1;
      let p = f.content.cutByIndex(h, f.childCount), d = r && r[c + 1];
      d && (p = p.replaceChild(0, d.type.create(d.attrs)));
      let m = r && r[c] || f;
      if (!f.canReplace(h + 1, f.childCount) || !m.type.validContent(p))
        return !1;
    }
    let l = i.indexAfter(o), a = r && r[0];
    return i.node(o).canReplaceWith(l, l, a ? a.type : i.node(o + 1).type);
  }
  function i1(t, e, n = 1, r) {
    let i = t.doc.resolve(e), o = A.empty, s = A.empty;
    for (let l = i.depth, a = i.depth - n, u = n - 1; l > a; l--, u--) {
      o = A.from(i.node(l).copy(o));
      let c = r && r[u];
      s = A.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
    }
    t.step(new Se(e, e, new E(o.append(s), n, n), !0));
  }
  function Yn(t, e) {
    let n = t.resolve(e), r = n.index();
    return s1(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(r, r + 1);
  }
  function o1(t, e) {
    e.content.size || t.type.compatibleContent(e.type);
    let n = t.contentMatchAt(t.childCount), { linebreakReplacement: r } = t.type.schema;
    for (let i = 0; i < e.childCount; i++) {
      let o = e.child(i), s = o.type == r ? t.type.schema.nodes.text : o.type;
      if (n = n.matchType(s), !n || !t.type.allowsMarks(o.marks))
        return !1;
    }
    return n.validEnd;
  }
  function s1(t, e) {
    return !!(t && e && !t.isLeaf && o1(t, e));
  }
  function l1(t, e, n) {
    let r = null, { linebreakReplacement: i } = t.doc.type.schema, o = t.doc.resolve(e - n), s = o.node().type;
    if (i && s.inlineContent) {
      let c = s.whitespace == "pre", f = !!s.contentMatch.matchType(i);
      c && !f ? r = !1 : !c && f && (r = !0);
    }
    let l = t.steps.length;
    if (r === !1) {
      let c = t.doc.resolve(e + n);
      em(t, c.node(), c.before(), l);
    }
    s.inlineContent && bu(t, e + n - 1, s, o.node().contentMatchAt(o.index()), r == null);
    let a = t.mapping.slice(l), u = a.map(e - n);
    if (t.step(new Se(u, a.map(e + n, -1), E.empty, !0)), r === !0) {
      let c = t.doc.resolve(u);
      Zd(t, c.node(), c.before(), t.steps.length);
    }
    return t;
  }
  function a1(t, e, n) {
    let r = t.resolve(e);
    if (r.parent.canReplaceWith(r.index(), r.index(), n))
      return e;
    if (r.parentOffset == 0)
      for (let i = r.depth - 1; i >= 0; i--) {
        let o = r.index(i);
        if (r.node(i).canReplaceWith(o, o, n))
          return r.before(i + 1);
        if (o > 0)
          return null;
      }
    if (r.parentOffset == r.parent.content.size)
      for (let i = r.depth - 1; i >= 0; i--) {
        let o = r.indexAfter(i);
        if (r.node(i).canReplaceWith(o, o, n))
          return r.after(i + 1);
        if (o < r.node(i).childCount)
          return null;
      }
    return null;
  }
  function tm(t, e, n) {
    let r = t.resolve(e);
    if (!n.content.size)
      return e;
    let i = n.content;
    for (let o = 0; o < n.openStart; o++)
      i = i.firstChild.content;
    for (let o = 1; o <= (n.openStart == 0 && n.size ? 2 : 1); o++)
      for (let s = r.depth; s >= 0; s--) {
        let l = s == r.depth ? 0 : r.pos <= (r.start(s + 1) + r.end(s + 1)) / 2 ? -1 : 1;
        for (let a = 0; a < 2; a++) {
          if (a) {
            if (!l)
              break;
            l = -l;
          }
          let u = r.index(s) + (l > 0 ? 1 : 0), c = r.node(s), f = !1;
          if (o == 1)
            f = c.canReplace(u, u, i);
          else {
            let h = c.contentMatchAt(u).findWrapping(i.firstChild.type);
            f = h && c.canReplaceWith(u, u, h[0]);
          }
          if (f)
            return l == 0 ? r.pos : l < 0 ? r.before(s + 1) : r.after(s + 1);
        }
      }
    return null;
  }
  function Ao(t, e, n = e, r = E.empty) {
    if (e == n && !r.size)
      return null;
    let i = t.resolve(e), o = t.resolve(n);
    return nm(i, o, r) ? new Se(e, n, r) : new ku(i, o, r).fit();
  }
  function nm(t, e, n) {
    return !n.openStart && !n.openEnd && t.start() == e.start() && t.parent.canReplace(t.index(), e.index(), n.content);
  }
  var ku = class {
    constructor(e, n, r) {
      this.$from = e, this.$to = n, this.unplaced = r, this.frontier = [], this.placed = A.empty;
      for (let i = 0; i <= e.depth; i++) {
        let o = e.node(i);
        this.frontier.push({
          type: o.type,
          match: o.contentMatchAt(e.indexAfter(i))
        });
      }
      for (let i = e.depth; i > 0; i--)
        this.placed = A.from(e.node(i).copy(this.placed));
    }
    get depth() {
      return this.frontier.length - 1;
    }
    fit() {
      for (; this.unplaced.size; ) {
        let u = this.findFittable();
        u ? this.placeNodes(u) : this.openMore() || this.dropNode();
      }
      let e = this.mustMoveInline(), n = this.placed.size - this.depth - this.$from.depth, r = this.$from, i = this.close(e < 0 ? this.$to : r.doc.resolve(e));
      if (!i)
        return null;
      let o = this.placed, s = r.depth, l = i.depth;
      for (; s && l && o.childCount == 1; )
        o = o.firstChild.content, s--, l--;
      let a = new E(o, s, l);
      return e > -1 ? new Me(r.pos, e, this.$to.pos, this.$to.end(), a, n) : a.size || r.pos != this.$to.pos ? new Se(r.pos, i.pos, a) : null;
    }
    // Find a position on the start spine of `this.unplaced` that has
    // content that can be moved somewhere on the frontier. Returns two
    // depths, one for the slice and one for the frontier.
    findFittable() {
      let e = this.unplaced.openStart;
      for (let n = this.unplaced.content, r = 0, i = this.unplaced.openEnd; r < e; r++) {
        let o = n.firstChild;
        if (n.childCount > 1 && (i = 0), o.type.spec.isolating && i <= r) {
          e = r;
          break;
        }
        n = o.content;
      }
      for (let n = 1; n <= 2; n++)
        for (let r = n == 1 ? e : this.unplaced.openStart; r >= 0; r--) {
          let i, o = null;
          r ? (o = Kd(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
          let s = i.firstChild;
          for (let l = this.depth; l >= 0; l--) {
            let { type: a, match: u } = this.frontier[l], c, f = null;
            if (n == 1 && (s ? u.matchType(s.type) || (f = u.fillBefore(A.from(s), !1)) : o && a.compatibleContent(o.type)))
              return { sliceDepth: r, frontierDepth: l, parent: o, inject: f };
            if (n == 2 && s && (c = u.findWrapping(s.type)))
              return { sliceDepth: r, frontierDepth: l, parent: o, wrap: c };
            if (o && u.matchType(o.type))
              break;
          }
        }
    }
    openMore() {
      let { content: e, openStart: n, openEnd: r } = this.unplaced;
      return Jd(e, -1) <= n ? !1 : (this.unplaced.size > 1 && Jd(e, 1) > r && r++, this.unplaced = new E(e, n + 1, r), !0);
    }
    dropNode() {
      let { content: e, openStart: n, openEnd: r } = this.unplaced, i = Kd(e, n);
      if (i.childCount <= 1 && n > 0) {
        let o = e.size - n <= n + i.size;
        this.unplaced = new E(Co(e, n - 1, 1), n - 1, o ? n - 1 : r);
      } else
        this.unplaced = new E(Co(e, n, 1), n, r);
    }
    // Move content from the unplaced slice at `sliceDepth` to the
    // frontier node at `frontierDepth`. Close that frontier node when
    // applicable.
    placeNodes({ sliceDepth: e, frontierDepth: n, parent: r, inject: i, wrap: o }) {
      for (; this.depth > n; )
        this.closeFrontierNode();
      if (o)
        for (let m = 0; m < o.length; m++)
          this.openFrontierNode(o[m]);
      let s = this.unplaced, l = r ? r.content : s.content, a = s.openStart - e, u = 0, c = [], { match: f, type: h } = this.frontier[n];
      if (i) {
        for (let m = 0; m < i.childCount; m++)
          c.push(i.child(m));
        f = f.matchFragment(i);
      }
      let p = l.size + e - (s.content.size - s.openEnd);
      for (; u < l.childCount; ) {
        let m = l.child(u), y = f.matchType(m.type);
        if (!y)
          break;
        u++, (u > 1 || a == 0 || m.content.size) && (f = y, c.push(rm(m.mark(h.allowedMarks(m.marks)), u == 1 ? a : 0, u == l.childCount ? p : -1)));
      }
      let d = u == l.childCount;
      d || (p = -1), this.placed = So(this.placed, n, A.from(c)), this.frontier[n].match = f, d && p < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
      for (let m = 0, y = c[c.length - 1]; y && m < p; m++)
        this.frontier.push({ type: y.type, match: y.contentMatchAt(y.childCount) }), y = y.lastChild;
      this.unplaced = d ? e == 0 ? E.empty : new E(Co(s.content, e - 1, 1), e - 1, p < 0 ? s.openEnd : e - 1) : new E(Co(s.content, e, u), e, s.openEnd);
    }
    mustMoveInline() {
      if (!this.$to.parent.isTextblock)
        return -1;
      let e = this.frontier[this.depth], n;
      if (!e.type.isTextblock || !gu(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (n = this.findCloseLevel(this.$to)) && n.depth == this.depth)
        return -1;
      let { depth: r } = this.$to, i = this.$to.after(r);
      for (; r > 1 && i == this.$to.end(--r); )
        ++i;
      return i;
    }
    findCloseLevel(e) {
      e: for (let n = Math.min(this.depth, e.depth); n >= 0; n--) {
        let { match: r, type: i } = this.frontier[n], o = n < e.depth && e.end(n + 1) == e.pos + (e.depth - (n + 1)), s = gu(e, n, i, r, o);
        if (s) {
          for (let l = n - 1; l >= 0; l--) {
            let { match: a, type: u } = this.frontier[l], c = gu(e, l, u, a, !0);
            if (!c || c.childCount)
              continue e;
          }
          return { depth: n, fit: s, move: o ? e.doc.resolve(e.after(n + 1)) : e };
        }
      }
    }
    close(e) {
      let n = this.findCloseLevel(e);
      if (!n)
        return null;
      for (; this.depth > n.depth; )
        this.closeFrontierNode();
      n.fit.childCount && (this.placed = So(this.placed, n.depth, n.fit)), e = n.move;
      for (let r = n.depth + 1; r <= e.depth; r++) {
        let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
        this.openFrontierNode(i.type, i.attrs, o);
      }
      return e;
    }
    openFrontierNode(e, n = null, r) {
      let i = this.frontier[this.depth];
      i.match = i.match.matchType(e), this.placed = So(this.placed, this.depth, A.from(e.create(n, r))), this.frontier.push({ type: e, match: e.contentMatch });
    }
    closeFrontierNode() {
      let n = this.frontier.pop().match.fillBefore(A.empty, !0);
      n.childCount && (this.placed = So(this.placed, this.frontier.length, n));
    }
  };
  function Co(t, e, n) {
    return e == 0 ? t.cutByIndex(n, t.childCount) : t.replaceChild(0, t.firstChild.copy(Co(t.firstChild.content, e - 1, n)));
  }
  function So(t, e, n) {
    return e == 0 ? t.append(n) : t.replaceChild(t.childCount - 1, t.lastChild.copy(So(t.lastChild.content, e - 1, n)));
  }
  function Kd(t, e) {
    for (let n = 0; n < e; n++)
      t = t.firstChild.content;
    return t;
  }
  function rm(t, e, n) {
    if (e <= 0)
      return t;
    let r = t.content;
    return e > 1 && (r = r.replaceChild(0, rm(r.firstChild, e - 1, r.childCount == 1 ? n - 1 : 0))), e > 0 && (r = t.type.contentMatch.fillBefore(r).append(r), n <= 0 && (r = r.append(t.type.contentMatch.matchFragment(r).fillBefore(A.empty, !0)))), t.copy(r);
  }
  function gu(t, e, n, r, i) {
    let o = t.node(e), s = i ? t.indexAfter(e) : t.index(e);
    if (s == o.childCount && !n.compatibleContent(o.type))
      return null;
    let l = r.fillBefore(o.content, !0, s);
    return l && !u1(n, o.content, s) ? l : null;
  }
  function u1(t, e, n) {
    for (let r = n; r < e.childCount; r++)
      if (!t.allowsMarks(e.child(r).marks))
        return !0;
    return !1;
  }
  function c1(t) {
    return t.spec.defining || t.spec.definingForContent;
  }
  function Jd(t, e) {
    for (let n = 0; ; n++) {
      let r = e < 0 ? t.firstChild : t.lastChild;
      if (!r || r.isAtom)
        return n;
      t = r.content;
    }
  }
  function f1(t, e, n, r) {
    if (!r.size)
      return t.deleteRange(e, n);
    let i = t.doc.resolve(e), o = t.doc.resolve(n);
    if (nm(i, o, r))
      return t.step(new Se(e, n, r));
    let s = om(i, o);
    s[s.length - 1] == 0 && s.pop();
    let l = -(i.depth + 1);
    s.unshift(l);
    for (let h = i.depth, p = i.pos - 1; h > 0; h--, p--) {
      let d = i.node(h).type.spec;
      if (d.defining || d.definingAsContext || d.isolating)
        break;
      s.indexOf(h) > -1 ? l = h : i.before(h) == p && s.splice(1, 0, -h);
    }
    let a = s.indexOf(l), u = [], c = r.openStart;
    for (let h = r.content, p = 0; ; p++) {
      let d = h.firstChild;
      if (u.push(d), p == r.openStart)
        break;
      h = d.content;
    }
    for (let h = c - 1; h >= 0; h--) {
      let p = u[h], d = c1(p.type);
      if (d && !p.sameMarkup(i.node(Math.abs(l) - 1)))
        c = h;
      else if (d || !p.type.isTextblock)
        break;
    }
    for (let h = r.openStart; h >= 0; h--) {
      let p = (h + c + 1) % (r.openStart + 1), d = u[p];
      if (d)
        for (let m = 0; m < s.length; m++) {
          let y = s[(m + a) % s.length], g = !0;
          y < 0 && (g = !1, y = -y);
          let M = i.node(y - 1), w = i.index(y - 1);
          if (M.canReplaceWith(w, w, d.type, d.marks))
            return t.replace(i.before(y), g ? o.after(y) : n, new E(im(r.content, 0, r.openStart, p), p, r.openEnd));
        }
    }
    let f = t.steps.length;
    for (let h = s.length - 1; h >= 0 && (t.replace(e, n, r), !(t.steps.length > f)); h--) {
      let p = s[h];
      p < 0 || (e = i.before(p), n = o.after(p));
    }
  }
  function im(t, e, n, r, i) {
    if (e < n) {
      let o = t.firstChild;
      t = t.replaceChild(0, o.copy(im(o.content, e + 1, n, r, o)));
    }
    if (e > r) {
      let o = i.contentMatchAt(0), s = o.fillBefore(t).append(t);
      t = s.append(o.matchFragment(s).fillBefore(A.empty, !0));
    }
    return t;
  }
  function h1(t, e, n, r) {
    if (!r.isInline && e == n && t.doc.resolve(e).parent.content.size) {
      let i = a1(t.doc, e, r.type);
      i != null && (e = n = i);
    }
    t.replaceRange(e, n, new E(A.from(r), 0, 0));
  }
  function p1(t, e, n) {
    let r = t.doc.resolve(e), i = t.doc.resolve(n);
    if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
      let s = r.sharedDepth(n), l = !1;
      for (let a = r.depth; a > s; a--)
        r.node(a).type.spec.isolating && (l = !0);
      for (let a = i.depth; a > s; a--)
        i.node(a).type.spec.isolating && (l = !0);
      if (!l) {
        for (let a = r.depth; a > 0 && e == r.start(a); a--)
          e = r.before(a);
        for (let a = i.depth; a > 0 && n == i.start(a); a--)
          n = i.before(a);
        r = t.doc.resolve(e), i = t.doc.resolve(n);
      }
    }
    let o = om(r, i);
    for (let s = 0; s < o.length; s++) {
      let l = o[s], a = s == o.length - 1;
      if (a && l == 0 || r.node(l).type.contentMatch.validEnd)
        return t.delete(r.start(l), i.end(l));
      if (l > 0 && (a || r.node(l - 1).canReplace(r.index(l - 1), i.indexAfter(l - 1))))
        return t.delete(r.before(l), i.after(l));
    }
    for (let s = 1; s <= r.depth && s <= i.depth; s++)
      if (e - r.start(s) == r.depth - s && n > r.end(s) && i.end(s) - n != i.depth - s && r.start(s - 1) == i.start(s - 1) && r.node(s - 1).canReplace(r.index(s - 1), i.index(s - 1)))
        return t.delete(r.before(s), n);
    t.delete(e, n);
  }
  function om(t, e) {
    let n = [], r = Math.min(t.depth, e.depth);
    for (let i = r; i >= 0; i--) {
      let o = t.start(i);
      if (o < t.pos - (t.depth - i) || e.end(i) > e.pos + (e.depth - i) || t.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
        break;
      (o == e.start(i) || i == t.depth && i == e.depth && t.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && n.push(i);
    }
    return n;
  }
  var dl = class t extends he {
    /**
    Construct an attribute step.
    */
    constructor(e, n, r) {
      super(), this.pos = e, this.attr = n, this.value = r;
    }
    apply(e) {
      let n = e.nodeAt(this.pos);
      if (!n)
        return be.fail("No node at attribute step's position");
      let r = /* @__PURE__ */ Object.create(null);
      for (let o in n.attrs)
        r[o] = n.attrs[o];
      r[this.attr] = this.value;
      let i = n.type.create(r, null, n.marks);
      return be.fromReplace(e, this.pos, this.pos + 1, new E(A.from(i), 0, n.isLeaf ? 0 : 1));
    }
    getMap() {
      return Ut.empty;
    }
    invert(e) {
      return new t(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
    }
    map(e) {
      let n = e.mapResult(this.pos, 1);
      return n.deletedAfter ? null : new t(n.pos, this.attr, this.value);
    }
    toJSON() {
      return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
    }
    static fromJSON(e, n) {
      if (typeof n.pos != "number" || typeof n.attr != "string")
        throw new RangeError("Invalid input for AttrStep.fromJSON");
      return new t(n.pos, n.attr, n.value);
    }
  };
  he.jsonID("attr", dl);
  var ml = class t extends he {
    /**
    Construct an attribute step.
    */
    constructor(e, n) {
      super(), this.attr = e, this.value = n;
    }
    apply(e) {
      let n = /* @__PURE__ */ Object.create(null);
      for (let i in e.attrs)
        n[i] = e.attrs[i];
      n[this.attr] = this.value;
      let r = e.type.create(n, e.content, e.marks);
      return be.ok(r);
    }
    getMap() {
      return Ut.empty;
    }
    invert(e) {
      return new t(this.attr, e.attrs[this.attr]);
    }
    map(e) {
      return this;
    }
    toJSON() {
      return { stepType: "docAttr", attr: this.attr, value: this.value };
    }
    static fromJSON(e, n) {
      if (typeof n.attr != "string")
        throw new RangeError("Invalid input for DocAttrStep.fromJSON");
      return new t(n.attr, n.value);
    }
  };
  he.jsonID("docAttr", ml);
  var Gr = class extends Error {
  };
  Gr = function t(e) {
    let n = Error.call(this, e);
    return n.__proto__ = t.prototype, n;
  };
  Gr.prototype = Object.create(Error.prototype);
  Gr.prototype.constructor = Gr;
  Gr.prototype.name = "TransformError";
  var Qr = class {
    /**
    Create a transform that starts with the given document.
    */
    constructor(e) {
      this.doc = e, this.steps = [], this.docs = [], this.mapping = new No();
    }
    /**
    The starting document.
    */
    get before() {
      return this.docs.length ? this.docs[0] : this.doc;
    }
    /**
    Apply a new step in this transform, saving the result. Throws an
    error when the step fails.
    */
    step(e) {
      let n = this.maybeStep(e);
      if (n.failed)
        throw new Gr(n.failed);
      return this;
    }
    /**
    Try to apply a step in this transformation, ignoring it if it
    fails. Returns the step result.
    */
    maybeStep(e) {
      let n = e.apply(this.doc);
      return n.failed || this.addStep(e, n.doc), n;
    }
    /**
    True when the document has been changed (when there are any
    steps).
    */
    get docChanged() {
      return this.steps.length > 0;
    }
    /**
    Return a single range, in post-transform document positions,
    that covers all content changed by this transform. Returns null
    if no replacements are made. Note that this will ignore changes
    that add/remove marks without replacing the underlying content.
    */
    changedRange() {
      let e = 1e9, n = -1e9;
      for (let r = 0; r < this.mapping.maps.length; r++) {
        let i = this.mapping.maps[r];
        r && (e = i.map(e, 1), n = i.map(n, -1)), i.forEach((o, s, l, a) => {
          e = Math.min(e, l), n = Math.max(n, a);
        });
      }
      return e == 1e9 ? null : { from: e, to: n };
    }
    /**
    @internal
    */
    addStep(e, n) {
      this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = n;
    }
    /**
    Replace the part of the document between `from` and `to` with the
    given `slice`.
    */
    replace(e, n = e, r = E.empty) {
      let i = Ao(this.doc, e, n, r);
      return i && this.step(i), this;
    }
    /**
    Replace the given range with the given content, which may be a
    fragment, node, or array of nodes.
    */
    replaceWith(e, n, r) {
      return this.replace(e, n, new E(A.from(r), 0, 0));
    }
    /**
    Delete the content between the given positions.
    */
    delete(e, n) {
      return this.replace(e, n, E.empty);
    }
    /**
    Insert the given content at the given position.
    */
    insert(e, n) {
      return this.replaceWith(e, e, n);
    }
    /**
    Replace a range of the document with a given slice, using
    `from`, `to`, and the slice's
    [`openStart`](https://prosemirror.net/docs/ref/#model.Slice.openStart) property as hints, rather
    than fixed start and end points. This method may grow the
    replaced area or close open nodes in the slice in order to get a
    fit that is more in line with WYSIWYG expectations, by dropping
    fully covered parent nodes of the replaced region when they are
    marked [non-defining as
    context](https://prosemirror.net/docs/ref/#model.NodeSpec.definingAsContext), or including an
    open parent node from the slice that _is_ marked as [defining
    its content](https://prosemirror.net/docs/ref/#model.NodeSpec.definingForContent).
    
    This is the method, for example, to handle paste. The similar
    [`replace`](https://prosemirror.net/docs/ref/#transform.Transform.replace) method is a more
    primitive tool which will _not_ move the start and end of its given
    range, and is useful in situations where you need more precise
    control over what happens.
    */
    replaceRange(e, n, r) {
      return f1(this, e, n, r), this;
    }
    /**
    Replace the given range with a node, but use `from` and `to` as
    hints, rather than precise positions. When from and to are the same
    and are at the start or end of a parent node in which the given
    node doesn't fit, this method may _move_ them out towards a parent
    that does allow the given node to be placed. When the given range
    completely covers a parent node, this method may completely replace
    that parent node.
    */
    replaceRangeWith(e, n, r) {
      return h1(this, e, n, r), this;
    }
    /**
    Delete the given range, expanding it to cover fully covered
    parent nodes until a valid replace is found.
    */
    deleteRange(e, n) {
      return p1(this, e, n), this;
    }
    /**
    Split the content in the given range off from its parent, if there
    is sibling content before or after it, and move it up the tree to
    the depth specified by `target`. You'll probably want to use
    [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
    sure the lift is valid.
    */
    lift(e, n) {
      return Y0(this, e, n), this;
    }
    /**
    Join the blocks around the given position. If depth is 2, their
    last and first siblings are also joined, and so on.
    */
    join(e, n = 1) {
      return l1(this, e, n), this;
    }
    /**
    Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
    The wrappers are assumed to be valid in this position, and should
    probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
    */
    wrap(e, n) {
      return e1(this, e, n), this;
    }
    /**
    Set the type of all textblocks (partly) between `from` and `to` to
    the given node type with the given attributes.
    */
    setBlockType(e, n = e, r, i = null) {
      return t1(this, e, n, r, i), this;
    }
    /**
    Change the type, attributes, and/or marks of the node at `pos`.
    When `type` isn't given, the existing node type is preserved,
    */
    setNodeMarkup(e, n, r = null, i) {
      return r1(this, e, n, r, i), this;
    }
    /**
    Set a single attribute on a given node to a new value.
    The `pos` addresses the document content. Use `setDocAttribute`
    to set attributes on the document itself.
    */
    setNodeAttribute(e, n, r) {
      return this.step(new dl(e, n, r)), this;
    }
    /**
    Set a single attribute on the document to a new value.
    */
    setDocAttribute(e, n) {
      return this.step(new ml(e, n)), this;
    }
    /**
    Add a mark to the node at position `pos`.
    */
    addNodeMark(e, n) {
      return this.step(new To(e, n)), this;
    }
    /**
    Remove a mark (or all marks of the given type) from the node at
    position `pos`.
    */
    removeNodeMark(e, n) {
      let r = this.doc.nodeAt(e);
      if (!r)
        throw new RangeError("No node at position " + e);
      if (n instanceof Z)
        n.isInSet(r.marks) && this.step(new Ur(e, n));
      else {
        let i = r.marks, o, s = [];
        for (; o = n.isInSet(i); )
          s.push(new Ur(e, o)), i = o.removeFromSet(i);
        for (let l = s.length - 1; l >= 0; l--)
          this.step(s[l]);
      }
      return this;
    }
    /**
    Split the node at the given position, and optionally, if `depth` is
    greater than one, any number of nodes above that. By default, the
    parts split off will inherit the node type of the original node.
    This can be changed by passing an array of types and attributes to
    use after the split (with the outermost nodes coming first).
    */
    split(e, n = 1, r) {
      return i1(this, e, n, r), this;
    }
    /**
    Add the given mark to the inline content between `from` and `to`.
    */
    addMark(e, n, r) {
      return U0(this, e, n, r), this;
    }
    /**
    Remove marks from inline nodes between `from` and `to`. When
    `mark` is a single mark, remove precisely that mark. When it is
    a mark type, remove all marks of that type. When it is null,
    remove all marks of any type.
    */
    removeMark(e, n, r) {
      return G0(this, e, n, r), this;
    }
    /**
    Removes all marks and nodes from the content of the node at
    `pos` that don't match the given new parent node type. Accepts
    an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
    third argument.
    */
    clearIncompatible(e, n, r) {
      return bu(this, e, n, r), this;
    }
  };

  // node_modules/prosemirror-state/dist/index.js
  var wu = /* @__PURE__ */ Object.create(null), _ = class {
    /**
    Initialize a selection with the head and anchor and ranges. If no
    ranges are given, constructs a single range across `$anchor` and
    `$head`.
    */
    constructor(e, n, r) {
      this.$anchor = e, this.$head = n, this.ranges = r || [new Sn(e.min(n), e.max(n))];
    }
    /**
    The selection's anchor, as an unresolved position.
    */
    get anchor() {
      return this.$anchor.pos;
    }
    /**
    The selection's head.
    */
    get head() {
      return this.$head.pos;
    }
    /**
    The lower bound of the selection's main range.
    */
    get from() {
      return this.$from.pos;
    }
    /**
    The upper bound of the selection's main range.
    */
    get to() {
      return this.$to.pos;
    }
    /**
    The resolved lower  bound of the selection's main range.
    */
    get $from() {
      return this.ranges[0].$from;
    }
    /**
    The resolved upper bound of the selection's main range.
    */
    get $to() {
      return this.ranges[0].$to;
    }
    /**
    Indicates whether the selection contains any content.
    */
    get empty() {
      let e = this.ranges;
      for (let n = 0; n < e.length; n++)
        if (e[n].$from.pos != e[n].$to.pos)
          return !1;
      return !0;
    }
    /**
    Get the content of this selection as a slice.
    */
    content() {
      return this.$from.doc.slice(this.from, this.to, !0);
    }
    /**
    Replace the selection with a slice or, if no slice is given,
    delete the selection. Will append to the given transaction.
    */
    replace(e, n = E.empty) {
      let r = n.content.lastChild, i = null;
      for (let l = 0; l < n.openEnd; l++)
        i = r, r = r.lastChild;
      let o = e.steps.length, s = this.ranges;
      for (let l = 0; l < s.length; l++) {
        let { $from: a, $to: u } = s[l], c = e.mapping.slice(o);
        e.replaceRange(c.map(a.pos), c.map(u.pos), l ? E.empty : n), l == 0 && am(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
      }
    }
    /**
    Replace the selection with the given node, appending the changes
    to the given transaction.
    */
    replaceWith(e, n) {
      let r = e.steps.length, i = this.ranges;
      for (let o = 0; o < i.length; o++) {
        let { $from: s, $to: l } = i[o], a = e.mapping.slice(r), u = a.map(s.pos), c = a.map(l.pos);
        o ? e.deleteRange(u, c) : (e.replaceRangeWith(u, c, n), am(e, r, n.isInline ? -1 : 1));
      }
    }
    /**
    Find a valid cursor or leaf node selection starting at the given
    position and searching back if `dir` is negative, and forward if
    positive. When `textOnly` is true, only consider cursor
    selections. Will return null when no valid selection position is
    found.
    */
    static findFrom(e, n, r = !1) {
      let i = e.parent.inlineContent ? new j(e) : Xr(e.node(0), e.parent, e.pos, e.index(), n, r);
      if (i)
        return i;
      for (let o = e.depth - 1; o >= 0; o--) {
        let s = n < 0 ? Xr(e.node(0), e.node(o), e.before(o + 1), e.index(o), n, r) : Xr(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, n, r);
        if (s)
          return s;
      }
      return null;
    }
    /**
    Find a valid cursor or leaf node selection near the given
    position. Searches forward first by default, but if `bias` is
    negative, it will search backwards first.
    */
    static near(e, n = 1) {
      return this.findFrom(e, n) || this.findFrom(e, -n) || new nt(e.node(0));
    }
    /**
    Find the cursor or leaf node selection closest to the start of
    the given document. Will return an
    [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
    exists.
    */
    static atStart(e) {
      return Xr(e, e, 0, 0, 1) || new nt(e);
    }
    /**
    Find the cursor or leaf node selection closest to the end of the
    given document.
    */
    static atEnd(e) {
      return Xr(e, e, e.content.size, e.childCount, -1) || new nt(e);
    }
    /**
    Deserialize the JSON representation of a selection. Must be
    implemented for custom classes (as a static class method).
    */
    static fromJSON(e, n) {
      if (!n || !n.type)
        throw new RangeError("Invalid input for Selection.fromJSON");
      let r = wu[n.type];
      if (!r)
        throw new RangeError(`No selection type ${n.type} defined`);
      return r.fromJSON(e, n);
    }
    /**
    To be able to deserialize selections from JSON, custom selection
    classes must register themselves with an ID string, so that they
    can be disambiguated. Try to pick something that's unlikely to
    clash with classes from other modules.
    */
    static jsonID(e, n) {
      if (e in wu)
        throw new RangeError("Duplicate use of selection JSON ID " + e);
      return wu[e] = n, n.prototype.jsonID = e, n;
    }
    /**
    Get a [bookmark](https://prosemirror.net/docs/ref/#state.SelectionBookmark) for this selection,
    which is a value that can be mapped without having access to a
    current document, and later resolved to a real selection for a
    given document again. (This is used mostly by the history to
    track and restore old selections.) The default implementation of
    this method just converts the selection to a text selection and
    returns the bookmark for that.
    */
    getBookmark() {
      return j.between(this.$anchor, this.$head).getBookmark();
    }
  };
  _.prototype.visible = !0;
  var Sn = class {
    /**
    Create a range.
    */
    constructor(e, n) {
      this.$from = e, this.$to = n;
    }
  }, sm = !1;
  function lm(t) {
    !sm && !t.parent.inlineContent && (sm = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + t.parent.type.name + ")"));
  }
  var j = class t extends _ {
    /**
    Construct a text selection between the given points.
    */
    constructor(e, n = e) {
      lm(e), lm(n), super(e, n);
    }
    /**
    Returns a resolved position if this is a cursor selection (an
    empty text selection), and null otherwise.
    */
    get $cursor() {
      return this.$anchor.pos == this.$head.pos ? this.$head : null;
    }
    map(e, n) {
      let r = e.resolve(n.map(this.head));
      if (!r.parent.inlineContent)
        return _.near(r);
      let i = e.resolve(n.map(this.anchor));
      return new t(i.parent.inlineContent ? i : r, r);
    }
    replace(e, n = E.empty) {
      if (super.replace(e, n), n == E.empty) {
        let r = this.$from.marksAcross(this.$to);
        r && e.ensureMarks(r);
      }
    }
    eq(e) {
      return e instanceof t && e.anchor == this.anchor && e.head == this.head;
    }
    getBookmark() {
      return new yl(this.anchor, this.head);
    }
    toJSON() {
      return { type: "text", anchor: this.anchor, head: this.head };
    }
    /**
    @internal
    */
    static fromJSON(e, n) {
      if (typeof n.anchor != "number" || typeof n.head != "number")
        throw new RangeError("Invalid input for TextSelection.fromJSON");
      return new t(e.resolve(n.anchor), e.resolve(n.head));
    }
    /**
    Create a text selection from non-resolved positions.
    */
    static create(e, n, r = n) {
      let i = e.resolve(n);
      return new this(i, r == n ? i : e.resolve(r));
    }
    /**
    Return a text selection that spans the given positions or, if
    they aren't text positions, find a text selection near them.
    `bias` determines whether the method searches forward (default)
    or backwards (negative number) first. Will fall back to calling
    [`Selection.near`](https://prosemirror.net/docs/ref/#state.Selection^near) when the document
    doesn't contain a valid text position.
    */
    static between(e, n, r) {
      let i = e.pos - n.pos;
      if ((!r || i) && (r = i >= 0 ? 1 : -1), !n.parent.inlineContent) {
        let o = _.findFrom(n, r, !0) || _.findFrom(n, -r, !0);
        if (o)
          n = o.$head;
        else
          return _.near(n, r);
      }
      return e.parent.inlineContent || (i == 0 ? e = n : (e = (_.findFrom(e, -r, !0) || _.findFrom(e, r, !0)).$anchor, e.pos < n.pos != i < 0 && (e = n))), new t(e, n);
    }
  };
  _.jsonID("text", j);
  var yl = class t {
    constructor(e, n) {
      this.anchor = e, this.head = n;
    }
    map(e) {
      return new t(e.map(this.anchor), e.map(this.head));
    }
    resolve(e) {
      return j.between(e.resolve(this.anchor), e.resolve(this.head));
    }
  }, H = class t extends _ {
    /**
    Create a node selection. Does not verify the validity of its
    argument.
    */
    constructor(e) {
      let n = e.nodeAfter, r = e.node(0).resolve(e.pos + n.nodeSize);
      super(e, r), this.node = n;
    }
    map(e, n) {
      let { deleted: r, pos: i } = n.mapResult(this.anchor), o = e.resolve(i);
      return r ? _.near(o) : new t(o);
    }
    content() {
      return new E(A.from(this.node), 0, 0);
    }
    eq(e) {
      return e instanceof t && e.anchor == this.anchor;
    }
    toJSON() {
      return { type: "node", anchor: this.anchor };
    }
    getBookmark() {
      return new Su(this.anchor);
    }
    /**
    @internal
    */
    static fromJSON(e, n) {
      if (typeof n.anchor != "number")
        throw new RangeError("Invalid input for NodeSelection.fromJSON");
      return new t(e.resolve(n.anchor));
    }
    /**
    Create a node selection from non-resolved positions.
    */
    static create(e, n) {
      return new t(e.resolve(n));
    }
    /**
    Determines whether the given node may be selected as a node
    selection.
    */
    static isSelectable(e) {
      return !e.isText && e.type.spec.selectable !== !1;
    }
  };
  H.prototype.visible = !1;
  _.jsonID("node", H);
  var Su = class t {
    constructor(e) {
      this.anchor = e;
    }
    map(e) {
      let { deleted: n, pos: r } = e.mapResult(this.anchor);
      return n ? new yl(r, r) : new t(r);
    }
    resolve(e) {
      let n = e.resolve(this.anchor), r = n.nodeAfter;
      return r && H.isSelectable(r) ? new H(n) : _.near(n);
    }
  }, nt = class t extends _ {
    /**
    Create an all-selection over the given document.
    */
    constructor(e) {
      super(e.resolve(0), e.resolve(e.content.size));
    }
    replace(e, n = E.empty) {
      if (n == E.empty) {
        e.delete(0, e.doc.content.size);
        let r = _.atStart(e.doc);
        r.eq(e.selection) || e.setSelection(r);
      } else
        super.replace(e, n);
    }
    toJSON() {
      return { type: "all" };
    }
    /**
    @internal
    */
    static fromJSON(e) {
      return new t(e);
    }
    map(e) {
      return new t(e);
    }
    eq(e) {
      return e instanceof t;
    }
    getBookmark() {
      return d1;
    }
  };
  _.jsonID("all", nt);
  var d1 = {
    map() {
      return this;
    },
    resolve(t) {
      return new nt(t);
    }
  };
  function Xr(t, e, n, r, i, o = !1) {
    if (e.inlineContent)
      return j.create(t, n);
    for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
      let l = e.child(s);
      if (l.isAtom) {
        if (!o && H.isSelectable(l))
          return H.create(t, n - (i < 0 ? l.nodeSize : 0));
      } else {
        let a = Xr(t, l, n + i, i < 0 ? l.childCount : 0, i, o);
        if (a)
          return a;
      }
      n += l.nodeSize * i;
    }
    return null;
  }
  function am(t, e, n) {
    let r = t.steps.length - 1;
    if (r < e)
      return;
    let i = t.steps[r];
    if (!(i instanceof Se || i instanceof Me))
      return;
    let o = t.mapping.maps[r], s;
    o.forEach((l, a, u, c) => {
      s == null && (s = c);
    }), t.setSelection(_.near(t.doc.resolve(s), n));
  }
  var um = 1, gl = 2, cm = 4, Mu = class extends Qr {
    /**
    @internal
    */
    constructor(e) {
      super(e.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = /* @__PURE__ */ Object.create(null), this.time = Date.now(), this.curSelection = e.selection, this.storedMarks = e.storedMarks;
    }
    /**
    The transaction's current selection. This defaults to the editor
    selection [mapped](https://prosemirror.net/docs/ref/#state.Selection.map) through the steps in the
    transaction, but can be overwritten with
    [`setSelection`](https://prosemirror.net/docs/ref/#state.Transaction.setSelection).
    */
    get selection() {
      return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
    }
    /**
    Update the transaction's current selection. Will determine the
    selection that the editor gets when the transaction is applied.
    */
    setSelection(e) {
      if (e.$from.doc != this.doc)
        throw new RangeError("Selection passed to setSelection must point at the current document");
      return this.curSelection = e, this.curSelectionFor = this.steps.length, this.updated = (this.updated | um) & ~gl, this.storedMarks = null, this;
    }
    /**
    Whether the selection was explicitly updated by this transaction.
    */
    get selectionSet() {
      return (this.updated & um) > 0;
    }
    /**
    Set the current stored marks.
    */
    setStoredMarks(e) {
      return this.storedMarks = e, this.updated |= gl, this;
    }
    /**
    Make sure the current stored marks or, if that is null, the marks
    at the selection, match the given set of marks. Does nothing if
    this is already the case.
    */
    ensureMarks(e) {
      return Z.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this;
    }
    /**
    Add a mark to the set of stored marks.
    */
    addStoredMark(e) {
      return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks()));
    }
    /**
    Remove a mark or mark type from the set of stored marks.
    */
    removeStoredMark(e) {
      return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks()));
    }
    /**
    Whether the stored marks were explicitly set for this transaction.
    */
    get storedMarksSet() {
      return (this.updated & gl) > 0;
    }
    /**
    @internal
    */
    addStep(e, n) {
      super.addStep(e, n), this.updated = this.updated & ~gl, this.storedMarks = null;
    }
    /**
    Update the timestamp for the transaction.
    */
    setTime(e) {
      return this.time = e, this;
    }
    /**
    Replace the current selection with the given slice.
    */
    replaceSelection(e) {
      return this.selection.replace(this, e), this;
    }
    /**
    Replace the selection with the given node. When `inheritMarks` is
    true and the content is inline, it inherits the marks from the
    place where it is inserted.
    */
    replaceSelectionWith(e, n = !0) {
      let r = this.selection;
      return n && (e = e.mark(this.storedMarks || (r.empty ? r.$from.marks() : r.$from.marksAcross(r.$to) || Z.none))), r.replaceWith(this, e), this;
    }
    /**
    Delete the selection.
    */
    deleteSelection() {
      return this.selection.replace(this), this;
    }
    /**
    Replace the given range, or the selection if no range is given,
    with a text node containing the given string.
    */
    insertText(e, n, r) {
      let i = this.doc.type.schema;
      if (n == null)
        return e ? this.replaceSelectionWith(i.text(e), !0) : this.deleteSelection();
      {
        if (r == null && (r = n), !e)
          return this.deleteRange(n, r);
        let o = this.storedMarks;
        if (!o) {
          let s = this.doc.resolve(n);
          o = r == n ? s.marks() : s.marksAcross(this.doc.resolve(r));
        }
        return this.replaceRangeWith(n, r, i.text(e, o)), !this.selection.empty && this.selection.to == n + e.length && this.setSelection(_.near(this.selection.$to)), this;
      }
    }
    /**
    Store a metadata property in this transaction, keyed either by
    name or by plugin.
    */
    setMeta(e, n) {
      return this.meta[typeof e == "string" ? e : e.key] = n, this;
    }
    /**
    Retrieve a metadata property for a given name or plugin.
    */
    getMeta(e) {
      return this.meta[typeof e == "string" ? e : e.key];
    }
    /**
    Returns true if this transaction doesn't contain any metadata,
    and can thus safely be extended.
    */
    get isGeneric() {
      for (let e in this.meta)
        return !1;
      return !0;
    }
    /**
    Indicate that the editor should scroll the selection into view
    when updated to the state produced by this transaction.
    */
    scrollIntoView() {
      return this.updated |= cm, this;
    }
    /**
    True when this transaction has had `scrollIntoView` called on it.
    */
    get scrolledIntoView() {
      return (this.updated & cm) > 0;
    }
  };
  function fm(t, e) {
    return !e || !t ? t : t.bind(e);
  }
  var Xn = class {
    constructor(e, n, r) {
      this.name = e, this.init = fm(n.init, r), this.apply = fm(n.apply, r);
    }
  }, m1 = [
    new Xn("doc", {
      init(t) {
        return t.doc || t.schema.topNodeType.createAndFill();
      },
      apply(t) {
        return t.doc;
      }
    }),
    new Xn("selection", {
      init(t, e) {
        return t.selection || _.atStart(e.doc);
      },
      apply(t) {
        return t.selection;
      }
    }),
    new Xn("storedMarks", {
      init(t) {
        return t.storedMarks || null;
      },
      apply(t, e, n, r) {
        return r.selection.$cursor ? t.storedMarks : null;
      }
    }),
    new Xn("scrollToSelection", {
      init() {
        return 0;
      },
      apply(t, e) {
        return t.scrolledIntoView ? e + 1 : e;
      }
    })
  ], vo = class {
    constructor(e, n) {
      this.schema = e, this.plugins = [], this.pluginsByKey = /* @__PURE__ */ Object.create(null), this.fields = m1.slice(), n && n.forEach((r) => {
        if (this.pluginsByKey[r.key])
          throw new RangeError("Adding different instances of a keyed plugin (" + r.key + ")");
        this.plugins.push(r), this.pluginsByKey[r.key] = r, r.spec.state && this.fields.push(new Xn(r.key, r.spec.state, r));
      });
    }
  }, Zr = class t {
    /**
    @internal
    */
    constructor(e) {
      this.config = e;
    }
    /**
    The schema of the state's document.
    */
    get schema() {
      return this.config.schema;
    }
    /**
    The plugins that are active in this state.
    */
    get plugins() {
      return this.config.plugins;
    }
    /**
    Apply the given transaction to produce a new state.
    */
    apply(e) {
      return this.applyTransaction(e).state;
    }
    /**
    @internal
    */
    filterTransaction(e, n = -1) {
      for (let r = 0; r < this.config.plugins.length; r++)
        if (r != n) {
          let i = this.config.plugins[r];
          if (i.spec.filterTransaction && !i.spec.filterTransaction.call(i, e, this))
            return !1;
        }
      return !0;
    }
    /**
    Verbose variant of [`apply`](https://prosemirror.net/docs/ref/#state.EditorState.apply) that
    returns the precise transactions that were applied (which might
    be influenced by the [transaction
    hooks](https://prosemirror.net/docs/ref/#state.PluginSpec.filterTransaction) of
    plugins) along with the new state.
    */
    applyTransaction(e) {
      if (!this.filterTransaction(e))
        return { state: this, transactions: [] };
      let n = [e], r = this.applyInner(e), i = null;
      for (; ; ) {
        let o = !1;
        for (let s = 0; s < this.config.plugins.length; s++) {
          let l = this.config.plugins[s];
          if (l.spec.appendTransaction) {
            let a = i ? i[s].n : 0, u = i ? i[s].state : this, c = a < n.length && l.spec.appendTransaction.call(l, a ? n.slice(a) : n, u, r);
            if (c && r.filterTransaction(c, s)) {
              if (c.setMeta("appendedTransaction", e), !i) {
                i = [];
                for (let f = 0; f < this.config.plugins.length; f++)
                  i.push(f < s ? { state: r, n: n.length } : { state: this, n: 0 });
              }
              n.push(c), r = r.applyInner(c), o = !0;
            }
            i && (i[s] = { state: r, n: n.length });
          }
        }
        if (!o)
          return { state: r, transactions: n };
      }
    }
    /**
    @internal
    */
    applyInner(e) {
      if (!e.before.eq(this.doc))
        throw new RangeError("Applying a mismatched transaction");
      let n = new t(this.config), r = this.config.fields;
      for (let i = 0; i < r.length; i++) {
        let o = r[i];
        n[o.name] = o.apply(e, this[o.name], this, n);
      }
      return n;
    }
    /**
    Accessor that constructs and returns a new [transaction](https://prosemirror.net/docs/ref/#state.Transaction) from this state.
    */
    get tr() {
      return new Mu(this);
    }
    /**
    Create a new state.
    */
    static create(e) {
      let n = new vo(e.doc ? e.doc.type.schema : e.schema, e.plugins), r = new t(n);
      for (let i = 0; i < n.fields.length; i++)
        r[n.fields[i].name] = n.fields[i].init(e, r);
      return r;
    }
    /**
    Create a new state based on this one, but with an adjusted set
    of active plugins. State fields that exist in both sets of
    plugins are kept unchanged. Those that no longer exist are
    dropped, and those that are new are initialized using their
    [`init`](https://prosemirror.net/docs/ref/#state.StateField.init) method, passing in the new
    configuration object..
    */
    reconfigure(e) {
      let n = new vo(this.schema, e.plugins), r = n.fields, i = new t(n);
      for (let o = 0; o < r.length; o++) {
        let s = r[o].name;
        i[s] = this.hasOwnProperty(s) ? this[s] : r[o].init(e, i);
      }
      return i;
    }
    /**
    Serialize this state to JSON. If you want to serialize the state
    of plugins, pass an object mapping property names to use in the
    resulting JSON object to plugin objects. The argument may also be
    a string or number, in which case it is ignored, to support the
    way `JSON.stringify` calls `toString` methods.
    */
    toJSON(e) {
      let n = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
      if (this.storedMarks && (n.storedMarks = this.storedMarks.map((r) => r.toJSON())), e && typeof e == "object")
        for (let r in e) {
          if (r == "doc" || r == "selection")
            throw new RangeError("The JSON fields `doc` and `selection` are reserved");
          let i = e[r], o = i.spec.state;
          o && o.toJSON && (n[r] = o.toJSON.call(i, this[i.key]));
        }
      return n;
    }
    /**
    Deserialize a JSON representation of a state. `config` should
    have at least a `schema` field, and should contain array of
    plugins to initialize the state with. `pluginFields` can be used
    to deserialize the state of plugins, by associating plugin
    instances with the property names they use in the JSON object.
    */
    static fromJSON(e, n, r) {
      if (!n)
        throw new RangeError("Invalid input for EditorState.fromJSON");
      if (!e.schema)
        throw new RangeError("Required config field 'schema' missing");
      let i = new vo(e.schema, e.plugins), o = new t(i);
      return i.fields.forEach((s) => {
        if (s.name == "doc")
          o.doc = We.fromJSON(e.schema, n.doc);
        else if (s.name == "selection")
          o.selection = _.fromJSON(o.doc, n.selection);
        else if (s.name == "storedMarks")
          n.storedMarks && (o.storedMarks = n.storedMarks.map(e.schema.markFromJSON));
        else {
          if (r)
            for (let l in r) {
              let a = r[l], u = a.spec.state;
              if (a.key == s.name && u && u.fromJSON && Object.prototype.hasOwnProperty.call(n, l)) {
                o[s.name] = u.fromJSON.call(a, e, n[l], o);
                return;
              }
            }
          o[s.name] = s.init(e, o);
        }
      }), o;
    }
  };
  function hm(t, e, n) {
    for (let r in t) {
      let i = t[r];
      i instanceof Function ? i = i.bind(e) : r == "handleDOMEvents" && (i = hm(i, e, {})), n[r] = i;
    }
    return n;
  }
  var te = class {
    /**
    Create a plugin.
    */
    constructor(e) {
      this.spec = e, this.props = {}, e.props && hm(e.props, this, this.props), this.key = e.key ? e.key.key : pm("plugin");
    }
    /**
    Extract the plugin's state field from an editor state.
    */
    getState(e) {
      return e[this.key];
    }
  }, Cu = /* @__PURE__ */ Object.create(null);
  function pm(t) {
    return t in Cu ? t + "$" + ++Cu[t] : (Cu[t] = 0, t + "$");
  }
  var ne = class {
    /**
    Create a plugin key.
    */
    constructor(e = "key") {
      this.key = pm(e);
    }
    /**
    Get the active plugin with this key, if any, from an editor
    state.
    */
    get(e) {
      return e.config.pluginsByKey[this.key];
    }
    /**
    Get the plugin's state from an editor state.
    */
    getState(e) {
      return e[this.key];
    }
  };

  // node_modules/prosemirror-commands/dist/index.js
  var kl = (t, e) => t.selection.empty ? !1 : (e && e(t.tr.deleteSelection().scrollIntoView()), !0);
  function mm(t, e) {
    let { $cursor: n } = t.selection;
    return !n || (e ? !e.endOfTextblock("backward", t) : n.parentOffset > 0) ? null : n;
  }
  var Iu = (t, e, n) => {
    let r = mm(t, n);
    if (!r)
      return !1;
    let i = Au(r);
    if (!i) {
      let s = r.blockRange(), l = s && Yr(s);
      return l == null ? !1 : (e && e(t.tr.lift(s, l).scrollIntoView()), !0);
    }
    let o = i.nodeBefore;
    if (km(t, i, e, -1))
      return !0;
    if (r.parent.content.size == 0 && (ei(o, "end") || H.isSelectable(o)))
      for (let s = r.depth; ; s--) {
        let l = Ao(t.doc, r.before(s), r.after(s), E.empty);
        if (l && l.slice.size < l.to - l.from) {
          if (e) {
            let a = t.tr.step(l);
            a.setSelection(ei(o, "end") ? _.findFrom(a.doc.resolve(a.mapping.map(i.pos, -1)), -1) : H.create(a.doc, i.pos - o.nodeSize)), e(a.scrollIntoView());
          }
          return !0;
        }
        if (s == 1 || r.node(s - 1).childCount > 1)
          break;
      }
    return o.isAtom && i.depth == r.depth - 1 ? (e && e(t.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
  }, gm = (t, e, n) => {
    let r = mm(t, n);
    if (!r)
      return !1;
    let i = Au(r);
    return i ? g1(t, i, e) : !1;
  };
  function g1(t, e, n) {
    let r = e.nodeBefore, i = r, o = e.pos - 1;
    for (; !i.isTextblock; o--) {
      if (i.type.spec.isolating)
        return !1;
      let c = i.lastChild;
      if (!c)
        return !1;
      i = c;
    }
    let s = e.nodeAfter, l = s, a = e.pos + 1;
    for (; !l.isTextblock; a++) {
      if (l.type.spec.isolating)
        return !1;
      let c = l.firstChild;
      if (!c)
        return !1;
      l = c;
    }
    let u = Ao(t.doc, o, a, E.empty);
    if (!u || u.from != o || u instanceof Se && u.slice.size >= a - o)
      return !1;
    if (n) {
      let c = t.tr.step(u);
      c.setSelection(j.create(c.doc, o)), n(c.scrollIntoView());
    }
    return !0;
  }
  function ei(t, e, n = !1) {
    for (let r = t; r; r = e == "start" ? r.firstChild : r.lastChild) {
      if (r.isTextblock)
        return !0;
      if (n && r.childCount != 1)
        return !1;
    }
    return !1;
  }
  var Tu = (t, e, n) => {
    let { $head: r, empty: i } = t.selection, o = r;
    if (!i)
      return !1;
    if (r.parent.isTextblock) {
      if (n ? !n.endOfTextblock("backward", t) : r.parentOffset > 0)
        return !1;
      o = Au(r);
    }
    let s = o && o.nodeBefore;
    return !s || !H.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(H.create(t.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
  };
  function Au(t) {
    if (!t.parent.type.spec.isolating)
      for (let e = t.depth - 1; e >= 0; e--) {
        if (t.index(e) > 0)
          return t.doc.resolve(t.before(e + 1));
        if (t.node(e).type.spec.isolating)
          break;
      }
    return null;
  }
  function y1(t, e) {
    let { $cursor: n } = t.selection;
    return !n || (e ? !e.endOfTextblock("forward", t) : n.parentOffset < n.parent.content.size) ? null : n;
  }
  var k1 = (t, e, n) => {
    let r = y1(t, n);
    if (!r)
      return !1;
    let i = ym(r);
    if (!i)
      return !1;
    let o = i.nodeAfter;
    if (km(t, i, e, 1))
      return !0;
    if (r.parent.content.size == 0 && (ei(o, "start") || H.isSelectable(o))) {
      let s = Ao(t.doc, r.before(), r.after(), E.empty);
      if (s && s.slice.size < s.to - s.from) {
        if (e) {
          let l = t.tr.step(s);
          l.setSelection(ei(o, "start") ? _.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : H.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
        }
        return !0;
      }
    }
    return o.isAtom && i.depth == r.depth - 1 ? (e && e(t.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
  }, x1 = (t, e, n) => {
    let { $head: r, empty: i } = t.selection, o = r;
    if (!i)
      return !1;
    if (r.parent.isTextblock) {
      if (n ? !n.endOfTextblock("forward", t) : r.parentOffset < r.parent.content.size)
        return !1;
      o = ym(r);
    }
    let s = o && o.nodeAfter;
    return !s || !H.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(H.create(t.doc, o.pos)).scrollIntoView()), !0);
  };
  function ym(t) {
    if (!t.parent.type.spec.isolating)
      for (let e = t.depth - 1; e >= 0; e--) {
        let n = t.node(e);
        if (t.index(e) + 1 < n.childCount)
          return t.doc.resolve(t.after(e + 1));
        if (n.type.spec.isolating)
          break;
      }
    return null;
  }
  var b1 = (t, e) => {
    let { $head: n, $anchor: r } = t.selection;
    return !n.parent.type.spec.code || !n.sameParent(r) ? !1 : (e && e(t.tr.insertText(`
`).scrollIntoView()), !0);
  };
  function vu(t) {
    for (let e = 0; e < t.edgeCount; e++) {
      let { type: n } = t.edge(e);
      if (n.isTextblock && !n.hasRequiredAttrs())
        return n;
    }
    return null;
  }
  var w1 = (t, e) => {
    let { $head: n, $anchor: r } = t.selection;
    if (!n.parent.type.spec.code || !n.sameParent(r))
      return !1;
    let i = n.node(-1), o = n.indexAfter(-1), s = vu(i.contentMatchAt(o));
    if (!s || !i.canReplaceWith(o, o, s))
      return !1;
    if (e) {
      let l = n.after(), a = t.tr.replaceWith(l, l, s.createAndFill());
      a.setSelection(_.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
    }
    return !0;
  }, C1 = (t, e) => {
    let n = t.selection, { $from: r, $to: i } = n;
    if (n instanceof nt || r.parent.inlineContent || i.parent.inlineContent)
      return !1;
    let o = vu(i.parent.contentMatchAt(i.indexAfter()));
    if (!o || !o.isTextblock)
      return !1;
    if (e) {
      let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = t.tr.insert(s, o.createAndFill());
      l.setSelection(j.create(l.doc, s + 1)), e(l.scrollIntoView());
    }
    return !0;
  }, S1 = (t, e) => {
    let { $cursor: n } = t.selection;
    if (!n || n.parent.content.size)
      return !1;
    if (n.depth > 1 && n.after() != n.end(-1)) {
      let o = n.before();
      if (Qn(t.doc, o))
        return e && e(t.tr.split(o).scrollIntoView()), !0;
    }
    let r = n.blockRange(), i = r && Yr(r);
    return i == null ? !1 : (e && e(t.tr.lift(r, i).scrollIntoView()), !0);
  };
  function M1(t) {
    return (e, n) => {
      if (e.selection instanceof H && e.selection.node.isBlock) {
        let { $from: p } = e.selection;
        return !p.parentOffset || !Qn(e.doc, p.pos) ? !1 : (n && n(e.tr.split(p.pos).scrollIntoView()), !0);
      }
      if (!e.selection.$from.depth)
        return !1;
      let r = e.tr;
      !e.selection.empty && (e.selection instanceof j || e.selection instanceof nt) && r.deleteSelection();
      let { $from: i } = r.selection, o = r.steps.length, s = [], l, a, u = !1, c = !1;
      for (let p = i.depth; ; p--)
        if (i.node(p).isBlock) {
          u = i.end(p) == i.pos + (i.depth - p), c = i.start(p) == i.pos - (i.depth - p), a = vu(i.node(p - 1).contentMatchAt(i.indexAfter(p - 1)));
          let m = t && t(i.parent, u, i);
          s.unshift(m || (u && a ? { type: a } : null)), l = p;
          break;
        } else {
          if (p == 1)
            return !1;
          s.unshift(null);
        }
      let f = i.pos, h = Qn(r.doc, f, s.length, s);
      if (h || (s[0] = a ? { type: a } : null, h = Qn(r.doc, f, s.length, s)), !h)
        return !1;
      if (r.split(f, s.length, s), !u && c && i.node(l).type != a) {
        let p = r.mapping.slice(o), d = p.map(i.before(l)), m = r.doc.resolve(d);
        a && i.node(l - 1).canReplaceWith(m.index(), m.index() + 1, a) && r.setNodeMarkup(p.map(i.before(l)), a);
      }
      return n && n(r.scrollIntoView()), !0;
    };
  }
  var N1 = M1();
  var I1 = (t, e) => (e && e(t.tr.setSelection(new nt(t.doc))), !0);
  function T1(t, e, n) {
    let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
    return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (n && n(t.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Yn(t.doc, e.pos)) ? !1 : (n && n(t.tr.join(e.pos).scrollIntoView()), !0);
  }
  function km(t, e, n, r) {
    let i = e.nodeBefore, o = e.nodeAfter, s, l, a = i.type.spec.isolating || o.type.spec.isolating;
    if (!a && T1(t, e, n))
      return !0;
    let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
    if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
      if (n) {
        let p = e.pos + o.nodeSize, d = A.empty;
        for (let g = s.length - 1; g >= 0; g--)
          d = A.from(s[g].create(null, d));
        d = A.from(i.copy(d));
        let m = t.tr.step(new Me(e.pos - 1, p, e.pos, p, new E(d, 1, 0), s.length, !0)), y = m.doc.resolve(p + 2 * s.length);
        y.nodeAfter && y.nodeAfter.type == i.type && Yn(m.doc, y.pos) && m.join(y.pos), n(m.scrollIntoView());
      }
      return !0;
    }
    let c = o.type.spec.isolating || r > 0 && a ? null : _.findFrom(e, 1), f = c && c.$from.blockRange(c.$to), h = f && Yr(f);
    if (h != null && h >= e.depth)
      return n && n(t.tr.lift(f, h).scrollIntoView()), !0;
    if (u && ei(o, "start", !0) && ei(i, "end")) {
      let p = i, d = [];
      for (; d.push(p), !p.isTextblock; )
        p = p.lastChild;
      let m = o, y = 1;
      for (; !m.isTextblock; m = m.firstChild)
        y++;
      if (p.canReplace(p.childCount, p.childCount, m.content)) {
        if (n) {
          let g = A.empty;
          for (let w = d.length - 1; w >= 0; w--)
            g = A.from(d[w].copy(g));
          let M = t.tr.step(new Me(e.pos - d.length, e.pos + o.nodeSize, e.pos + y, e.pos + o.nodeSize - y, new E(g, d.length, 0), 0, !0));
          n(M.scrollIntoView());
        }
        return !0;
      }
    }
    return !1;
  }
  function xm(t) {
    return function(e, n) {
      let r = e.selection, i = t < 0 ? r.$from : r.$to, o = i.depth;
      for (; i.node(o).isInline; ) {
        if (!o)
          return !1;
        o--;
      }
      return i.node(o).isTextblock ? (n && n(e.tr.setSelection(j.create(e.doc, t < 0 ? i.start(o) : i.end(o)))), !0) : !1;
    };
  }
  var A1 = xm(-1), v1 = xm(1);
  function xl(t, e = null) {
    return function(n, r) {
      let { $from: i, $to: o } = n.selection, s = i.blockRange(o), l = s && Gn(s, t, e);
      return l ? (r && r(n.tr.wrap(s, l).scrollIntoView()), !0) : !1;
    };
  }
  function ti(t, e = null) {
    return function(n, r) {
      let i = !1;
      for (let o = 0; o < n.selection.ranges.length && !i; o++) {
        let { $from: { pos: s }, $to: { pos: l } } = n.selection.ranges[o];
        n.doc.nodesBetween(s, l, (a, u) => {
          if (i)
            return !1;
          if (!(!a.isTextblock || a.hasMarkup(t, e)))
            if (a.type == t)
              i = !0;
            else {
              let c = n.doc.resolve(u), f = c.index();
              i = c.parent.canReplaceWith(f, f + 1, t);
            }
        });
      }
      if (!i)
        return !1;
      if (r) {
        let o = n.tr;
        for (let s = 0; s < n.selection.ranges.length; s++) {
          let { $from: { pos: l }, $to: { pos: a } } = n.selection.ranges[s];
          o.setBlockType(l, a, t, e);
        }
        r(o.scrollIntoView());
      }
      return !0;
    };
  }
  function E1(t, e, n, r) {
    for (let i = 0; i < e.length; i++) {
      let { $from: o, $to: s } = e[i], l = o.depth == 0 ? t.inlineContent && t.type.allowsMarkType(n) : !1;
      if (t.nodesBetween(o.pos, s.pos, (a, u) => {
        if (l || !r && a.isAtom && a.isInline && u >= o.pos && u + a.nodeSize <= s.pos)
          return !1;
        l = a.inlineContent && a.type.allowsMarkType(n);
      }), l)
        return !0;
    }
    return !1;
  }
  function O1(t) {
    let e = [];
    for (let n = 0; n < t.length; n++) {
      let { $from: r, $to: i } = t[n];
      r.doc.nodesBetween(r.pos, i.pos, (o, s) => {
        if (o.isAtom && o.content.size && o.isInline && s >= r.pos && s + o.nodeSize <= i.pos)
          return s + 1 > r.pos && e.push(new Sn(r, r.doc.resolve(s + 1))), r = r.doc.resolve(s + 1 + o.content.size), !1;
      }), r.pos < i.pos && e.push(new Sn(r, i));
    }
    return e;
  }
  function ni(t, e = null, n) {
    let r = (n && n.removeWhenPresent) !== !1, i = (n && n.enterInlineAtoms) !== !1, o = !(n && n.includeWhitespace);
    return function(s, l) {
      let { empty: a, $cursor: u, ranges: c } = s.selection;
      if (a && !u || !E1(s.doc, c, t, i))
        return !1;
      if (l)
        if (u)
          t.isInSet(s.storedMarks || u.marks()) ? l(s.tr.removeStoredMark(t)) : l(s.tr.addStoredMark(t.create(e)));
        else {
          let f, h = s.tr;
          i || (c = O1(c)), r ? f = !c.some((p) => s.doc.rangeHasMark(p.$from.pos, p.$to.pos, t)) : f = !c.every((p) => {
            let d = !1;
            return h.doc.nodesBetween(p.$from.pos, p.$to.pos, (m, y, g) => {
              if (d)
                return !1;
              d = !t.isInSet(m.marks) && !!g && g.type.allowsMarkType(t) && !(m.isText && /^\s*$/.test(m.textBetween(Math.max(0, p.$from.pos - y), Math.min(m.nodeSize, p.$to.pos - y))));
            }), !d;
          });
          for (let p = 0; p < c.length; p++) {
            let { $from: d, $to: m } = c[p];
            if (!f)
              h.removeMark(d.pos, m.pos, t);
            else {
              let y = d.pos, g = m.pos, M = d.nodeAfter, w = m.nodeBefore, T = o && M && M.isText ? /^\s*/.exec(M.text)[0].length : 0, R = o && w && w.isText ? /\s*$/.exec(w.text)[0].length : 0;
              y + T < g && (y += T, g -= R), h.addMark(y, g, t.create(e));
            }
          }
          l(h.scrollIntoView());
        }
      return !0;
    };
  }
  function Zn(...t) {
    return function(e, n, r) {
      for (let i = 0; i < t.length; i++)
        if (t[i](e, n, r))
          return !0;
      return !1;
    };
  }
  var Nu = Zn(kl, Iu, Tu), dm = Zn(kl, k1, x1), Qt = {
    Enter: Zn(b1, C1, S1, N1),
    "Mod-Enter": w1,
    Backspace: Nu,
    "Mod-Backspace": Nu,
    "Shift-Backspace": Nu,
    Delete: dm,
    "Mod-Delete": dm,
    "Mod-a": I1
  }, bm = {
    "Ctrl-h": Qt.Backspace,
    "Alt-Backspace": Qt["Mod-Backspace"],
    "Ctrl-d": Qt.Delete,
    "Ctrl-Alt-Backspace": Qt["Mod-Delete"],
    "Alt-Delete": Qt["Mod-Delete"],
    "Alt-d": Qt["Mod-Delete"],
    "Ctrl-a": A1,
    "Ctrl-e": v1
  };
  for (let t in Qt)
    bm[t] = Qt[t];
  var R1 = typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform ? os.platform() == "darwin" : !1, wm = R1 ? bm : Qt;

  // node_modules/prosemirror-inputrules/dist/index.js
  var we = class {
    /**
    Create an input rule. The rule applies when the user typed
    something and the text directly in front of the cursor matches
    `match`, which should end with `$`.
    
    The `handler` can be a string, in which case the matched text, or
    the first matched group in the regexp, is replaced by that
    string.
    
    Or a it can be a function, which will be called with the match
    array produced by
    [`RegExp.exec`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec),
    as well as the start and end of the matched range and the text
    that was typed to trigger the rule (which won't be in the
    document yet), and which can return a
    [transaction](https://prosemirror.net/docs/ref/#state.Transaction) that describes the rule's
    effect or null to indicate the input was not handled.
    */
    constructor(e, n, r = {}) {
      this.match = e, this.match = e, this.handler = typeof n == "string" ? D1(n) : n, this.undoable = r.undoable !== !1, this.inCode = r.inCode || !1, this.inCodeMark = r.inCodeMark !== !1;
    }
  };
  function D1(t) {
    return function(e, n, r, i) {
      let o = t;
      if (n[1]) {
        let s = n[0].lastIndexOf(n[1]);
        o += n[0].slice(s + n[1].length), r += s;
        let l = r - i;
        l > 0 && (o = n[0].slice(s - l, s) + o, r = i);
      }
      return e.tr.insertText(o, r, i);
    };
  }
  var Cm = (t, e) => {
    let n = t.plugins;
    for (let r = 0; r < n.length; r++) {
      let i = n[r], o;
      if (i.spec.isInputRules && (o = i.getState(t))) {
        if (e) {
          let s = t.tr, l = o.transform;
          for (let a = l.steps.length - 1; a >= 0; a--)
            s.step(l.steps[a].invert(l.docs[a]));
          if (o.text) {
            let a = s.doc.resolve(o.from).marks();
            s.replaceWith(o.from, o.to, t.schema.text(o.text, a));
          } else
            s.delete(o.from, o.to);
          e(s);
        }
        return !0;
      }
    }
    return !1;
  }, sL = new we(/--$/, "\u2014", { inCodeMark: !1 }), lL = new we(/\.\.\.$/, "\u2026", { inCodeMark: !1 }), aL = new we(/(?:^|[\s\{\[\(\<'"\u2018\u201C])(")$/, "\u201C", { inCodeMark: !1 }), uL = new we(/"$/, "\u201D", { inCodeMark: !1 }), cL = new we(/(?:^|[\s\{\[\(\<'"\u2018\u201C])(')$/, "\u2018", { inCodeMark: !1 }), fL = new we(/'$/, "\u2019", { inCodeMark: !1 });
  function bl(t, e, n, r) {
    let i, o;
    return e instanceof Ot ? o = e : (i = e, o = e.nodeType, n = e.getAttrs, r = e.joinPredicate), new we(t, (s, l, a, u) => {
      let c = n instanceof Function ? n(l) : n, f = s.tr.delete(a, u), h = f.doc.resolve(a), p = h.blockRange(), d = p && Gn(p, o, c);
      if (!d)
        return null;
      f.wrap(p, d);
      let m = f.doc.resolve(a - 1).nodeBefore;
      return m && m.type == o && Yn(f.doc, a - 1) && (!r || r(l, m)) && f.join(a - 1), f;
    }, i);
  }
  function Eu(t, e, n) {
    let r, i;
    return e instanceof Ot ? i = e : (r = e, i = e.nodeType, n = e.getAttrs), new we(t, (o, s, l, a) => {
      let u = o.doc.resolve(l), c = n instanceof Function ? n(s) : n;
      return u.node(-1).canReplaceWith(u.index(-1), u.indexAfter(-1), i) ? o.tr.delete(l, a).setBlockType(l, l, i, c) : null;
    }, r);
  }

  // node_modules/@milkdown/prose/lib/index.js
  var Mn = typeof navigator < "u" ? navigator : null, Sm = typeof document < "u" ? document : null, Nn = Mn && Mn.userAgent || "", Ru = /Edge\/(\d+)/.exec(Nn), Nm = /MSIE \d/.exec(Nn), Du = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Nn), Lu = !!(Nm || Du || Ru), yL = Nm ? document.documentMode : Du ? +Du[1] : Ru ? +Ru[1] : 0, P1 = !Lu && /gecko\/(\d+)/i.test(Nn), kL = P1 && +(/Firefox\/(\d+)/.exec(Nn) || [0, 0])[1], Pu = !Lu && /Chrome\/(\d+)/.exec(Nn), L1 = !!Pu, xL = Pu ? +Pu[1] : 0, z1 = !Lu && !!Mn && /Apple Computer/.test(Mn.vendor), B1 = z1 && (/Mobile\/\w+/.test(Nn) || !!Mn && Mn.maxTouchPoints > 2), bL = B1 || (Mn ? /Mac/.test(Mn.platform) : !1), F1 = /Android \d/.test(Nn), _1 = !!Sm && "webkitFontSmoothing" in Sm.documentElement.style, wL = _1 ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
  function Ou(t, e, n, r, i, o) {
    if (t.composing) return !1;
    let s = t.state, l = s.doc.resolve(e);
    if (l.parent.type.spec.code) return !1;
    let a = l.parent.textBetween(
      Math.max(0, l.parentOffset - 500),
      l.parentOffset,
      void 0,
      "\uFFFC"
    ) + r;
    for (let u of i) {
      let c = u, f = c.match.exec(a), h = f && f[0] && c.handler(s, f, e - (f[0].length - r.length), n);
      if (h)
        return c.undoable !== !1 && h.setMeta(o, { transform: h, from: e, to: n, text: r }), t.dispatch(h), !0;
    }
    return !1;
  }
  var $1 = new ne("MILKDOWN_CUSTOM_INPUTRULES");
  function Im({ rules: t }) {
    let e = new te({
      key: $1,
      isInputRules: !0,
      state: {
        init() {
          return null;
        },
        apply(n, r) {
          let i = n.getMeta(this);
          return i || (n.selectionSet || n.docChanged ? null : r);
        }
      },
      props: {
        handleTextInput(n, r, i, o) {
          return Ou(n, r, i, o, t, e);
        },
        handleDOMEvents: {
          compositionend: (n) => (setTimeout(() => {
            let { $cursor: r } = n.state.selection;
            r && Ou(n, r.pos, r.pos, "", t, e);
          }), !1),
          keydown: (n, r) => !(F1 && L1 && r.key === "Enter") || n.composing ? !1 : n.someProp(
            "handleKeyDown",
            (i) => i(n, r)
          ) ? (r.preventDefault(), !0) : !1
        },
        handleKeyDown(n, r) {
          if (r.key !== "Enter") return !1;
          let { $cursor: i } = n.state.selection;
          return i ? Ou(n, i.pos, i.pos, `
`, t, e) : !1;
        }
      }
    });
    return e;
  }
  function Tm(t) {
    return t.some((e) => e.type.spec.code);
  }
  function Mm(t, e, n) {
    if (e >= n) return !1;
    let r = !1;
    return t.doc.nodesBetween(e, n, (i) => (i.isInline && Tm(i.marks) && (r = !0), !r)), r;
  }
  function V1(t, e) {
    var n;
    return Tm((n = t.storedMarks) != null ? n : t.doc.resolve(e).marks());
  }
  function er(t, e, n = {}) {
    return new we(t, (r, i, o, s) => {
      var l, a, u, c;
      let { tr: f } = r, h = i.length, p = i[h - 1], d = i[0], m = [], y, g = {
        group: p,
        fullMatch: d,
        start: o,
        end: s
      }, M = (l = n.updateCaptured) == null ? void 0 : l.call(n, g);
      if (Object.assign(g, M), { group: p, fullMatch: d, start: o, end: s } = g, d === null || p?.trim() === "") return null;
      if (p) {
        let w = d.search(/\S/), T = o + d.indexOf(p), R = T + p.length, C = Mm(
          r,
          o + w,
          T
        ), L = R < s && Mm(r, R, s);
        if (C || L || V1(r, s))
          return null;
        m = (a = f.storedMarks) != null ? a : [], R < s && f.delete(R, s), T > o && f.delete(o + w, T), y = o + w + p.length;
        let P = (u = n.getAttr) == null ? void 0 : u.call(n, i);
        f.addMark(o, y, e.create(P)), f.setStoredMarks(m), (c = n.beforeDispatch) == null || c.call(n, { match: i, start: o, end: s, tr: f });
      }
      return f;
    });
  }
  function zu(t) {
    return Object.assign(Object.create(t), t).setTime(Date.now());
  }
  function j1(t, e) {
    return Array.isArray(t) && t.includes(e.type) || e.type === t;
  }
  function wl(t) {
    if (t.content.childCount === 1) {
      let e = t.content.firstChild;
      if (e?.type.name === "text" && e.marks.length === 0) return e;
      if (e?.type.name === "paragraph" && e.childCount === 1) {
        let n = e.firstChild;
        if (n?.type.name === "text" && n.marks.length === 0) return n;
      }
    }
    return !1;
  }
  function H1(t) {
    return (e) => {
      for (let n = e.depth; n > 0; n -= 1) {
        let r = e.node(n);
        if (t(r)) {
          let i = e.before(n), o = e.after(n);
          return {
            from: i,
            to: o,
            node: r
          };
        }
      }
    };
  }
  function Am(t, e) {
    return H1((n) => n.type === e)(t);
  }
  function vm(t, e) {
    let n = e.nodes[t];
    if (!n) throw Ph("node", t);
    return n;
  }
  function Em(t) {
    return (e) => {
      for (let n = e.depth; n > 0; n--) {
        let r = e.node(n);
        if (t(r))
          return {
            pos: e.before(n),
            start: e.start(n),
            depth: n,
            node: r
          };
      }
    };
  }
  function Om(t, e) {
    if (!(t instanceof H)) return;
    let { node: n, $from: r } = t;
    if (j1(e, n))
      return {
        node: n,
        pos: r.pos,
        start: r.start(r.depth),
        depth: r.depth
      };
  }
  var Rm = (t, e) => {
    let { selection: n, doc: r } = t;
    if (n instanceof H)
      return {
        hasNode: n.node.type === e,
        pos: n.from,
        target: n.node
      };
    let { from: i, to: o } = n, s = !1, l = -1, a = null;
    return r.nodesBetween(i, o, (u, c) => a ? !1 : u.type === e ? (s = !0, l = c, a = u, !1) : !0), {
      hasNode: s,
      pos: l,
      target: a
    };
  };

  // node_modules/w3c-keyname/index.js
  var Yt = {
    8: "Backspace",
    9: "Tab",
    10: "Enter",
    12: "NumLock",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    44: "PrintScreen",
    45: "Insert",
    46: "Delete",
    59: ";",
    61: "=",
    91: "Meta",
    92: "Meta",
    106: "*",
    107: "+",
    108: ",",
    109: "-",
    110: ".",
    111: "/",
    144: "NumLock",
    145: "ScrollLock",
    160: "Shift",
    161: "Shift",
    162: "Control",
    163: "Control",
    164: "Alt",
    165: "Alt",
    173: "-",
    186: ";",
    187: "=",
    188: ",",
    189: "-",
    190: ".",
    191: "/",
    192: "`",
    219: "[",
    220: "\\",
    221: "]",
    222: "'"
  }, Sl = {
    48: ")",
    49: "!",
    50: "@",
    51: "#",
    52: "$",
    53: "%",
    54: "^",
    55: "&",
    56: "*",
    57: "(",
    59: ":",
    61: "+",
    173: "_",
    186: ":",
    187: "+",
    188: "<",
    189: "_",
    190: ">",
    191: "?",
    192: "~",
    219: "{",
    220: "|",
    221: "}",
    222: '"'
  }, W1 = typeof navigator < "u" && /Mac/.test(navigator.platform), q1 = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
  for (de = 0; de < 10; de++) Yt[48 + de] = Yt[96 + de] = String(de);
  var de;
  for (de = 1; de <= 24; de++) Yt[de + 111] = "F" + de;
  var de;
  for (de = 65; de <= 90; de++)
    Yt[de] = String.fromCharCode(de + 32), Sl[de] = String.fromCharCode(de);
  var de;
  for (Cl in Yt) Sl.hasOwnProperty(Cl) || (Sl[Cl] = Yt[Cl]);
  var Cl;
  function Dm(t) {
    var e = W1 && t.metaKey && t.shiftKey && !t.ctrlKey && !t.altKey || q1 && t.shiftKey && t.key && t.key.length == 1 || t.key == "Unidentified", n = !e && t.key || (t.shiftKey ? Sl : Yt)[t.keyCode] || t.key || "Unidentified";
    return n == "Esc" && (n = "Escape"), n == "Del" && (n = "Delete"), n == "Left" && (n = "ArrowLeft"), n == "Up" && (n = "ArrowUp"), n == "Right" && (n = "ArrowRight"), n == "Down" && (n = "ArrowDown"), n;
  }

  // node_modules/prosemirror-keymap/dist/index.js
  var K1 = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), J1 = typeof navigator < "u" && /Win/.test(navigator.platform);
  function U1(t) {
    let e = t.split(/-(?!$)/), n = e[e.length - 1];
    n == "Space" && (n = " ");
    let r, i, o, s;
    for (let l = 0; l < e.length - 1; l++) {
      let a = e[l];
      if (/^(cmd|meta|m)$/i.test(a))
        s = !0;
      else if (/^a(lt)?$/i.test(a))
        r = !0;
      else if (/^(c|ctrl|control)$/i.test(a))
        i = !0;
      else if (/^s(hift)?$/i.test(a))
        o = !0;
      else if (/^mod$/i.test(a))
        K1 ? s = !0 : i = !0;
      else
        throw new Error("Unrecognized modifier name: " + a);
    }
    return r && (n = "Alt-" + n), i && (n = "Ctrl-" + n), s && (n = "Meta-" + n), o && (n = "Shift-" + n), n;
  }
  function G1(t) {
    let e = /* @__PURE__ */ Object.create(null);
    for (let n in t)
      e[U1(n)] = t[n];
    return e;
  }
  function Bu(t, e, n = !0) {
    return e.altKey && (t = "Alt-" + t), e.ctrlKey && (t = "Ctrl-" + t), e.metaKey && (t = "Meta-" + t), n && e.shiftKey && (t = "Shift-" + t), t;
  }
  function Pm(t) {
    return new te({ props: { handleKeyDown: Fu(t) } });
  }
  function Fu(t) {
    let e = G1(t);
    return function(n, r) {
      let i = Dm(r), o, s = e[Bu(i, r)];
      if (s && s(n.state, n.dispatch, n))
        return !0;
      if (i.length == 1 && i != " ") {
        if (r.shiftKey) {
          let l = e[Bu(i, r, !1)];
          if (l && l(n.state, n.dispatch, n))
            return !0;
        }
        if ((r.altKey || r.metaKey || r.ctrlKey) && // Ctrl-Alt may be used for AltGr on Windows
        !(J1 && r.ctrlKey && r.altKey) && (o = Yt[r.keyCode]) && o != i) {
          let l = e[Bu(o, r)];
          if (l && l(n.state, n.dispatch, n))
            return !0;
        }
      }
      return !1;
    };
  }

  // node_modules/@milkdown/transformer/lib/index.js
  var zm = class {
  }, Bm = class {
    constructor() {
      this.elements = [], this.size = () => this.elements.length, this.top = () => this.elements.at(-1), this.push = (t) => {
        this.top()?.push(t);
      }, this.open = (t) => {
        this.elements.push(t);
      }, this.close = () => {
        let t = this.elements.pop();
        if (!t) throw xa();
        return t;
      };
    }
  }, Q1 = class Fm extends zm {
    constructor(e, n, r) {
      super(), this.type = e, this.content = n, this.attrs = r;
    }
    push(e, ...n) {
      this.content.push(e, ...n);
    }
    pop() {
      return this.content.pop();
    }
    static create(e, n, r) {
      return new Fm(e, n, r);
    }
  }, bt, ri, Eo, Oo, Ro, ii, oi, nr, _m = (nr = class extends Bm {
    constructor(n) {
      super();
      z(this, bt);
      z(this, ri);
      z(this, Eo);
      z(this, Oo);
      z(this, Ro);
      z(this, ii);
      z(this, oi);
      v(this, bt, Z.none), v(this, ri, (r) => r.isText), v(this, Eo, (r, i) => {
        if (b(this, ri).call(this, r) && b(this, ri).call(this, i) && Z.sameSet(r.marks, i.marks)) return this.schema.text(r.text + i.text, r.marks);
      }), v(this, Oo, (r) => {
        let i = Object.values({
          ...this.schema.nodes,
          ...this.schema.marks
        }).find((o) => o.spec.parseMarkdown.match(r));
        if (!i) throw Rh(r);
        return i;
      }), v(this, Ro, (r) => {
        let i = b(this, Oo).call(this, r);
        i.spec.parseMarkdown.runner(this, r, i);
      }), this.injectRoot = (r, i, o) => (this.openNode(i, o), this.next(r.children), this), this.openNode = (r, i) => (this.open(Q1.create(r, [], i)), this), v(this, ii, () => {
        v(this, bt, Z.none);
        let r = this.close();
        return b(this, oi).call(this, r.type, r.attrs, r.content);
      }), this.closeNode = () => {
        try {
          b(this, ii).call(this);
        } catch (r) {
          console.error(r);
        }
        return this;
      }, v(this, oi, (r, i, o) => {
        let s = r.createAndFill(i, o, b(this, bt));
        if (!s) throw Oh(r, i, o);
        return this.push(s), s;
      }), this.addNode = (r, i, o) => {
        try {
          b(this, oi).call(this, r, i, o);
        } catch (s) {
          console.error(s);
        }
        return this;
      }, this.openMark = (r, i) => {
        let o = r.create(i);
        return v(this, bt, o.addToSet(b(this, bt))), this;
      }, this.closeMark = (r) => (v(this, bt, r.removeFromSet(b(this, bt))), this), this.addText = (r) => {
        try {
          let i = this.top();
          if (!i) throw xa();
          let o = i.pop(), s = this.schema.text(r, b(this, bt));
          if (!o)
            return i.push(s), this;
          let l = b(this, Eo).call(this, o, s);
          return l ? (i.push(l), this) : (i.push(o, s), this);
        } catch (i) {
          return console.error(i), this;
        }
      }, this.build = () => {
        let r;
        do
          r = b(this, ii).call(this);
        while (this.size());
        return r;
      }, this.next = (r = []) => ([r].flat().forEach((i) => b(this, Ro).call(this, i)), this), this.toDoc = () => this.build(), this.run = (r, i) => {
        let o = r.runSync(r.parse(i), i);
        return this.next(o), this;
      }, this.schema = n;
    }
  }, bt = new WeakMap(), ri = new WeakMap(), Eo = new WeakMap(), Oo = new WeakMap(), Ro = new WeakMap(), ii = new WeakMap(), oi = new WeakMap(), nr.create = (n, r) => {
    let i = new nr(n);
    return (o) => (i.run(r, o), i.toDoc());
  }, nr), rr, Lm = (rr = class extends zm {
    constructor(e, n, r, i = {}) {
      super(), this.type = e, this.children = n, this.value = r, this.props = i, this.push = (o, ...s) => {
        this.children || (this.children = []), this.children.push(o, ...s);
      }, this.pop = () => this.children?.pop();
    }
  }, rr.create = (e, n, r, i = {}) => new rr(e, n, r, i), rr), Y1 = (t) => Object.prototype.hasOwnProperty.call(t, "size"), ze, si, Do, Po, Lo, zo, li, ai, Bo, Fo, tr, In, _o, ui, ir, $m = (ir = class extends Bm {
    constructor(n) {
      super();
      z(this, ze);
      z(this, si);
      z(this, Do);
      z(this, Po);
      z(this, Lo);
      z(this, zo);
      z(this, li);
      z(this, ai);
      z(this, Bo);
      z(this, Fo);
      z(this, tr);
      z(this, In);
      z(this, _o);
      z(this, ui);
      v(this, ze, []), v(this, si, (r) => {
        let i = Object.values({
          ...this.schema.nodes,
          ...this.schema.marks
        }).find((o) => o.spec.toMarkdown.match(r));
        if (!i) throw Dh(r.type);
        return i;
      }), v(this, Do, (r) => b(this, si).call(this, r).spec.toMarkdown.runner(this, r)), v(this, Po, (r, i) => b(this, si).call(this, r).spec.toMarkdown.runner(this, r, i)), v(this, Lo, (r) => {
        let i = (l) => l.type.spec.priority ?? 50, o = [...r].sort((l, a) => i(l) - i(a)), s = [];
        return b(this, ze).forEach(({ mark: l }) => {
          let a = o.findIndex((u) => u.eq(l));
          a >= 0 && s.push(...o.splice(a, 1));
        }), s.concat(o);
      }), v(this, zo, (r) => {
        let i = r?.marks, o = 0;
        for (; o < b(this, ze).length; ) {
          let { mark: s, spanning: l } = b(this, ze)[o];
          if (l && i?.some((a) => a.eq(s))) o++;
          else break;
        }
        for (let s = b(this, ze).length - 1; s >= o; s--) b(this, ui).call(this, b(this, ze)[s].mark);
      }), v(this, li, (r, i) => {
        b(this, Lo).call(this, r.marks).every((o) => !b(this, Po).call(this, o, r)) && b(this, Do).call(this, r), b(this, zo).call(this, i);
      }), v(this, ai, (r) => {
        let { children: i } = r;
        return i && (r.children = i.reduce((o, s, l) => {
          if (l === 0) return [s];
          let a = o.at(-1);
          if (a && a.isMark && s.isMark) {
            let { children: u, ...c } = s, { children: f, ...h } = a;
            if (s.type === a.type && u && f && JSON.stringify(c) === JSON.stringify(h)) {
              let p = {
                ...h,
                children: [...f, ...u]
              };
              return o.slice(0, -1).concat(b(this, ai).call(this, p));
            }
          }
          return o.concat(s);
        }, [])), r;
      }), v(this, Bo, (r) => {
        let i = {
          ...r.props,
          type: r.type
        };
        return r.children && (i.children = r.children), r.value && (i.value = r.value), i;
      }), this.openNode = (r, i, o) => (this.open(Lm.create(r, void 0, i, o)), this), v(this, Fo, (r, i) => {
        let o = "", s = "", l = r.children;
        if (l) {
          let u = l[0], c = l.at(-1);
          if (c && c.type === "text" && c.value.endsWith(" ")) {
            let f = c.value, h = f.trimEnd();
            s = f.slice(h.length), c.value = h;
          }
          if (u && u.type === "text" && u.value.startsWith(" ")) {
            let f = u.value, h = f.trimStart();
            o = f.slice(0, f.length - h.length), u.value = h;
          }
        }
        o.length && b(this, In).call(this, "text", void 0, o);
        let a = i();
        return s.length && b(this, In).call(this, "text", void 0, s), a;
      }), v(this, tr, (r = !1) => {
        let i = this.close(), o = () => b(this, In).call(this, i.type, i.children, i.value, i.props);
        return r ? b(this, Fo).call(this, i, o) : o();
      }), this.closeNode = () => (b(this, tr).call(this), this), v(this, In, (r, i, o, s) => {
        let l = Lm.create(r, i, o, s), a = b(this, ai).call(this, b(this, Bo).call(this, l));
        return this.push(a), a;
      }), this.addNode = (r, i, o, s) => (b(this, In).call(this, r, i, o, s), this), v(this, _o, (r, i, o, s) => b(this, ze).some((l) => l.mark.eq(r)) ? this : (b(this, ze).push({
        mark: r,
        spanning: o == null
      }), this.openNode(i, o, {
        ...s,
        isMark: !0
      }))), v(this, ui, (r) => {
        let i = -1;
        for (let o = b(this, ze).length - 1; o >= 0; o--) if (b(this, ze)[o].mark.eq(r)) {
          i = o;
          break;
        }
        i < 0 || (b(this, ze).splice(i, 1), b(this, tr).call(this, !0));
      }), this.withMark = (r, i, o, s) => (b(this, _o).call(this, r, i, o, s), this), this.closeMark = (r) => (b(this, ui).call(this, r), this), this.build = () => {
        let r = null;
        do
          r = b(this, tr).call(this);
        while (this.size());
        return r.children || (r.children = []), r;
      }, this.next = (r) => Y1(r) ? (r.forEach((i, o, s) => {
        b(this, li).call(this, i, r.maybeChild(s + 1) ?? void 0);
      }), this) : (b(this, li).call(this, r), this), this.toString = (r) => r.stringify(this.build()), this.run = (r) => (v(this, ze, []), this.next(r), this), this.schema = n;
    }
  }, ze = new WeakMap(), si = new WeakMap(), Do = new WeakMap(), Po = new WeakMap(), Lo = new WeakMap(), zo = new WeakMap(), li = new WeakMap(), ai = new WeakMap(), Bo = new WeakMap(), Fo = new WeakMap(), tr = new WeakMap(), In = new WeakMap(), _o = new WeakMap(), ui = new WeakMap(), ir.create = (n, r) => {
    let i = new ir(n);
    return (o) => (i.run(o), i.toString(r));
  }, ir);

  // node_modules/prosemirror-view/dist/index.js
  var Ne = function(t) {
    for (var e = 0; ; e++)
      if (t = t.previousSibling, !t)
        return e;
  };
  function pi(t) {
    let e = t.assignedSlot || t.parentNode;
    return e && e.nodeType == 11 ? e.host : e;
  }
  var Hu = null;
  function Zt(t, e, n) {
    let r = Hu || (Hu = document.createRange());
    return r.setEnd(t, n ?? t.nodeValue.length), r.setStart(t, e || 0), r;
  }
  function X1() {
    Hu = null;
  }
  function Ml(t, e, n, r) {
    return n && (Vm(t, e, n, r, -1) || Vm(t, e, n, r, 1));
  }
  var Z1 = /^(img|br|input|textarea|hr)$/i;
  function Vm(t, e, n, r, i) {
    for (var o; ; ) {
      if (t == n && e == r)
        return !0;
      if (e == (i < 0 ? 0 : Re(t))) {
        let s = t.parentNode;
        if (!s || !$(s) || Xo(t) || Z1.test(t.nodeName) || t.contentEditable == "false")
          return !1;
        e = Ne(t) + (i < 0 ? 0 : 1), t = s;
      } else if ($(t)) {
        let s = t.childNodes[e + (i < 0 ? -1 : 0)];
        if ($(s) && s.contentEditable == "false")
          if (!((o = s.pmViewDesc) === null || o === void 0) && o.ignoreForSelection)
            e += i;
          else
            return !1;
        else
          t = s, e = i < 0 ? Re(t) : 0;
      } else
        return !1;
    }
  }
  function Re(t) {
    return t.nodeType == 3 ? t.nodeValue.length : t.childNodes.length;
  }
  function $(t) {
    return t.nodeType == 1;
  }
  function ge(t) {
    return t.nodeType == 3;
  }
  function di(t, e) {
    return e ? t.contains($(e) ? e : e.parentNode) : !1;
  }
  function eC(t, e) {
    for (; ; ) {
      if (ge(t) && e)
        return t;
      if ($(t) && e > 0) {
        if (t.contentEditable == "false")
          return null;
        t = t.childNodes[e - 1], e = Re(t);
      } else if (t.parentNode && !Xo(t))
        e = Ne(t), t = t.parentNode;
      else
        return null;
    }
  }
  function tC(t, e) {
    for (; ; ) {
      if (ge(t) && e < t.nodeValue.length)
        return t;
      if ($(t) && e < t.childNodes.length) {
        if (t.contentEditable == "false")
          return null;
        t = t.childNodes[e], e = 0;
      } else if (t.parentNode && !Xo(t))
        e = Ne(t) + 1, t = t.parentNode;
      else
        return null;
    }
  }
  function nC(t, e, n) {
    for (let r = e == 0, i = e == Re(t); r || i; ) {
      if (t == n)
        return !0;
      let o = Ne(t);
      if (t = t.parentNode, !t)
        return !1;
      r = r && o == 0, i = i && o == Re(t);
    }
  }
  function Xo(t) {
    let e;
    for (let n = t; n && !(e = n.pmViewDesc); n = n.parentNode)
      ;
    return e && e.node && e.node.isBlock && (e.dom == t || e.contentDOM == t);
  }
  function Dl(t) {
    return t.focusNode && Ml(t.focusNode, t.focusOffset, t.anchorNode, t.anchorOffset);
  }
  function xg(t, e) {
    t.collapse(e.anchorNode, e.anchorOffset), (e.focusNode != e.anchorNode || e.focusOffset != e.anchorOffset) && t.extend(e.focusNode, e.focusOffset);
  }
  function rC(t, e) {
    let n = document.createEvent("Event");
    return n.initEvent("keydown", !0, !0), n.keyCode = t, n.key = n.code = e, n;
  }
  function iC(t) {
    let e = t.activeElement;
    for (; e && e.shadowRoot; )
      e = e.shadowRoot.activeElement;
    return e;
  }
  function oC(t, e, n) {
    if (t.caretPositionFromPoint)
      try {
        let r = t.caretPositionFromPoint(e, n);
        if (r)
          return { node: r.offsetNode, offset: Math.min(Re(r.offsetNode), r.offset) };
      } catch {
      }
    if (t.caretRangeFromPoint) {
      let r = t.caretRangeFromPoint(e, n);
      if (r)
        return { node: r.startContainer, offset: Math.min(Re(r.startContainer), r.startOffset) };
    }
  }
  var Rt = typeof navigator < "u" ? navigator : null, jm = typeof document < "u" ? document : null, mi = Rt && Rt.userAgent || "", wt = /gecko\/(\d+)/i.test(mi) && !/edge?\//i.test(mi);
  wt && +(/Firefox\/(\d+)/.exec(mi) || [0, 0])[1];
  var Wu = /Chrome\/(\d+)/.exec(mi), Be = !!Wu, bg = Wu ? +Wu[1] : 0, Fe = !!Rt && /Apple Computer/.test(Rt.vendor), gi = Fe && (/Mobile\/\w+/.test(mi) || !!Rt && Rt.maxTouchPoints > 2), ft = gi || (Rt ? /Mac/.test(Rt.platform) : !1), wg = Rt ? /Win/.test(Rt.platform) : !1, en = /Android \d/.test(mi), Pl = !!jm && "webkitFontSmoothing" in jm.documentElement.style, sC = Pl ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
  function lC(t) {
    let e = t.defaultView && t.defaultView.visualViewport;
    return e ? {
      left: 0,
      right: e.width,
      top: 0,
      bottom: e.height
    } : {
      left: 0,
      right: t.documentElement.clientWidth,
      top: 0,
      bottom: t.documentElement.clientHeight
    };
  }
  function Xt(t, e) {
    return typeof t == "number" ? t : t[e];
  }
  function aC(t) {
    let e = t.getBoundingClientRect(), n = e.width / t.offsetWidth || 1, r = e.height / t.offsetHeight || 1;
    return {
      left: e.left,
      right: e.left + t.clientWidth * n,
      top: e.top,
      bottom: e.top + t.clientHeight * r
    };
  }
  function Hm(t, e, n) {
    if (!qu(e) && e.left == 0)
      return;
    let r = t.someProp("scrollThreshold") || 0, i = t.someProp("scrollMargin") || 5, o = t.dom.ownerDocument;
    for (let s = n || t.dom; s; ) {
      if (!$(s)) {
        s = pi(s);
        continue;
      }
      let l = s == o.body, a = l ? lC(o) : aC(s), u = 0, c = 0;
      if (e.top < a.top + Xt(r, "top") ? c = -(a.top - e.top + Xt(i, "top")) : e.bottom > a.bottom - Xt(r, "bottom") && (c = e.bottom - e.top > a.bottom - a.top ? e.top + Xt(i, "top") - a.top : e.bottom - a.bottom + Xt(i, "bottom")), e.left < a.left + Xt(r, "left") ? u = -(a.left - e.left + Xt(i, "left")) : e.right > a.right - Xt(r, "right") && (u = e.right - a.right + Xt(i, "right")), u || c)
        if (l)
          o.defaultView.scrollBy(u, c);
        else {
          let h = s.scrollLeft, p = s.scrollTop;
          c && (s.scrollTop += c), u && (s.scrollLeft += u);
          let d = s.scrollLeft - h, m = s.scrollTop - p;
          e = { left: e.left - d, top: e.top - m, right: e.right - d, bottom: e.bottom - m };
        }
      let f = l ? "fixed" : getComputedStyle(s).position;
      if (/^(fixed|sticky)$/.test(f))
        break;
      s = f == "absolute" ? s.offsetParent : pi(s);
    }
  }
  function uC(t) {
    let e = t.dom.getBoundingClientRect(), n = Math.max(0, e.top), r, i;
    for (let o = (e.left + e.right) / 2, s = n + 1; s < Math.min(innerHeight, e.bottom); s += 5) {
      let l = t.root.elementFromPoint(o, s);
      if (!l || l == t.dom || !t.dom.contains(l))
        continue;
      let a = l.getBoundingClientRect();
      if (a.top >= n - 20) {
        r = l, i = a.top;
        break;
      }
    }
    return { refDOM: r, refTop: i, stack: Cg(t.dom) };
  }
  function Cg(t) {
    let e = [], n = t.ownerDocument;
    for (let r = t; r && (e.push({ dom: r, top: r.scrollTop, left: r.scrollLeft }), t != n); r = pi(r))
      ;
    return e;
  }
  function cC({ refDOM: t, refTop: e, stack: n }) {
    let r = t ? t.getBoundingClientRect().top : 0;
    Sg(n, r == 0 ? 0 : r - e);
  }
  function Sg(t, e) {
    for (let n = 0; n < t.length; n++) {
      let { dom: r, top: i, left: o } = t[n];
      r.scrollTop != i + e && (r.scrollTop = i + e), r.scrollLeft != o && (r.scrollLeft = o);
    }
  }
  var ci = null;
  function Mg(t) {
    if (t.setActive)
      return t.setActive();
    if (ci)
      return t.focus(ci);
    let e = Cg(t);
    t.focus(ci == null ? {
      get preventScroll() {
        return ci = { preventScroll: !0 }, !0;
      }
    } : void 0), ci || (ci = !1, Sg(e, 0));
  }
  function Ng(t, e) {
    let n, r = 2e8, i, o = 0, s = e.top, l = e.top, a, u;
    for (let c = t.firstChild, f = 0; c; c = c.nextSibling, f++) {
      let h;
      if ($(c))
        h = c.getClientRects();
      else if (ge(c))
        h = Zt(c).getClientRects();
      else
        continue;
      for (let p = 0; p < h.length; p++) {
        let d = h[p];
        if (d.top <= s && d.bottom >= l) {
          s = Math.max(d.bottom, s), l = Math.min(d.top, l);
          let m = d.left > e.left ? d.left - e.left : d.right < e.left ? e.left - d.right : 0;
          if (m < r) {
            n = c, r = m, i = m && ge(n) ? {
              left: d.right < e.left ? d.right : d.left,
              top: e.top
            } : e, $(c) && m && (o = f + (e.left >= (d.left + d.right) / 2 ? 1 : 0));
            continue;
          }
        } else d.top > e.top && !a && d.left <= e.left && d.right >= e.left && (a = c, u = { left: Math.max(d.left, Math.min(d.right, e.left)), top: d.top });
        !n && (e.left >= d.right && e.top >= d.top || e.left >= d.left && e.top >= d.bottom) && (o = f + 1);
      }
    }
    return !n && a && (n = a, i = u, r = 0), n && ge(n) ? fC(n, i) : !n || r ? { node: t, offset: o } : Ng(n, i);
  }
  function fC(t, e) {
    let n = t.nodeValue.length, r = document.createRange(), i;
    for (let o = 0; o < n; o++) {
      r.setEnd(t, o + 1), r.setStart(t, o);
      let s = Tn(r, 1);
      if (s.top != s.bottom && oc(e, s)) {
        i = { node: t, offset: o + (e.left >= (s.left + s.right) / 2 ? 1 : 0) };
        break;
      }
    }
    return r.detach(), i || { node: t, offset: 0 };
  }
  function oc(t, e) {
    return t.left >= e.left - 1 && t.left <= e.right + 1 && t.top >= e.top - 1 && t.top <= e.bottom + 1;
  }
  function hC(t, e) {
    let n = t.parentNode;
    return n && /^li$/i.test(n.nodeName) && e.left < t.getBoundingClientRect().left ? n : t;
  }
  function pC(t, e, n) {
    let { node: r, offset: i } = Ng(e, n), o = -1;
    if ($(r) && !r.firstChild) {
      let s = r.getBoundingClientRect();
      o = s.left != s.right && n.left > (s.left + s.right) / 2 ? 1 : -1;
    }
    return t.docView.posFromDOM(r, i, o);
  }
  function dC(t, e, n, r) {
    let i = -1;
    for (let o = e, s = !1; o != t.dom; ) {
      let l = t.docView.nearestDesc(o, !0), a;
      if (!l)
        return null;
      if ($(l.dom) && (l.node.isBlock && l.parent || !l.contentDOM) && // Ignore elements with zero-size bounding rectangles
      ((a = l.dom.getBoundingClientRect()).width || a.height) && (l.node.isBlock && l.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(l.dom.nodeName) && (!s && a.left > r.left || a.top > r.top ? i = l.posBefore : (!s && a.right < r.left || a.bottom < r.top) && (i = l.posAfter), s = !0), !l.contentDOM && i < 0 && !l.node.isText))
        return (l.node.isBlock ? r.top < (a.top + a.bottom) / 2 : r.left < (a.left + a.right) / 2) ? l.posBefore : l.posAfter;
      o = l.dom.parentNode;
    }
    return i > -1 ? i : t.docView.posFromDOM(e, n, -1);
  }
  function Ig(t, e, n) {
    let r = t.childNodes.length;
    if (r && n.top < n.bottom)
      for (let i = Math.max(0, Math.min(r - 1, Math.floor(r * (e.top - n.top) / (n.bottom - n.top)) - 2)), o = i; ; ) {
        let s = t.childNodes[o];
        if ($(s)) {
          let l = s.getClientRects();
          for (let a = 0; a < l.length; a++) {
            let u = l[a];
            if (oc(e, u))
              return Ig(s, e, u);
          }
        }
        if ((o = (o + 1) % r) == i)
          break;
      }
    return t;
  }
  function mC(t, e) {
    let n = t.dom.ownerDocument, r, i = 0, o = oC(n, e.left, e.top);
    o && ({ node: r, offset: i } = o);
    let s = (t.root.elementFromPoint ? t.root : n).elementFromPoint(e.left, e.top), l;
    if (!s || !t.dom.contains(s)) {
      let u = t.dom.getBoundingClientRect();
      if (!oc(e, u) || (s = Ig(t.dom, e, u), !s))
        return null;
    }
    if (Fe)
      for (let u = s; r && u; u = pi(u))
        u.draggable && (r = void 0);
    if (s = hC(s, e), r) {
      if (wt && $(r) && (i = Math.min(i, r.childNodes.length), i < r.childNodes.length)) {
        let c = r.childNodes[i], f;
        c.nodeName == "IMG" && (f = c.getBoundingClientRect()).right <= e.left && f.bottom > e.top && i++;
      }
      let u;
      Pl && i && $(r) && $(u = r.childNodes[i - 1]) && u.contentEditable == "false" && u.getBoundingClientRect().top >= e.top && i--, r == t.dom && i == r.childNodes.length - 1 && $(r.lastChild) && e.top > r.lastChild.getBoundingClientRect().bottom ? l = t.state.doc.content.size : (i == 0 || !$(r) || r.childNodes[i - 1].nodeName != "BR") && (l = dC(t, r, i, e));
    }
    l == null && (l = pC(t, s, e));
    let a = t.docView.nearestDesc(s, !0);
    return { pos: l, inside: a ? a.posAtStart - a.border : -1 };
  }
  function qu(t) {
    return t.top < t.bottom || t.left < t.right;
  }
  function Tn(t, e) {
    let n = t.getClientRects();
    if (n.length) {
      let r = n[e < 0 ? 0 : n.length - 1];
      if (qu(r))
        return r;
    }
    return Array.prototype.find.call(n, qu) || t.getBoundingClientRect();
  }
  var gC = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
  function Tg(t, e, n) {
    let { node: r, offset: i, atom: o } = t.docView.domFromPos(e, n < 0 ? -1 : 1), s = Pl || wt;
    if (ge(r))
      if (s && (gC.test(r.nodeValue) || (n < 0 ? !i : i == r.nodeValue.length))) {
        let a = Tn(Zt(r, i, i), n);
        if (wt && i && /\s/.test(r.nodeValue[i - 1]) && i < r.nodeValue.length) {
          let u = Tn(Zt(r, i - 1, i - 1), -1);
          if (u.top == a.top) {
            let c = Tn(Zt(r, i, i + 1), -1);
            if (c.top != a.top)
              return $o(c, c.left < u.left);
          }
        }
        return a;
      } else {
        let a = i, u = i, c = n < 0 ? 1 : -1;
        return n < 0 && !i ? (u++, c = -1) : n >= 0 && i == r.nodeValue.length ? (a--, c = 1) : n < 0 ? a-- : u++, $o(Tn(Zt(r, a, u), c), c < 0);
      }
    if (!t.state.doc.resolve(e - (o || 0)).parent.inlineContent) {
      if (o == null && i && (n < 0 || i == Re(r))) {
        let a = r.childNodes[i - 1];
        if ($(a))
          return _u(a.getBoundingClientRect(), !1);
      }
      if (o == null && i < Re(r)) {
        let a = r.childNodes[i];
        if ($(a))
          return _u(a.getBoundingClientRect(), !0);
      }
      return _u(r.getBoundingClientRect(), n >= 0);
    }
    if (o == null && i && (n < 0 || i == Re(r))) {
      let a = r.childNodes[i - 1], u = ge(a) ? Zt(a, Re(a) - (s ? 0 : 1)) : $(a) && (a.nodeName != "BR" || !a.nextSibling) ? a : null;
      if (u)
        return $o(Tn(u, 1), !1);
    }
    if (o == null && i < Re(r)) {
      let a = r.childNodes[i];
      for (; a.pmViewDesc && a.pmViewDesc.ignoreForCoords; )
        a = a.nextSibling;
      let u = a ? ge(a) ? Zt(a, 0, s ? 0 : 1) : $(a) ? a : null : null;
      if (u)
        return $o(Tn(u, -1), !0);
    }
    return $o(Tn(ge(r) ? Zt(r) : r, -n), n >= 0);
  }
  function $o(t, e) {
    if (t.width == 0)
      return t;
    let n = e ? t.left : t.right;
    return { top: t.top, bottom: t.bottom, left: n, right: n };
  }
  function _u(t, e) {
    if (t.height == 0)
      return t;
    let n = e ? t.top : t.bottom;
    return { top: n, bottom: n, left: t.left, right: t.right };
  }
  function Ag(t, e, n) {
    let r = t.state, i = t.root.activeElement;
    r != e && t.updateState(e), i != t.dom && t.focus();
    try {
      return n();
    } finally {
      r != e && t.updateState(r), i != t.dom && i && i.focus();
    }
  }
  function yC(t, e, n) {
    let r = e.selection, i = n == "up" ? r.$from : r.$to;
    return Ag(t, e, () => {
      let { node: o } = t.docView.domFromPos(i.pos, n == "up" ? -1 : 1);
      for (; ; ) {
        let l = t.docView.nearestDesc(o, !0);
        if (!l)
          break;
        if (l.node.isBlock) {
          o = l.contentDOM || l.dom;
          break;
        }
        o = l.dom.parentNode;
      }
      let s = Tg(t, i.pos, 1);
      for (let l = o.firstChild; l; l = l.nextSibling) {
        let a;
        if ($(l))
          a = l.getClientRects();
        else if (ge(l))
          a = Zt(l, 0, l.nodeValue.length).getClientRects();
        else
          continue;
        for (let u = 0; u < a.length; u++) {
          let c = a[u];
          if (c.bottom > c.top + 1 && (n == "up" ? s.top - c.top > (c.bottom - s.top) * 2 : c.bottom - s.bottom > (s.bottom - c.top) * 2))
            return !1;
        }
      }
      return !0;
    });
  }
  var kC = /[\u0590-\u08ac]/;
  function xC(t, e, n) {
    let { $head: r } = e.selection;
    if (!r.parent.isTextblock)
      return !1;
    let i = r.parentOffset, o = !i, s = i == r.parent.content.size, l = t.domSelection();
    return l ? !kC.test(r.parent.textContent) || !l.modify ? n == "left" || n == "backward" ? o : s : Ag(t, e, () => {
      let a = t.domSel.readRange(), u = l.caretBidiLevel;
      l.modify("move", n, "character");
      let c = r.depth ? t.docView.domAfterPos(r.before()) : t.dom, { focusNode: f, focusOffset: h } = t.domSel.readRange(), p = f && !di(c, f) || a.focusNode == f && a.focusOffset == h;
      return xg(l, a), u != null && (l.caretBidiLevel = u), p;
    }) : r.pos == r.start() || r.pos == r.end();
  }
  var Wm = null, qm = null, Km = !1;
  function bC(t, e, n) {
    return Wm == e && qm == n ? Km : (Wm = e, qm = n, Km = n == "up" || n == "down" ? yC(t, e, n) : xC(t, e, n));
  }
  var ur = class {
    constructor(e, n, r, i) {
      this.parent = e, this.children = n, this.dom = r, this.contentDOM = i, this.damage = 0, r.pmViewDesc = this;
    }
    // Used to check whether a given description corresponds to a
    // widget/mark/node.
    matchesWidget(e) {
      return !1;
    }
    matchesMark(e) {
      return !1;
    }
    matchesNode(e, n, r) {
      return !1;
    }
    matchesHack(e) {
      return !1;
    }
    // When parsing in-editor content (in domchange.js), we allow
    // descriptions to determine the parse rules that should be used to
    // parse them.
    parseRule(e) {
      return null;
    }
    // Used by the editor's event handler to ignore events that come
    // from certain descs.
    stopEvent(e) {
      return !1;
    }
    // The size of the content represented by this desc.
    get size() {
      let e = 0;
      for (let n = 0; n < this.children.length; n++)
        e += this.children[n].size;
      return e;
    }
    // For block nodes, this represents the space taken up by their
    // start/end tokens.
    get border() {
      return 0;
    }
    destroy() {
      this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0);
      for (let e = 0; e < this.children.length; e++)
        this.children[e].destroy();
    }
    posBeforeChild(e) {
      for (let n = 0, r = this.posAtStart; ; n++) {
        let i = this.children[n];
        if (i == e)
          return r;
        r += i.size;
      }
    }
    get posBefore() {
      return this.parent.posBeforeChild(this);
    }
    get posAtStart() {
      return this.parent ? this.parent.posBeforeChild(this) + this.border : 0;
    }
    get posAfter() {
      return this.posBefore + this.size;
    }
    get posAtEnd() {
      return this.posAtStart + this.size - 2 * this.border;
    }
    localPosFromDOM(e, n, r) {
      if (this.contentDOM && di(this.contentDOM, e))
        if (r < 0) {
          let o, s;
          if (e == this.contentDOM)
            o = e.childNodes[n - 1];
          else {
            for (; e.parentNode != this.contentDOM; )
              e = e.parentNode;
            o = e.previousSibling;
          }
          for (; o && !((s = o.pmViewDesc) && s.parent == this); )
            o = o.previousSibling;
          return o ? this.posBeforeChild(s) + s.size : this.posAtStart;
        } else {
          let o, s;
          if (e == this.contentDOM)
            o = e.childNodes[n];
          else {
            for (; e.parentNode != this.contentDOM; )
              e = e.parentNode;
            o = e.nextSibling;
          }
          for (; o && !((s = o.pmViewDesc) && s.parent == this); )
            o = o.nextSibling;
          return o ? this.posBeforeChild(s) : this.posAtEnd;
        }
      let i;
      if (e == this.dom && this.contentDOM)
        i = n > Ne(this.contentDOM);
      else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) {
        let o = e.compareDocumentPosition(this.contentDOM);
        o & 16 ? i = n > Array.from(e.childNodes).findIndex((s) => s.contains(this.contentDOM)) : i = !(o & 4);
      } else if (this.dom.firstChild) {
        if (n == 0)
          for (let o = e; ; o = o.parentNode) {
            if (o == this.dom) {
              i = !1;
              break;
            }
            if (o.previousSibling)
              break;
          }
        if (i == null && n == e.childNodes.length)
          for (let o = e; ; o = o.parentNode) {
            if (o == this.dom) {
              i = !0;
              break;
            }
            if (o.nextSibling)
              break;
          }
      }
      return i ?? r > 0 ? this.posAtEnd : this.posAtStart;
    }
    nearestDesc(e, n = !1) {
      for (let r = !0, i = e; i; i = i.parentNode) {
        let o = this.getDesc(i), s;
        if (o && (!n || o.node))
          if (r && (s = o.nodeDOM) && !($(s) ? di(s, e) : s == e))
            r = !1;
          else
            return o;
      }
    }
    getDesc(e) {
      let n = e.pmViewDesc;
      for (let r = n; r; r = r.parent)
        if (r == this)
          return n;
    }
    posFromDOM(e, n, r) {
      for (let i = e; i; i = i.parentNode) {
        let o = this.getDesc(i);
        if (o)
          return o.localPosFromDOM(e, n, r);
      }
      return -1;
    }
    // Find the desc for the node after the given pos, if any. (When a
    // parent node overrode rendering, there might not be one.)
    descAt(e) {
      for (let n = 0, r = 0; n < this.children.length; n++) {
        let i = this.children[n], o = r + i.size;
        if (r == e && o != r) {
          for (; !i.border && i.children.length; )
            for (let s = 0; s < i.children.length; s++) {
              let l = i.children[s];
              if (l.size) {
                i = l;
                break;
              }
            }
          return i;
        }
        if (e < o)
          return i.descAt(e - r - i.border);
        r = o;
      }
    }
    domFromPos(e, n) {
      if (!this.contentDOM)
        return { node: this.dom, offset: 0, atom: e + 1 };
      let r = 0, i = 0;
      for (let o = 0; r < this.children.length; r++) {
        let s = this.children[r], l = o + s.size;
        if (l > e) {
          i = e - o;
          break;
        }
        o = l;
      }
      if (i)
        return this.children[r].domFromPos(i - this.children[r].border, n);
      for (; r > 0; r--) {
        let o = this.children[r - 1];
        if (o.size || !(o instanceof Il || o instanceof Nl && o.side >= 0))
          break;
      }
      if (n <= 0) {
        let o, s = !0;
        for (; o = r ? this.children[r - 1] : null, !(!o || o.dom.parentNode == this.contentDOM); r--, s = !1)
          ;
        return o && n && s && !o.border && !o.domAtom ? o.domFromPos(o.size, n) : { node: this.contentDOM, offset: o ? Ne(o.dom) + 1 : 0 };
      } else {
        let o, s = !0;
        for (; o = r < this.children.length ? this.children[r] : null, !(!o || o.dom.parentNode == this.contentDOM); r++, s = !1)
          ;
        return o && s && !o.border && !o.domAtom ? o.domFromPos(0, n) : { node: this.contentDOM, offset: o ? Ne(o.dom) : this.contentDOM.childNodes.length };
      }
    }
    // Used to find a DOM range in a single parent for a given changed
    // range.
    parseRange(e, n, r = 0) {
      if (this.children.length == 0)
        return { node: this.contentDOM, from: e, to: n, fromOffset: 0, toOffset: this.contentDOM.childNodes.length };
      let i = -1, o = -1;
      for (let s = r, l = 0; ; l++) {
        let a = this.children[l], u = s + a.size;
        if (i == -1 && e <= u) {
          let c = s + a.border;
          if (e >= c && n <= u - a.border && a.node && a.contentDOM && this.contentDOM.contains(a.contentDOM))
            return a.parseRange(e, n, c);
          e = s;
          for (let f = l; f > 0; f--) {
            let h = this.children[f - 1];
            if (h.size && h.dom.parentNode == this.contentDOM && !h.emptyChildAt(1)) {
              i = Ne(h.dom) + 1;
              break;
            }
            e -= h.size;
          }
          i == -1 && (i = 0);
        }
        if (i > -1 && (u > n || l == this.children.length - 1)) {
          n = u;
          for (let c = l + 1; c < this.children.length; c++) {
            let f = this.children[c];
            if (f.size && f.dom.parentNode == this.contentDOM && !f.emptyChildAt(-1)) {
              o = Ne(f.dom);
              break;
            }
            n += f.size;
          }
          o == -1 && (o = this.contentDOM.childNodes.length);
          break;
        }
        s = u;
      }
      return { node: this.contentDOM, from: e, to: n, fromOffset: i, toOffset: o };
    }
    emptyChildAt(e) {
      if (this.border || !this.contentDOM || !this.children.length)
        return !1;
      let n = this.children[e < 0 ? 0 : this.children.length - 1];
      return n.size == 0 || n.emptyChildAt(e);
    }
    domAfterPos(e) {
      let { node: n, offset: r } = this.domFromPos(e, 0);
      if (!$(n) || r == n.childNodes.length)
        throw new RangeError("No node after pos " + e);
      return n.childNodes[r];
    }
    ignoreMutation(e) {
      return !this.contentDOM && e.type != "selection";
    }
    get contentLost() {
      return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM);
    }
    markDamage(e) {
      e && (this.damage |= e, this.markParentDamage());
    }
    markParentDamage() {
      for (let e = this; ; ) {
        let { parent: n } = e;
        if (!n || n.damage & 1)
          break;
        n.damage |= 1, e = n;
      }
    }
    get domAtom() {
      return !1;
    }
    get ignoreForCoords() {
      return !1;
    }
    get ignoreForSelection() {
      return !1;
    }
    isText(e) {
      return !1;
    }
  }, Nl = class extends ur {
    constructor(e, n, r, i) {
      let o, s = n.type.toDOM;
      if (typeof s == "function" && (s = s(r, () => {
        if (!o)
          return i;
        if (o.parent)
          return o.parent.posBeforeChild(o);
      })), !n.type.spec.raw) {
        let l = $(s) ? s : document.createElement("span");
        l != s && (l.appendChild(s), s = l), l.hasAttribute("contenteditable") || (l.contentEditable = "false"), l.classList.add("ProseMirror-widget");
      }
      super(e, [], s, null), this.widget = n, this.widget = n, o = this;
    }
    matchesWidget(e) {
      return !this.damage && e.type.eq(this.widget.type);
    }
    parseRule() {
      return { ignore: !0 };
    }
    stopEvent(e) {
      let n = this.widget.spec.stopEvent;
      return n ? n(e) : !1;
    }
    ignoreMutation(e) {
      return e.type != "selection" || this.widget.spec.ignoreSelection;
    }
    destroy() {
      this.widget.type.destroy(this.dom), super.destroy();
    }
    get domAtom() {
      return !0;
    }
    get ignoreForSelection() {
      return !!this.widget.type.spec.relaxedSide;
    }
    get side() {
      return this.widget.type.side;
    }
  }, Ku = class extends ur {
    constructor(e, n, r, i) {
      super(e, [], n, null), this.textDOM = r, this.text = i;
    }
    get size() {
      return this.text.length;
    }
    localPosFromDOM(e, n) {
      return e != this.textDOM ? this.posAtStart + (n ? this.size : 0) : this.posAtStart + n;
    }
    domFromPos(e) {
      return { node: this.textDOM, offset: e };
    }
    ignoreMutation(e) {
      return e.type === "characterData" && e.target.nodeValue == e.oldValue;
    }
  }, sr = class t extends ur {
    constructor(e, n, r, i, o) {
      super(e, [], r, i), this.mark = n, this.spec = o;
    }
    static create(e, n, r, i) {
      let o = i.nodeViews[n.type.name], s = o && o(n, i, r);
      return (!s || !s.dom) && (s = xt.renderSpec(document, n.type.spec.toDOM(n, r), null, n.attrs)), new t(e, n, s.dom, s.contentDOM || s.dom, s);
    }
    parseRule() {
      return this.damage & 4 || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM };
    }
    matchesMark(e) {
      return !(this.damage & 4) && this.mark.eq(e);
    }
    markDamage(e) {
      var n;
      this.damage |= e, (n = this.parent) === null || n === void 0 || n.markDamage(
        2
        /* Damage.ChildList */
      );
    }
    slice(e, n, r) {
      let i = t.create(this.parent, this.mark, !0, r), o = this.children, s = this.size;
      n < s && (o = Uu(o, n, s, r)), e > 0 && (o = Uu(o, 0, e, r));
      for (let l = 0; l < o.length; l++)
        o[l].parent = i;
      return i.children = o, i;
    }
    ignoreMutation(e) {
      return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
    }
    destroy() {
      this.spec.destroy && this.spec.destroy(), super.destroy();
    }
  }, On = class t extends ur {
    constructor(e, n, r, i, o, s, l) {
      super(e, [], o, s), this.node = n, this.outerDeco = r, this.innerDeco = i, this.nodeDOM = l;
    }
    // By default, a node is rendered using the `toDOM` method from the
    // node type spec. But client code can use the `nodeViews` spec to
    // supply a custom node view, which can influence various aspects of
    // the way the node works.
    //
    // (Using subclassing for this was intentionally decided against,
    // since it'd require exposing a whole slew of finicky
    // implementation details to the user code that they probably will
    // never need.)
    static create(e, n, r, i, o, s) {
      let l = o.nodeViews[n.type.name], a, u = l && l(n, o, () => {
        if (!a)
          return s;
        if (a.parent)
          return a.parent.posBeforeChild(a);
      }, r, i), c = u && u.dom, f = u && u.contentDOM;
      if (n.isText) {
        if (!c)
          c = document.createTextNode(n.text);
        else if (!ge(c))
          throw new RangeError("Text must be rendered as a DOM text node");
      } else c || ({ dom: c, contentDOM: f } = xt.renderSpec(document, n.type.spec.toDOM(n), null, n.attrs));
      !f && !n.isText && c.nodeName != "BR" && (c.hasAttribute("contenteditable") || (c.contentEditable = "false"), n.type.spec.draggable && (c.draggable = !0));
      let h = c;
      return c = Eg(c, r, n), u ? a = new Tl(e, n, r, i, c, f || null, h, u) : n.isText ? new Wo(e, n, r, i, c, h) : new t(e, n, r, i, c, f || null, h);
    }
    parseRule(e) {
      if (this.node.type.spec.reparseInView)
        return null;
      let n = { node: this.node.type.name, attrs: this.node.attrs };
      if (this.node.type.whitespace == "pre" && (n.preserveWhitespace = "full"), !this.contentDOM)
        n.getContent = () => this.node.content;
      else if (!this.contentLost)
        n.contentElement = this.contentDOM;
      else {
        for (let r = this.children.length - 1; r >= 0; r--) {
          let i = this.children[r];
          if (this.dom.contains(i.dom.parentNode)) {
            n.contentElement = i.dom.parentNode;
            break;
          }
        }
        if (!n.contentElement) {
          let r = e && e.find((i) => $(i) && e.indexOf(i.parentNode) < 0 && this.dom.contains(i));
          r ? n.contentElement = r : n.getContent = () => A.empty;
        }
      }
      return n;
    }
    matchesNode(e, n, r) {
      return !this.damage && e.eq(this.node) && Al(n, this.outerDeco) && r.eq(this.innerDeco);
    }
    get size() {
      return this.node.nodeSize;
    }
    get border() {
      return this.node.isLeaf ? 0 : 1;
    }
    // Syncs `this.children` to match `this.node.content` and the local
    // decorations, possibly introducing nesting for marks. Then, in a
    // separate step, syncs the DOM inside `this.contentDOM` to
    // `this.children`.
    updateChildren(e, n) {
      let r = this.node.inlineContent, i = n, o = e.composing ? this.localCompositionInfo(e, n) : null, s = o && o.pos > -1 ? o : null, l = o && o.pos < 0, a = new Ju(this, s && s.node, e), u = this.node.inlineContent, c = u && this.node.isBlock;
      MC(this.node, this.innerDeco, (f, h, p) => {
        f.spec.marks ? a.syncToMarks(f.spec.marks, r, e, h) : f.type.side >= 0 && !p && a.syncToMarks(h == this.node.childCount ? Z.none : this.node.child(h).marks, r, e, h), a.placeWidget(f, e, i);
      }, (f, h, p, d) => {
        a.syncToMarks(f.marks, r, e, d), c && f.isAtom && !f.isText && a.addHackNode("IMG", a.top);
        let m;
        a.findNodeMatch(f, h, p, d) || l && e.state.selection.from > i && e.state.selection.to < i + f.nodeSize && (m = a.findIndexWithChild(o.node)) > -1 && a.updateNodeAt(f, h, p, m, e, i) || a.updateNextNode(f, h, p, e, d, i) || a.addNode(f, h, p, e, i), i += f.nodeSize, u && (c = f.isAtom && !f.isText);
      }), a.syncToMarks([], r, e, 0), this.node.isTextblock && a.addTextblockHacks(), a.destroyRest(), (a.changed || this.damage & 2) && (s && this.protectLocalComposition(e, s), vg(this.contentDOM, this.children, e), gi && NC(this.dom));
    }
    localCompositionInfo(e, n) {
      let { from: r, to: i } = e.state.selection;
      if (!(e.state.selection instanceof j) || r < n || i > n + this.node.content.size)
        return null;
      let o = e.input.compositionNode;
      if (!o || !this.dom.contains(o.parentNode))
        return null;
      if (this.node.inlineContent) {
        let s = o.nodeValue, l = IC(this.node.content, s, r - n, i - n);
        return l < 0 ? null : { node: o, pos: l, text: s };
      } else
        return { node: o, pos: -1, text: "" };
    }
    protectLocalComposition(e, { node: n, pos: r, text: i }) {
      if (this.getDesc(n))
        return;
      let o = n;
      for (; o.parentNode != this.contentDOM; o = o.parentNode) {
        for (; o.previousSibling; )
          o.parentNode.removeChild(o.previousSibling);
        for (; o.nextSibling; )
          o.parentNode.removeChild(o.nextSibling);
        o.pmViewDesc && (o.pmViewDesc = void 0);
      }
      let s = new Ku(this, o, n, i);
      e.input.compositionNodes.push(s), this.children = Uu(this.children, r, r + i.length, e, s);
    }
    // If this desc must be updated to match the given node decoration,
    // do so and return true. pos is the position before the node, or -1
    // for the document.
    update(e, n, r, i, o) {
      return this.damage & 4 || !e.sameMarkup(this.node) ? !1 : (this.updateInner(e, n, r, i, o), !0);
    }
    updateInner(e, n, r, i, o) {
      this.updateOuterDeco(n), this.node = e, this.innerDeco = r, this.contentDOM && this.updateChildren(i, o + 1), this.damage = 0;
    }
    updateOuterDeco(e) {
      if (Al(e, this.outerDeco))
        return;
      let n = !$(this.nodeDOM), r = this.dom;
      this.dom = sc(this.dom, this.nodeDOM, qo(this.outerDeco, this.node, n), qo(e, this.node, n)), this.dom != r && (r.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e;
    }
    // Mark this node as being the selected node.
    selectNode() {
      $(this.nodeDOM) && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0));
    }
    // Remove selected node marking from this node.
    deselectNode() {
      $(this.nodeDOM) && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
    }
    get domAtom() {
      return this.node.isAtom;
    }
  };
  function Jm(t, e, n, r, i, o) {
    o ? sc(r, r, qo(o, t, !1), qo(e, t, !1)) : Eg(r, e, t);
    let s = new On(void 0, t, e, n, r, r, r);
    return s.contentDOM && s.updateChildren(i, 0), s;
  }
  var Wo = class t extends On {
    constructor(e, n, r, i, o, s) {
      super(e, n, r, i, o, null, s);
    }
    parseRule() {
      let e = this.nodeDOM.parentNode;
      for (; e && e != this.dom && !e.pmIsDeco; )
        e = e.parentNode;
      return { skip: e || !0 };
    }
    update(e, n, r, i) {
      return this.damage & 4 || this.damage && !this.inParent() || !e.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(n), (this.damage & 8 || e.text != this.node.text) && e.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e.text, i.trackWrites == this.nodeDOM && (i.trackWrites = null)), this.node = e, this.damage = 0, !0);
    }
    inParent() {
      let e = this.parent.contentDOM;
      for (let n = this.nodeDOM; n; n = n.parentNode)
        if (n == e)
          return !0;
      return !1;
    }
    domFromPos(e) {
      return { node: this.nodeDOM, offset: e };
    }
    localPosFromDOM(e, n, r) {
      return e == this.nodeDOM ? this.posAtStart + Math.min(n, this.node.text.length) : super.localPosFromDOM(e, n, r);
    }
    ignoreMutation(e) {
      return !1;
    }
    slice(e, n, r) {
      let i = this.node.cut(e, n), o = document.createTextNode(i.text);
      return new t(this.parent, i, this.outerDeco, this.innerDeco, o, o);
    }
    get domAtom() {
      return !1;
    }
    isText(e) {
      return this.node.text == e;
    }
  }, Il = class extends ur {
    parseRule() {
      return { ignore: !0 };
    }
    matchesHack(e) {
      return !this.damage && this.dom.nodeName == e;
    }
    get domAtom() {
      return !0;
    }
    get ignoreForCoords() {
      return this.dom.nodeName == "IMG";
    }
  }, Tl = class extends On {
    constructor(e, n, r, i, o, s, l, a) {
      super(e, n, r, i, o, s, l), this.spec = a;
    }
    // A custom `update` method gets to decide whether the update goes
    // through. If it does, and there's a `contentDOM` node, our logic
    // updates the children.
    update(e, n, r, i, o) {
      if (this.damage & 4)
        return !1;
      if (this.spec.update && (this.node.type == e.type || this.spec.multiType)) {
        let s = this.spec.update(e, n, r);
        return s && this.updateInner(e, n, r, i, o), s;
      } else return !this.contentDOM && !e.isLeaf ? !1 : super.update(e, n, r, i, o);
    }
    selectNode() {
      this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
    }
    deselectNode() {
      this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
    }
    destroy() {
      this.spec.destroy && this.spec.destroy(), super.destroy();
    }
    stopEvent(e) {
      return this.spec.stopEvent ? this.spec.stopEvent(e) : !1;
    }
    ignoreMutation(e) {
      return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
    }
  };
  function vg(t, e, n) {
    let r = t.firstChild, i = !1;
    for (let o = 0; o < e.length; o++) {
      let s = e[o], l = s.dom;
      if (l.parentNode == t) {
        for (; l != r; )
          r = Um(r), i = !0;
        r = r.nextSibling;
      } else
        i = !0, t.insertBefore(l, r);
      if (s instanceof sr) {
        let a = r ? r.previousSibling : t.lastChild;
        vg(s.contentDOM, s.children, n), r = a ? a.nextSibling : t.firstChild;
      }
    }
    for (; r; )
      r = Um(r), i = !0;
    i && n.trackWrites == t && (n.trackWrites = null);
  }
  var jo = function(t) {
    t && (this.nodeName = t);
  };
  jo.prototype = /* @__PURE__ */ Object.create(null);
  var or = [new jo()];
  function qo(t, e, n) {
    if (t.length == 0)
      return or;
    let r = n ? or[0] : new jo(), i = [r];
    for (let o = 0; o < t.length; o++) {
      let s = t[o].type.attrs;
      if (s) {
        s.nodeName && i.push(r = new jo(s.nodeName));
        for (let l in s) {
          let a = s[l];
          a != null && (n && i.length == 1 && i.push(r = new jo(e.isInline ? "span" : "div")), l == "class" ? r.class = (r.class ? r.class + " " : "") + a : l == "style" ? r.style = (r.style ? r.style + ";" : "") + a : l != "nodeName" && (r[l] = a));
        }
      }
    }
    return i;
  }
  function sc(t, e, n, r) {
    if (n == or && r == or)
      return e;
    let i = e;
    for (let o = 0; o < r.length; o++) {
      let s = r[o], l = n[o];
      if (o) {
        let a;
        l && l.nodeName == s.nodeName && i != t && (a = i.parentNode) && a.nodeName.toLowerCase() == s.nodeName || (a = document.createElement(s.nodeName), a.pmIsDeco = !0, a.appendChild(i), l = or[0]), i = a;
      }
      wC(i, l || or[0], s);
    }
    return i;
  }
  function wC(t, e, n) {
    for (let r in e)
      r != "class" && r != "style" && r != "nodeName" && !(r in n) && t.removeAttribute(r);
    for (let r in n)
      r != "class" && r != "style" && r != "nodeName" && n[r] != e[r] && t.setAttribute(r, n[r]);
    if (e.class != n.class) {
      let r = e.class ? e.class.split(" ").filter(Boolean) : [], i = n.class ? n.class.split(" ").filter(Boolean) : [];
      for (let o = 0; o < r.length; o++)
        i.indexOf(r[o]) == -1 && t.classList.remove(r[o]);
      for (let o = 0; o < i.length; o++)
        r.indexOf(i[o]) == -1 && t.classList.add(i[o]);
      t.classList.length == 0 && t.removeAttribute("class");
    }
    if (e.style != n.style) {
      if (e.style) {
        let r = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g, i;
        for (; i = r.exec(e.style); )
          t.style.removeProperty(i[1]);
      }
      n.style && (t.style.cssText += n.style);
    }
  }
  function Eg(t, e, n) {
    return sc(t, t, or, qo(e, n, !$(t)));
  }
  function Al(t, e) {
    if (t.length != e.length)
      return !1;
    for (let n = 0; n < t.length; n++)
      if (!t[n].type.eq(e[n].type))
        return !1;
    return !0;
  }
  function Um(t) {
    let e = t.nextSibling;
    return t.parentNode.removeChild(t), e;
  }
  var Ju = class {
    constructor(e, n, r) {
      this.lock = n, this.view = r, this.index = 0, this.stack = [], this.changed = !1, this.top = e, this.preMatch = CC(e.node.content, e);
    }
    // Destroy and remove the children between the given indices in
    // `this.top`.
    destroyBetween(e, n) {
      if (e != n) {
        for (let r = e; r < n; r++)
          this.top.children[r].destroy();
        this.top.children.splice(e, n - e), this.changed = !0;
      }
    }
    // Destroy all remaining children in `this.top`.
    destroyRest() {
      this.destroyBetween(this.index, this.top.children.length);
    }
    // Sync the current stack of mark descs with the given array of
    // marks, reusing existing mark descs when possible.
    syncToMarks(e, n, r, i) {
      let o = 0, s = this.stack.length >> 1, l = Math.min(s, e.length);
      for (; o < l && (o == s - 1 ? this.top : this.stack[o + 1 << 1]).matchesMark(e[o]) && e[o].type.spec.spanning !== !1; )
        o++;
      for (; o < s; )
        this.destroyRest(), this.top.damage = 0, this.index = this.stack.pop(), this.top = this.stack.pop(), s--;
      for (; s < e.length; ) {
        this.stack.push(this.top, this.index + 1);
        let a = -1, u = this.top.children.length;
        i < this.preMatch.index && (u = Math.min(this.index + 3, u));
        for (let c = this.index; c < u; c++) {
          let f = this.top.children[c];
          if (f.matchesMark(e[s]) && !this.isLocked(f.dom)) {
            a = c;
            break;
          }
        }
        if (a < 0 && this.index < this.top.children.length) {
          let c = this.top.children[this.index];
          c instanceof sr && !(c.damage & 4) && c.mark.type == e[s].type && c.spec.update && !this.isLocked(c.dom) && c.spec.update(e[s]) && (c.mark = e[s], a = this.index, this.changed = !0);
        }
        if (a > -1)
          a > this.index && (this.changed = !0, this.destroyBetween(this.index, a)), this.top = this.top.children[this.index];
        else {
          let c = sr.create(this.top, e[s], n, r);
          this.top.children.splice(this.index, 0, c), this.top = c, this.changed = !0;
        }
        this.index = 0, s++;
      }
    }
    // Try to find a node desc matching the given data. Skip over it and
    // return true when successful.
    findNodeMatch(e, n, r, i) {
      let o = -1, s;
      if (i >= this.preMatch.index && (s = this.preMatch.matches[i - this.preMatch.index]).parent == this.top && s.matchesNode(e, n, r))
        o = this.top.children.indexOf(s, this.index);
      else
        for (let l = this.index, a = Math.min(this.top.children.length, l + 5); l < a; l++) {
          let u = this.top.children[l];
          if (u.matchesNode(e, n, r) && !this.preMatch.matched.has(u)) {
            o = l;
            break;
          }
        }
      return o < 0 ? !1 : (this.destroyBetween(this.index, o), this.index++, !0);
    }
    updateNodeAt(e, n, r, i, o, s) {
      let l = this.top.children[i];
      return l.damage & 4 && l.dom == l.contentDOM && (l.damage = 2), l.update(e, n, r, o, s) ? (this.destroyBetween(this.index, i), this.index++, !0) : !1;
    }
    findIndexWithChild(e) {
      for (; ; ) {
        let n = e.parentNode;
        if (!n)
          return -1;
        if (n == this.top.contentDOM) {
          let r = e.pmViewDesc;
          if (r) {
            for (let i = this.index; i < this.top.children.length; i++)
              if (this.top.children[i] == r)
                return i;
          }
          return -1;
        }
        e = n;
      }
    }
    // Try to update the next node, if any, to the given data. Checks
    // pre-matches to avoid overwriting nodes that could still be used.
    updateNextNode(e, n, r, i, o, s) {
      for (let l = this.index; l < this.top.children.length; l++) {
        let a = this.top.children[l];
        if (a instanceof On) {
          let u = this.preMatch.matched.get(a);
          if (u != null && u != o)
            return !1;
          let c = a.dom, f, h = this.isLocked(c) && !(e.isText && a.node && a.node.isText && a.nodeDOM.nodeValue == e.text && !(a.damage & 4) && Al(n, a.outerDeco));
          if (!h && a.update(e, n, r, i, s))
            return this.destroyBetween(this.index, l), a.dom != c && (this.changed = !0), this.index++, !0;
          if (!h && (f = this.recreateWrapper(a, e, n, r, i, s)))
            return this.destroyBetween(this.index, l), this.top.children[this.index] = f, f.contentDOM && (f.damage |= 2, f.updateChildren(i, s + 1), f.damage = 0), this.changed = !0, this.index++, !0;
          break;
        }
      }
      return !1;
    }
    // When a node with content is replaced by a different node with
    // identical content, move over its children.
    recreateWrapper(e, n, r, i, o, s) {
      if (e.damage & 3 || n.isAtom || !e.children.length || !e.node.content.eq(n.content) || !Al(r, e.outerDeco) || !i.eq(e.innerDeco))
        return null;
      let l = On.create(this.top, n, r, i, o, s);
      if (l.contentDOM) {
        l.children = e.children, e.children = [];
        for (let a of l.children)
          a.parent = l;
      }
      return e.destroy(), l;
    }
    // Insert the node as a newly created node desc.
    addNode(e, n, r, i, o) {
      let s = On.create(this.top, e, n, r, i, o);
      s.contentDOM && s.updateChildren(i, o + 1), this.top.children.splice(this.index++, 0, s), this.changed = !0;
    }
    placeWidget(e, n, r) {
      let i = this.index < this.top.children.length ? this.top.children[this.index] : null;
      if (i && i.matchesWidget(e) && (e == i.widget || !i.widget.type.toDOM.parentNode))
        this.index++;
      else {
        let o = new Nl(this.top, e, n, r);
        this.top.children.splice(this.index++, 0, o), this.changed = !0;
      }
    }
    // Make sure a textblock looks and behaves correctly in
    // contentEditable.
    addTextblockHacks() {
      let e = this.top.children[this.index - 1], n = this.top;
      for (; e instanceof sr; )
        n = e, e = n.children[n.children.length - 1];
      (!e || // Empty textblock
      !(e instanceof Wo) || /\n$/.test(e.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e.node.text)) && ((Fe || Be) && e && e.dom.contentEditable == "false" && this.addHackNode("IMG", n), this.addHackNode("BR", this.top));
    }
    addHackNode(e, n) {
      if (n == this.top && this.index < n.children.length && n.children[this.index].matchesHack(e))
        this.index++;
      else {
        let r = document.createElement(e);
        e == "IMG" && (r.className = "ProseMirror-separator", r.alt = ""), e == "BR" && (r.className = "ProseMirror-trailingBreak");
        let i = new Il(this.top, [], r, null);
        n != this.top ? n.children.push(i) : n.children.splice(this.index++, 0, i), this.changed = !0;
      }
    }
    isLocked(e) {
      return this.lock && (e == this.lock || $(e) && e.contains(this.lock.parentNode));
    }
  };
  function CC(t, e) {
    let n = e, r = n.children.length, i = [], o = t.childCount, s = /* @__PURE__ */ new Map(), l = [];
    e: for (; o > 0; ) {
      let a;
      for (; ; )
        if (r) {
          let c = n.children[r - 1];
          if (c instanceof sr)
            i.push(r - 1), n = c, r = c.children.length;
          else {
            a = c, r--;
            break;
          }
        } else {
          if (n == e)
            break e;
          r = i.pop(), n = n.parent;
        }
      let u = a.node;
      if (u) {
        if (u != t.child(o - 1))
          break;
        --o, s.set(a, o), l.push(a);
      }
    }
    return { index: o, matched: s, matches: l.reverse() };
  }
  function SC(t, e) {
    return t.type.side - e.type.side;
  }
  function MC(t, e, n, r) {
    let i = e.locals(t), o = 0;
    if (i.length == 0) {
      for (let u = 0; u < t.childCount; u++) {
        let c = t.child(u);
        r(c, i, e.forChild(o, c), u), o += c.nodeSize;
      }
      return;
    }
    let s = 0, l = [], a = null;
    for (let u = 0; ; ) {
      let c, f;
      for (; s < i.length && i[s].to == o; ) {
        let y = i[s++];
        y.widget && (c ? (f || (f = [c])).push(y) : c = y);
      }
      if (c)
        if (f) {
          f.sort(SC);
          for (let y = 0; y < f.length; y++)
            n(f[y], u, !!a);
        } else
          n(c, u, !!a);
      let h, p;
      if (a)
        p = -1, h = a, a = null;
      else if (u < t.childCount)
        p = u, h = t.child(u++);
      else
        break;
      for (let y = 0; y < l.length; y++)
        l[y].to <= o && l.splice(y--, 1);
      for (; s < i.length && i[s].from <= o && i[s].to > o; )
        l.push(i[s++]);
      let d = o + h.nodeSize;
      if (h.isText) {
        let y = d;
        s < i.length && i[s].from < y && (y = i[s].from);
        for (let g = 0; g < l.length; g++)
          l[g].to < y && (y = l[g].to);
        y < d && (a = h.cut(y - o), h = h.cut(0, y - o), d = y, p = -1);
      } else
        for (; s < i.length && i[s].to < d; )
          s++;
      let m = h.isInline && !h.isLeaf ? l.filter((y) => !y.inline) : l.slice();
      r(h, m, e.forChild(o, h), p), o = d;
    }
  }
  function NC(t) {
    if (t.nodeName == "UL" || t.nodeName == "OL") {
      let e = t.style.cssText;
      t.style.cssText = e + "; list-style: square !important", window.getComputedStyle(t).listStyle, t.style.cssText = e;
    }
  }
  function IC(t, e, n, r) {
    for (let i = 0, o = 0; i < t.childCount && o <= r; ) {
      let s = t.child(i++), l = o;
      if (o += s.nodeSize, !s.isText)
        continue;
      let a = s.text;
      for (; i < t.childCount; ) {
        let u = t.child(i++);
        if (o += u.nodeSize, !u.isText)
          break;
        a += u.text;
      }
      if (o >= n) {
        if (o >= r && a.slice(r - e.length - l, r - l) == e)
          return r - e.length;
        let u = l < r ? a.lastIndexOf(e, r - l - 1) : -1;
        if (u >= 0 && u + e.length + l >= n)
          return l + u;
        if (n == r && a.length >= r + e.length - l && a.slice(r - l, r - l + e.length) == e)
          return r;
      }
    }
    return -1;
  }
  function Uu(t, e, n, r, i) {
    let o = [];
    for (let s = 0, l = 0; s < t.length; s++) {
      let a = t[s], u = l, c = l += a.size;
      u >= n || c <= e ? o.push(a) : (u < e && o.push(a.slice(0, e - u, r)), i && (o.push(i), i = void 0), c > n && o.push(a.slice(n - u, a.size, r)));
    }
    return o;
  }
  function Gu(t, e) {
    let { $anchor: n, $head: r } = t.selection, i = e > 0 ? n.max(r) : n.min(r), o = i.parent.inlineContent ? i.depth ? t.doc.resolve(e > 0 ? i.after() : i.before()) : null : i;
    return o && _.findFrom(o, e);
  }
  function An(t, e) {
    return t.dispatch(t.state.tr.setSelection(e).scrollIntoView()), !0;
  }
  function Gm(t, e, n) {
    let r = t.state.selection;
    if (r instanceof j)
      if (n.indexOf("s") > -1) {
        let { $head: i } = r, o = i.textOffset ? null : e < 0 ? i.nodeBefore : i.nodeAfter;
        if (!o || o.isText || !o.isLeaf)
          return !1;
        let s = t.state.doc.resolve(i.pos + o.nodeSize * (e < 0 ? -1 : 1));
        return An(t, new j(r.$anchor, s));
      } else if (r.empty) {
        if (t.endOfTextblock(e > 0 ? "forward" : "backward")) {
          let i = Gu(t.state, e);
          return i && i instanceof H ? An(t, i) : !1;
        } else if (!ft || n.indexOf("m") < 0) {
          let i = r.$head, o = i.textOffset ? null : e < 0 ? i.nodeBefore : i.nodeAfter, s;
          if (!o || o.isText)
            return !1;
          let l = e < 0 ? i.pos - o.nodeSize : i.pos;
          return o.isAtom || (s = t.docView.descAt(l)) && !s.contentDOM ? H.isSelectable(o) ? An(t, new H(e < 0 ? t.state.doc.resolve(i.pos - o.nodeSize) : i)) : An(t, new j(t.state.doc.resolve(e < 0 ? l : l + o.nodeSize))) : !1;
        }
      } else return !1;
    else {
      if (r instanceof H && r.node.isInline)
        return An(t, new j(e > 0 ? r.$to : r.$from));
      {
        let i = Gu(t.state, e);
        return i ? An(t, i) : !1;
      }
    }
  }
  function Ho(t, e) {
    let n = t.pmViewDesc;
    return n ? n.size == 0 && (e < 0 || t.nextSibling || t.nodeName != "BR") : $(t) && t.contentEditable == "false";
  }
  function fi(t, e) {
    return e < 0 ? TC(t) : AC(t);
  }
  function TC(t) {
    let e = t.domSel.readRange(), n = e.focusNode, r = e.focusOffset;
    if (!n)
      return;
    let i, o, s = !1;
    for (wt && $(n) && r < Re(n) && Ho(n.childNodes[r], -1) && (s = !0); ; )
      if (r > 0) {
        if (!$(n))
          break;
        let l = n.childNodes[r - 1];
        if (Ho(l, -1))
          i = n, o = --r;
        else if (ge(l))
          n = l, r = n.nodeValue.length;
        else
          break;
      } else {
        if (Og(n))
          break;
        {
          let l = n.previousSibling;
          for (; l && Ho(l, -1); )
            i = n.parentNode, o = Ne(l), l = l.previousSibling;
          if (l)
            n = l, r = Re(n);
          else {
            if (n = n.parentNode, n == t.dom)
              break;
            r = 0;
          }
        }
      }
    s ? Qu(t, n, r) : i && Qu(t, i, o);
  }
  function AC(t) {
    let e = t.domSel.readRange(), n = e.focusNode, r = e.focusOffset;
    if (!n)
      return;
    let i = Re(n), o, s;
    for (; ; )
      if (r < i) {
        if (!$(n))
          break;
        let l = n.childNodes[r];
        if (Ho(l, 1))
          o = n, s = ++r;
        else
          break;
      } else {
        if (Og(n))
          break;
        {
          let l = n.nextSibling;
          for (; l && Ho(l, 1); )
            o = l.parentNode, s = Ne(l) + 1, l = l.nextSibling;
          if (l)
            n = l, r = 0, i = Re(n);
          else {
            if (n = n.parentNode, n == t.dom)
              break;
            r = i = 0;
          }
        }
      }
    o && Qu(t, o, s);
  }
  function Og(t) {
    for (let e = t; e; e = e.parentNode) {
      let n = e.pmViewDesc;
      if (n)
        return n.node ? n.node.isBlock : !1;
    }
    return !1;
  }
  function vC(t, e) {
    for (; t && e == t.childNodes.length && !Xo(t); )
      e = Ne(t) + 1, t = t.parentNode;
    for (; t && e < t.childNodes.length; ) {
      let n = t.childNodes[e];
      if (ge(n))
        return n;
      if ($(n) && n.contentEditable == "false")
        break;
      t = n, e = 0;
    }
  }
  function EC(t, e) {
    for (; t && !e && !Xo(t); )
      e = Ne(t), t = t.parentNode;
    for (; t && e; ) {
      let n = t.childNodes[e - 1];
      if (ge(n))
        return n;
      if ($(n) && n.contentEditable == "false")
        break;
      t = n, e = t.childNodes.length;
    }
  }
  function Qu(t, e, n) {
    if (!ge(e)) {
      let s, l;
      (l = vC(e, n)) ? (e = l, n = 0) : (s = EC(e, n)) && (e = s, n = s.nodeValue.length);
    }
    let r = t.domSelection(), i = t.domSel.readRange();
    if (!r)
      return;
    Dl(i) ? r.collapse(e, n) : r.extend && (r.collapse(i.anchorNode, i.anchorOffset), r.extend(e, n)), t.domSel.ignore();
    let { state: o } = t;
    setTimeout(() => {
      t.state == o && t.domSel.sync();
    }, 50);
  }
  function Qm(t, e) {
    let n = t.state.doc.resolve(e);
    if (!(Be || wg) && n.parent.inlineContent) {
      let o = t.coordsAtPos(e);
      if (e > n.start()) {
        let s = t.coordsAtPos(e - 1), l = (s.top + s.bottom) / 2;
        if (l > o.top && l < o.bottom && Math.abs(s.left - o.left) > 1)
          return s.left < o.left ? "ltr" : "rtl";
      }
      if (e < n.end()) {
        let s = t.coordsAtPos(e + 1), l = (s.top + s.bottom) / 2;
        if (l > o.top && l < o.bottom && Math.abs(s.left - o.left) > 1)
          return s.left > o.left ? "ltr" : "rtl";
      }
    }
    let r = t.dom;
    for (let o = n.depth; o > 0; o--)
      if (n.node(o).isBlock) {
        r = t.nodeDOM(n.before(o)) || r;
        break;
      }
    return getComputedStyle(r).direction == "rtl" ? "rtl" : "ltr";
  }
  function Ym(t, e, n) {
    let r = t.state.selection;
    if (r instanceof j && !r.empty || n.indexOf("s") > -1 || ft && n.indexOf("m") > -1)
      return !1;
    let { $from: i, $to: o } = r;
    if (!i.parent.inlineContent || t.endOfTextblock(e < 0 ? "up" : "down")) {
      let s = Gu(t.state, e);
      if (s && s instanceof H)
        return An(t, s);
    }
    if (!i.parent.inlineContent) {
      let s = e < 0 ? i : o, l = r instanceof nt ? _.near(s, e) : _.findFrom(s, e);
      return l ? An(t, l) : !1;
    }
    return !1;
  }
  function Xm(t, e) {
    if (!(t.state.selection instanceof j))
      return !0;
    let { $head: n, $anchor: r, empty: i } = t.state.selection;
    if (!n.sameParent(r))
      return !0;
    if (!i)
      return !1;
    if (t.endOfTextblock(e > 0 ? "forward" : "backward"))
      return !0;
    let o = !n.textOffset && (e < 0 ? n.nodeBefore : n.nodeAfter);
    if (o && !o.isText) {
      let s = t.state.tr;
      return e < 0 ? s.delete(n.pos - o.nodeSize, n.pos) : s.delete(n.pos, n.pos + o.nodeSize), t.dispatch(s), !0;
    }
    return !1;
  }
  function Zm(t, e, n) {
    t.domObserver.stopped(() => e.contentEditable = n);
  }
  function OC(t) {
    if (!Fe || t.state.selection.$head.parentOffset > 0)
      return !1;
    let { focusNode: e, focusOffset: n } = t.domSel.readRange();
    if (e && $(e) && n == 0 && e.firstChild && $(e.firstChild) && e.firstChild.contentEditable == "false") {
      let r = e.firstChild;
      Zm(t, r, "true"), setTimeout(() => Zm(t, r, "false"), 20);
    }
    return !1;
  }
  function RC(t) {
    let e = "";
    return t.ctrlKey && (e += "c"), t.metaKey && (e += "m"), t.altKey && (e += "a"), t.shiftKey && (e += "s"), e;
  }
  function DC(t, e) {
    let n = e.keyCode, r = RC(e);
    if (n == 8 || ft && n == 72 && r == "c")
      return Xm(t, -1) || fi(t, -1);
    if (n == 46 && !e.shiftKey || ft && n == 68 && r == "c")
      return Xm(t, 1) || fi(t, 1);
    if (n == 13 || n == 27)
      return !0;
    if (n == 37 || ft && n == 66 && r == "c") {
      let i = n == 37 ? Qm(t, t.state.selection.from) == "ltr" ? -1 : 1 : -1;
      return Gm(t, i, r) || fi(t, i);
    } else if (n == 39 || ft && n == 70 && r == "c") {
      let i = n == 39 ? Qm(t, t.state.selection.from) == "ltr" ? 1 : -1 : 1;
      return Gm(t, i, r) || fi(t, i);
    } else {
      if (n == 38 || ft && n == 80 && r == "c")
        return Ym(t, -1, r) || fi(t, -1);
      if (n == 40 || ft && n == 78 && r == "c")
        return OC(t) || Ym(t, 1, r) || fi(t, 1);
      if (r == (ft ? "m" : "c") && (n == 66 || n == 73 || n == 89 || n == 90))
        return !0;
    }
    return !1;
  }
  function lc(t, e) {
    t.someProp("transformCopied", (p) => {
      e = p(e, t);
    });
    let n = [], { content: r, openStart: i, openEnd: o } = e;
    for (; i > 1 && o > 1 && r.childCount == 1 && r.firstChild.childCount == 1; ) {
      i--, o--;
      let p = r.firstChild;
      n.push(p.type.name, p.attrs != p.type.defaultAttrs ? p.attrs : null), r = p.content;
    }
    let s = t.someProp("clipboardSerializer") || xt.fromSchema(t.state.schema), l = Bg(), a = l.createElement("div");
    a.appendChild(s.serializeFragment(r, { document: l }));
    let u = a.firstChild, c, f = 0;
    for (; u && $(u) && (c = zg[u.nodeName.toLowerCase()]); ) {
      for (let p = c.length - 1; p >= 0; p--) {
        let d = l.createElement(c[p]);
        for (; a.firstChild; )
          d.appendChild(a.firstChild);
        a.appendChild(d), f++;
      }
      u = a.firstChild;
    }
    u && $(u) && u.setAttribute("data-pm-slice", `${i} ${o}${f ? ` -${f}` : ""} ${JSON.stringify(n)}`);
    let h = t.someProp("clipboardTextSerializer", (p) => p(e, t)) || e.content.textBetween(0, e.content.size, `

`);
    return { dom: a, text: h, slice: e };
  }
  function Rg(t, e, n, r, i) {
    let o = i.parent.type.spec.code, s, l;
    if (!n && !e)
      return null;
    let a = !!e && (r || o || !n);
    if (a) {
      if (t.someProp("transformPastedText", (h) => {
        e = h(e, o || r, t);
      }), o)
        return l = new E(A.from(t.state.schema.text(e.replace(/\r\n?/g, `
`))), 0, 0), t.someProp("transformPasted", (h) => {
          l = h(l, t, !0);
        }), l;
      let f = t.someProp("clipboardTextParser", (h) => h(e, i, r, t));
      if (f)
        l = f;
      else {
        let h = i.marks(), { schema: p } = t.state, d = xt.fromSchema(p);
        s = document.createElement("div"), e.split(/(?:\r\n?|\n)+/).forEach((m) => {
          let y = s.appendChild(document.createElement("p"));
          m && y.appendChild(d.serializeNode(p.text(m, h)));
        });
      }
    } else
      t.someProp("transformPastedHTML", (f) => {
        n = f(n, t);
      }), s = BC(n), Pl && FC(s);
    let u = s && s.querySelector("[data-pm-slice]"), c = u && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(u.getAttribute("data-pm-slice") || "");
    if (c && c[3])
      for (let f = +c[3]; f > 0; f--) {
        let h = s.firstChild;
        for (; h && !$(h); )
          h = h.nextSibling;
        if (!h)
          break;
        s = h;
      }
    if (l || (l = (t.someProp("clipboardParser") || t.someProp("domParser") || kt.fromSchema(t.state.schema)).parseSlice(s, {
      preserveWhitespace: !!(a || c),
      context: i,
      ruleFromNode(h) {
        return h.nodeName == "BR" && !h.nextSibling && h.parentNode && !PC.test(h.parentNode.nodeName) ? { ignore: !0 } : null;
      }
    })), c)
      l = _C(eg(l, +c[1], +c[2]), c[4]);
    else if (l = E.maxOpen(LC(l.content, i), !0), l.openStart || l.openEnd) {
      let f = 0, h = 0;
      for (let p = l.content.firstChild; f < l.openStart && !p.type.spec.isolating; f++, p = p.firstChild)
        ;
      for (let p = l.content.lastChild; h < l.openEnd && !p.type.spec.isolating; h++, p = p.lastChild)
        ;
      l = eg(l, f, h);
    }
    return t.someProp("transformPasted", (f) => {
      l = f(l, t, r);
    }), l;
  }
  var PC = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
  function LC(t, e) {
    if (t.childCount < 2)
      return t;
    for (let n = e.depth; n >= 0; n--) {
      let i = e.node(n).contentMatchAt(e.index(n)), o, s = [];
      if (t.forEach((l) => {
        if (!s)
          return;
        let a = i.findWrapping(l.type), u;
        if (!a)
          return s = null;
        if (u = s.length && o.length && Pg(a, o, l, s[s.length - 1], 0))
          s[s.length - 1] = u;
        else {
          s.length && (s[s.length - 1] = Lg(s[s.length - 1], o.length));
          let c = Dg(l, a);
          s.push(c), i = i.matchType(c.type), o = a;
        }
      }), s)
        return A.from(s);
    }
    return t;
  }
  function Dg(t, e, n = 0) {
    for (let r = e.length - 1; r >= n; r--)
      t = e[r].create(null, A.from(t));
    return t;
  }
  function Pg(t, e, n, r, i) {
    if (i < t.length && i < e.length && t[i] == e[i]) {
      let o = Pg(t, e, n, r.lastChild, i + 1);
      if (o)
        return r.copy(r.content.replaceChild(r.childCount - 1, o));
      if (r.contentMatchAt(r.childCount).matchType(i == t.length - 1 ? n.type : t[i + 1]))
        return r.copy(r.content.append(A.from(Dg(n, t, i + 1))));
    }
  }
  function Lg(t, e) {
    if (e == 0)
      return t;
    let n = t.content.replaceChild(t.childCount - 1, Lg(t.lastChild, e - 1)), r = t.contentMatchAt(t.childCount).fillBefore(A.empty, !0);
    return t.copy(n.append(r));
  }
  function Yu(t, e, n, r, i, o) {
    let s = e < 0 ? t.firstChild : t.lastChild, l = s.content;
    return t.childCount > 1 && (o = 0), i < r - 1 && (l = Yu(l, e, n, r, i + 1, o)), i >= n && (l = e < 0 ? s.contentMatchAt(0).fillBefore(l, o <= i).append(l) : l.append(s.contentMatchAt(s.childCount).fillBefore(A.empty, !0))), t.replaceChild(e < 0 ? 0 : t.childCount - 1, s.copy(l));
  }
  function eg(t, e, n) {
    return e < t.openStart && (t = new E(Yu(t.content, -1, e, t.openStart, 0, t.openEnd), e, t.openEnd)), n < t.openEnd && (t = new E(Yu(t.content, 1, n, t.openEnd, 0, 0), t.openStart, n)), t;
  }
  var zg = {
    thead: ["table"],
    tbody: ["table"],
    tfoot: ["table"],
    caption: ["table"],
    colgroup: ["table"],
    col: ["table", "colgroup"],
    tr: ["table", "tbody"],
    td: ["table", "tbody", "tr"],
    th: ["table", "tbody", "tr"]
  };
  function Bg() {
    return document.implementation.createHTMLDocument("title");
  }
  var Vo = null;
  function zC(t) {
    let e = window.trustedTypes;
    if (!e)
      return t;
    if (!Vo) {
      if (Vo = e.defaultPolicy)
        try {
          return Vo.createHTML(t);
        } catch {
        }
      Vo = e.createPolicy("ProseMirrorClipboard", { createHTML: (n) => n });
    }
    return Vo.createHTML(t);
  }
  function BC(t) {
    let e = /^(\s*<meta [^>]*>)*/.exec(t);
    e && (t = t.slice(e[0].length));
    let n = Bg(), r = n.body, i = /<([a-z][^>\s]+)/i.exec(t), o;
    if ((o = i && zg[i[1].toLowerCase()]) && (t = o.map((s) => "<" + s + ">").join("") + t + o.map((s) => "</" + s + ">").reverse().join("")), r.innerHTML = zC(t), o)
      for (let s = 0; s < o.length; s++)
        r = r.querySelector(o[s]) || r;
    for (let s = 0; s < n.styleSheets.length; s++) {
      let l = n.styleSheets[s];
      for (let a = 0; a < l.rules.length; a++) {
        let u = l.rules[a];
        if (u instanceof CSSStyleRule) {
          let c = r.querySelectorAll(u.selectorText);
          for (let f = 0; f < c.length; f++)
            c[f].style.cssText += u.style.cssText;
        }
      }
    }
    return r;
  }
  function FC(t) {
    let e = t.querySelectorAll(Be ? "span:not([class]):not([style])" : "span.Apple-converted-space");
    for (let n = 0; n < e.length; n++) {
      let r = e[n];
      r.childNodes.length == 1 && r.textContent == "\xA0" && r.parentNode && r.parentNode.replaceChild(t.ownerDocument.createTextNode(" "), r);
    }
  }
  function _C(t, e) {
    if (!t.size)
      return t;
    let n = t.content.firstChild.type.schema, r;
    try {
      r = JSON.parse(e);
    } catch {
      return t;
    }
    let { content: i, openStart: o, openEnd: s } = t;
    for (let l = r.length - 2; l >= 0; l -= 2) {
      let a = n.nodes[r[l]];
      if (!a || a.hasRequiredAttrs() || !a.createAndFill(null, i))
        break;
      try {
        i = A.from(a.create(r[l + 1], i));
      } catch {
        break;
      }
      o++, s++;
    }
    return new E(i, o, s);
  }
  var rt = class t {
    constructor(e, n, r, i) {
      this.anchorNode = e, this.anchorOffset = n, this.focusNode = r, this.focusOffset = i;
    }
    static from(e) {
      return e instanceof t ? e : new t(e.anchorNode, e.anchorOffset, e.focusNode, e.focusOffset);
    }
    eq(e) {
      return e.anchorNode == this.anchorNode && e.anchorOffset == this.anchorOffset && e.focusNode == this.focusNode && e.focusOffset == this.focusOffset;
    }
  };
  rt.null = new rt(null, 0, null, 0);
  var Xu = class {
    constructor(e) {
      this.view = e, this.range = rt.null, this.active = !1, this.synced = !1, this.suppress = !1, this.currentDocument = null, this.onSelectionChange = this.onSelectionChange.bind(this);
    }
    ensureListener() {
      let e = this.view.dom.ownerDocument;
      e != this.currentDocument && (this.currentDocument && this.currentDocument.removeEventListener("selectionchange", this.onSelectionChange), this.currentDocument = e, e.addEventListener("selectionchange", this.onSelectionChange));
    }
    destroy() {
      this.currentDocument && (this.currentDocument.removeEventListener("selectionchange", this.onSelectionChange), this.currentDocument = null), this.active = !1, this.range = rt.null;
    }
    suppressChanges() {
      this.suppress = !0, setTimeout(() => this.suppress = !1, 50);
    }
    onSelectionChange() {
      if (this.suppress && this.view.hasFocus())
        return this.sync();
      this.read() && this.view.domObserver.flush(!1);
    }
    // Reads the active range from the DOM, if any.
    readRange() {
      let { view: e } = this, n = e.dom.isConnected !== !1 && e.domSelection();
      return n ? Fe && e.root.nodeType === 11 && iC(e.dom.ownerDocument) == e.dom ? rt.from($C(e, n) || n) : rt.from(n) : rt.null;
    }
    read() {
      this.ensureListener();
      let e = $g(this.view);
      if (!e) {
        this.active = !1, this.range = rt.null;
        return;
      }
      return this.active = !0, this.range.eq(e) ? !1 : (this.range = e, this.synced = !1, !0);
    }
    // Sync the DOM selection to the state selection
    sync(e = !1) {
      let { view: n } = this;
      n.docView && (this.ensureListener(), n.domObserver.stopped(() => {
        qC(n, n.state.selection);
        let r = n.state.selection;
        if (Fg(n)) {
          let { desc: i, start: o } = _g(n.docView, r.from, r.to, 0);
          n.cursorWrapper ? WC(n) : i instanceof Tl && i.spec.setSelection ? i.spec.setSelection(r.anchor - o, r.head - o, n.root) : VC(n, e, i, o), this.synced = this.active = !0;
        }
        r.visible == n.dom.classList.contains("ProseMirror-hideselection") && (r.visible ? n.dom.classList.remove("ProseMirror-hideselection") : (n.dom.classList.add("ProseMirror-hideselection"), HC(n))), this.range = this.readRange();
      }));
    }
    ignore(e = this.readRange()) {
      this.range = rt.from(e), this.synced = !0;
    }
    // Called when the editor is blurred
    deactivate() {
      this.range = rt.null, this.active = this.synced = !1;
    }
  };
  function $C(t, e) {
    if (e.getComposedRanges) {
      let i = e.getComposedRanges(t.root)[0];
      if (i)
        return tg(t, i);
    }
    let n;
    function r(i) {
      i.preventDefault(), i.stopImmediatePropagation(), n = i.getTargetRanges()[0];
    }
    return t.dom.addEventListener("beforeinput", r, !0), document.execCommand("indent"), t.dom.removeEventListener("beforeinput", r, !0), n ? tg(t, n) : null;
  }
  function tg(t, e) {
    let n = e.startContainer, r = e.startOffset, i = e.endContainer, o = e.endOffset, s = t.domAtPos(t.state.selection.anchor);
    return Ml(s.node, s.offset, i, o) && ([n, r, i, o] = [i, o, n, r]), new rt(n, r, i, o);
  }
  function ac(t, e, n = null) {
    let r = t.state.doc;
    if (!e.focusNode)
      return null;
    let i = t.docView.nearestDesc(e.focusNode), o = i && i.size == 0, s = t.docView.posFromDOM(e.focusNode, e.focusOffset, 1);
    if (s < 0)
      return null;
    let l = r.resolve(s), a, u;
    if (Dl(e)) {
      for (a = s; i && !i.node; )
        i = i.parent;
      if (i && i.node.isAtom && H.isSelectable(i.node) && i.parent && !(i.node.isInline && nC(e.focusNode, e.focusOffset, i.dom))) {
        let f = i.posBefore;
        u = new H(s == f ? l : r.resolve(f));
      } else if (wt && n == "key" && s > t.state.selection.to && $(e.focusNode) && e.focusOffset == e.focusNode.childNodes.length && i && i.posAtStart > t.state.selection.to)
        for (let f = e.focusNode; ; f = f.parentNode) {
          if (getComputedStyle(f).overflow != "visible") {
            u = _.findFrom(r.resolve(i.posAtStart), 1);
            break;
          }
          if (f == i.dom || f.nextSibling || !f.parentNode || !$(f.parentNode))
            break;
        }
    } else {
      if (e instanceof t.dom.ownerDocument.defaultView.Selection && e.rangeCount > 1) {
        let f = s, h = s;
        for (let p = 0; p < e.rangeCount; p++) {
          let d = e.getRangeAt(p);
          f = Math.min(f, t.docView.posFromDOM(d.startContainer, d.startOffset, 1)), h = Math.max(h, t.docView.posFromDOM(d.endContainer, d.endOffset, -1));
        }
        if (f < 0)
          return null;
        [a, s] = h == t.state.selection.anchor ? [h, f] : [f, h], l = r.resolve(s);
      } else
        a = t.docView.posFromDOM(e.anchorNode, e.anchorOffset, 1);
      if (a < 0)
        return null;
    }
    let c = r.resolve(a);
    if (!u) {
      let f = n == "pointer" || t.state.selection.head < l.pos && !o ? 1 : -1;
      u = yi(t, c, l, f);
    }
    return u;
  }
  function Fg(t) {
    return t.editable ? t.hasFocus() : Vg(t, t.domSel.readRange()) && (!document.activeElement || document.activeElement.contains(t.dom));
  }
  function VC(t, e, n, r) {
    let i = t.state.selection, { anchor: o, head: s } = i, l, a;
    ng && !(i instanceof j) && (i.$from.parent.inlineContent || (l = rg(t, i.from)), !i.empty && !i.$from.parent.inlineContent && (a = rg(t, i.to)));
    let u = n.domFromPos(o - r, o > r ? -1 : 1), c = s == o ? u : n.domFromPos(s - r, s > r ? -1 : 1);
    jC(o, s, u, c, t, e), ng && (l && ig(l), a && ig(a));
  }
  function _g(t, e, n, r = 0) {
    for (let i = 0, o = r; i < t.children.length; i++) {
      let s = t.children[i], l = o + s.size;
      if (e > o && n < l)
        return _g(s, e, n, o + s.border);
      o = l;
    }
    return { desc: t, start: r };
  }
  function jC(t, e, n, r, i, o) {
    let s = !1;
    if ((wt || Fe) && t == e) {
      let { node: a, offset: u } = n;
      if (ge(a)) {
        if (s = !!(u && a.nodeValue[u - 1] == `
`), s && u == a.nodeValue.length)
          for (let c = a, f; c; c = c.parentNode) {
            if (f = c.nextSibling) {
              f.nodeName == "BR" && (n = r = { node: f.parentNode, offset: Ne(f) + 1 });
              break;
            }
            let h = c.pmViewDesc;
            if (h && h.node && h.node.isBlock)
              break;
          }
      } else {
        let c = a.childNodes[u - 1];
        s = c && (c.nodeName == "BR" || c.contentEditable == "false");
      }
    }
    let l = i.domSel.readRange();
    if (wt && l.focusNode && l.focusNode != r.node && $(l.focusNode)) {
      let a = l.focusNode.childNodes[l.focusOffset];
      a && a.contentEditable == "false" && (o = !0);
    }
    !(o || s && Fe) && Ml(n.node, n.offset, l.anchorNode, l.anchorOffset) && Ml(r.node, r.offset, l.focusNode, l.focusOffset) || xg(i.domSelection(), {
      focusNode: r.node,
      focusOffset: r.offset,
      anchorNode: n.node,
      anchorOffset: n.offset
    });
  }
  var ng = Fe || Be && bg < 63;
  function rg(t, e) {
    let { node: n, offset: r } = t.docView.domFromPos(e, 0), i = r < n.childNodes.length ? n.childNodes[r] : null, o = r ? n.childNodes[r - 1] : null;
    if (Fe && i && i.contentEditable == "false")
      return $u(i);
    if ((!i || i.contentEditable == "false") && (!o || o.contentEditable == "false")) {
      if (i)
        return $u(i);
      if (o)
        return $u(o);
    }
  }
  function $u(t) {
    return t.contentEditable = "true", Fe && t.draggable && (t.draggable = !1, t.wasDraggable = !0), t;
  }
  function ig(t) {
    t.contentEditable = "false", t.wasDraggable && (t.draggable = !0, t.wasDraggable = null);
  }
  function HC(t) {
    let e = t.dom.ownerDocument;
    e.removeEventListener("selectionchange", t.input.hideSelectionGuard);
    let n = t.domSel.readRange(), r = n.anchorNode, i = n.anchorOffset;
    e.addEventListener("selectionchange", t.input.hideSelectionGuard = () => {
      (n.anchorNode != r || n.anchorOffset != i) && (e.removeEventListener("selectionchange", t.input.hideSelectionGuard), setTimeout(() => {
        (!Fg(t) || t.state.selection.visible) && t.dom.classList.remove("ProseMirror-hideselection");
      }, 20));
    });
  }
  function WC(t) {
    let e = t.domSelection();
    if (!e)
      return;
    let n = t.cursorWrapper.dom;
    n.nodeName == "IMG" ? e.collapse(n.parentNode, Ne(n) + 1) : e.collapse(n, 0);
  }
  function qC(t, e) {
    if (e instanceof H) {
      let n = t.docView.descAt(e.from);
      n != t.lastSelectedViewDesc && (og(t), n && n.selectNode(), t.lastSelectedViewDesc = n);
    } else
      og(t);
  }
  function og(t) {
    t.lastSelectedViewDesc && (t.lastSelectedViewDesc.parent && t.lastSelectedViewDesc.deselectNode(), t.lastSelectedViewDesc = void 0);
  }
  function yi(t, e, n, r) {
    let i = t.someProp("createSelectionBetween", (o) => o(t, e, n)) || j.between(e, n, r);
    return t.someProp("adjustSelectionFromDOM", (o) => {
      i = o(t, i);
    }), i;
  }
  function $g(t) {
    if (t.editable && !t.hasFocus())
      return null;
    let e = t.domSel.readRange();
    return e && Vg(t, e) ? e : null;
  }
  function Vg(t, e) {
    if (!e.anchorNode)
      return !1;
    try {
      return di(t.dom, e.anchorNode) && (t.editable || di(t.dom, e.focusNode));
    } catch {
      return !1;
    }
  }
  var _e = {}, $e = {}, KC = { touchstart: !0, touchmove: !0 }, Zu = class {
    constructor() {
      this.shiftKey = !1, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastKeyDispatched = !1, this.lastClick = { time: 0, x: 0, y: 0, type: "", button: 0 }, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = !1, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.badSafariComposition = !1, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = /* @__PURE__ */ Object.create(null), this.hideSelectionGuard = null;
    }
  };
  function JC(t) {
    for (let e in _e) {
      let n = _e[e];
      t.dom.addEventListener(e, t.input.eventHandlers[e] = (r) => {
        GC(t, r) && (t.input.composing && (r.type == "keydown" || r.type == "beforeinput") && r.isComposing === !1 && Wg(t, !0), !uc(t, r) && (t.editable || !(r.type in $e)) && n(t, r));
      }, KC[e] ? { passive: !0 } : void 0);
    }
    Fe && t.dom.addEventListener("input", () => null), ec(t);
  }
  function Ll(t, e) {
    t.input.lastSelectionOrigin = e, t.input.lastSelectionTime = Date.now();
  }
  function UC(t) {
    t.input.mouseDown && t.input.mouseDown.done(), t.domObserver.stop();
    for (let e in t.input.eventHandlers)
      t.dom.removeEventListener(e, t.input.eventHandlers[e]);
    clearTimeout(t.input.composingTimeout), clearTimeout(t.input.lastIOSEnterFallbackTimeout);
  }
  function ec(t) {
    t.someProp("handleDOMEvents", (e) => {
      for (let n in e)
        t.input.eventHandlers[n] || t.dom.addEventListener(n, t.input.eventHandlers[n] = (r) => uc(t, r));
    });
  }
  function uc(t, e) {
    return t.someProp("handleDOMEvents", (n) => {
      let r = n[e.type];
      return r ? r(t, e) || e.defaultPrevented : !1;
    });
  }
  function GC(t, e) {
    if (!e.bubbles)
      return !0;
    if (e.defaultPrevented)
      return !1;
    for (let n = e.target; n != t.dom; n = n.parentNode)
      if (!n || n.nodeType == 11 || n.pmViewDesc && n.pmViewDesc.stopEvent(e))
        return !1;
    return !0;
  }
  function QC(t, e) {
    !uc(t, e) && _e[e.type] && (t.editable || !(e.type in $e)) && _e[e.type](t, e);
  }
  function vn(t, e) {
    let { input: n } = t;
    return n.lastKeyDispatched || t.composing ? !1 : (n.lastKeyDispatched = !0, typeof e == "string" && (e = rC(e == "Backspace" ? 8 : 13, e)), t.someProp("handleKeyDown", (r) => r(t, e)));
  }
  $e.keydown = (t, e) => {
    let n = e;
    if (t.input.shiftKey = n.keyCode == 16 || n.shiftKey, t.input.lastKeyCode = n.keyCode, t.input.lastKeyCodeTime = Date.now(), t.input.lastKeyDispatched = !1, !(en && Be && n.keyCode == 13)) {
      if (gi && n.keyCode == 13 && !n.ctrlKey && !n.altKey && !n.metaKey) {
        let r = Date.now();
        t.input.lastIOSEnter = r, t.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
          t.input.lastIOSEnter == r && (vn(t, "Enter"), t.input.lastIOSEnter = 0);
        }, 200);
        return;
      }
      n.keyCode != 229 && t.domObserver.forceFlush(!0), vn(t, n) || DC(t, n) ? n.preventDefault() : Ll(t, "key");
    }
  };
  $e.keyup = (t, e) => {
    e.keyCode == 16 && (t.input.shiftKey = !1);
  };
  $e.keypress = (t, e) => {
    let n = e;
    if (iS(t) || !n.charCode || n.ctrlKey && !n.altKey || ft && n.metaKey)
      return;
    if (t.someProp("handleKeyPress", (i) => i(t, n))) {
      n.preventDefault();
      return;
    }
    let r = t.state.selection;
    if (!(r instanceof j) || !r.$from.sameParent(r.$to)) {
      let i = String.fromCharCode(n.charCode), o = () => t.state.tr.insertText(i).scrollIntoView();
      !/[\r\n]/.test(i) && !t.someProp("handleTextInput", (s) => s(t, r.$from.pos, r.$to.pos, i, o)) && t.dispatch(o()), n.preventDefault();
    }
  };
  function Ko(t) {
    return { left: t.clientX, top: t.clientY };
  }
  function YC(t, e) {
    let n = e.x - t.clientX, r = e.y - t.clientY;
    return n * n + r * r < 100;
  }
  function cc(t, e, n, r, i) {
    if (r == -1)
      return !1;
    let o = t.state.doc.resolve(r);
    for (let s = o.depth + 1; s > 0; s--)
      if (t.someProp(e, (l) => s > o.depth ? l(t, n, o.nodeAfter, o.before(s), i, !0) : l(t, n, o.node(s), o.before(s), i, !1)))
        return !0;
    return !1;
  }
  function jg(t, e, n) {
    if (t.focused || t.focus(), t.state.selection.eq(e))
      return;
    let r = t.state.tr.setSelection(e);
    r.setMeta("pointer", !0), t.dispatch(r);
  }
  function XC(t, e) {
    if (e == -1)
      return !1;
    let n = t.state.doc.resolve(e), r = n.nodeAfter;
    return r && r.isAtom && H.isSelectable(r) ? (jg(t, new H(n)), !0) : !1;
  }
  function ZC(t, e) {
    if (e == -1)
      return !1;
    let n = t.state.selection, r, i;
    n instanceof H && (r = n.node);
    let o = t.state.doc.resolve(e);
    for (let s = o.depth + 1; s > 0; s--) {
      let l = s > o.depth ? o.nodeAfter : o.node(s);
      if (H.isSelectable(l)) {
        r && n.$from.depth > 0 && s >= n.$from.depth && o.before(n.$from.depth + 1) == n.$from.pos ? i = o.before(n.$from.depth) : i = o.before(s);
        break;
      }
    }
    return i != null ? (jg(t, H.create(t.state.doc, i)), !0) : !1;
  }
  function eS(t, e, n, r, i) {
    return cc(t, "handleClickOn", e, n, r) || t.someProp("handleClick", (o) => o(t, e, r)) || (i ? ZC(t, n) : XC(t, n));
  }
  function tS(t, e, n, r) {
    return cc(t, "handleDoubleClickOn", e, n, r) || t.someProp("handleDoubleClick", (i) => i(t, e, r));
  }
  function nS(t, e, n, r) {
    return cc(t, "handleTripleClickOn", e, n, r) || t.someProp("handleTripleClick", (i) => i(t, e, r));
  }
  function sg(t, e, n) {
    if (e == -1)
      return t.inlineContent ? j.create(t, 0, t.content.size) : null;
    let r = t.resolve(e);
    for (let i = r.depth + 1; i > 0; i--) {
      let o = i > r.depth ? r.nodeAfter : r.node(i), s = r.before(i);
      if (o.inlineContent)
        return j.create(t, s + 1, s + 1 + o.content.size);
      if (n && H.isSelectable(o))
        return H.create(t, s);
    }
    return null;
  }
  var tc = /[\w_\u00a1-\uffff]+/g;
  try {
    tc = new RegExp("[\\p{L}\\p{N}_]+", "gu");
  } catch {
  }
  function lg(t, e) {
    let n = t.resolve(e), r = n.node(), i = "", o = e, s = e;
    for (let m = n.indexAfter(), y = !1; m > 0; m--) {
      let g = r.child(m - 1);
      if (!g.text)
        break;
      let M = o == e ? e - n.posAtIndex(m - 1) : g.text.length, w = M;
      for (; w > 0; w--)
        if (/\S/.test(g.text[w - 1]))
          y = !0;
        else if (y)
          break;
      if (i = g.text.slice(w, M) + i, o -= M - w, w || o < e - 50)
        break;
    }
    for (let m = n.index(), y = !1; m < r.childCount; m++) {
      let g = r.child(m);
      if (!g.text)
        break;
      let M = s == e ? e - n.posAtIndex(m) : 0, w = M;
      for (; w < g.text.length; w++)
        if (/\S/.test(g.text[w]))
          y = !0;
        else if (y)
          break;
      if (i += g.text.slice(M, w), s += w - M, w < g.text.length || s > e + 50)
        break;
    }
    let l = o, a = s;
    if (Intl.Segmenter) {
      for (let m of new Intl.Segmenter(void 0, { granularity: "word" }).segment(i))
        if (m.isWordLike) {
          let y = m.index + o, g = y + m.segment.length;
          if (g < e)
            l = g;
          else if (y > e) {
            a = y;
            break;
          } else
            return j.create(t, y, g);
        }
    } else {
      tc.lastIndex = 0;
      for (let m; m = tc.exec(i); ) {
        let y = m.index + o, g = y + m[0].length;
        if (g < e)
          l = g;
        else if (y > e) {
          a = y;
          break;
        } else
          return j.create(t, y, g);
      }
    }
    let u = i.slice(l - o, e - o), c = i.slice(e - o, a - o), f = /\S*$/.exec(u)[0].length, h = /^\S*/.exec(c)[0].length;
    if (f || h)
      return j.create(t, e - f, e + h);
    let p = /\s*$/.exec(u)[0].length, d = /^\s*/.exec(c)[0].length;
    return j.create(t, e - p, e + d);
  }
  var Hg = ft ? "metaKey" : "ctrlKey";
  _e.mousedown = (t, e) => {
    let n = e, r = Date.now();
    if (t.input.shiftKey = n.shiftKey, t.input.lastTouch > r - 500)
      return !1;
    cr(t);
    let i = "singleClick";
    r - t.input.lastClick.time < 500 && YC(n, t.input.lastClick) && !n[Hg] && t.input.lastClick.button == n.button && (t.input.lastClick.type == "singleClick" ? i = "doubleClick" : t.input.lastClick.type == "doubleClick" && (i = "tripleClick")), t.input.lastClick = { time: r, x: n.clientX, y: n.clientY, type: i, button: n.button }, t.input.mouseDown && t.input.mouseDown.done();
    let o = t.posAtCoords(Ko(n));
    if (o)
      if (n.button == 0) {
        if (!t.hasFocus()) {
          Mg(t.dom);
          let l = t.root.activeElement;
          l && !l.contains(t.dom) && l.blur();
        }
        (t.input.mouseDown = new nc(t, o, n, i)).mightDrag || n.preventDefault();
      } else
        Ll(t, "pointer");
  };
  var nc = class {
    constructor(e, n, r, i) {
      var o;
      this.view = e, this.startPos = n, this.event = r, this.type = i, this.didMove = !1, this.lastPos = -1, this.anchorRange = null, this.startDoc = e.state.doc, this.selectNode = !!r[Hg], this.extend = r.shiftKey, this.anchorDoc = this.startDoc;
      let s = ag(e);
      if (this.extend) {
        let l = e.state.selection;
        this.anchorRange = l instanceof H ? { from: l.from, to: l.to } : { from: l.anchor, to: l.anchor };
        let a = l instanceof H ? e.nodeDOM(l.from).getBoundingClientRect() : e.coordsAtPos(l.anchor);
        this.anchorOffset = {
          x: (a.left + a.right) / 2 - s.x,
          y: (a.top + a.bottom) / 2 - s.y
        };
      } else
        this.anchorOffset = { x: r.clientX - s.x, y: r.clientY - s.y };
      if (i == "singleClick") {
        let { selection: l } = e.state, a, u, c = !1;
        if (l instanceof H && l.from <= n.pos && l.to >= n.pos)
          u = l.from, a = l.node, c = !0;
        else if (n.inside > -1)
          a = e.state.doc.nodeAt(n.inside), u = n.inside;
        else {
          let f = e.state.doc.resolve(n.pos);
          a = f.parent, u = f.depth ? f.before() : -1;
        }
        if (c || u > -1 && a.type.spec.draggable && a.type.spec.selectable !== !1) {
          let f = (o = e.docView.descAt(u)) === null || o === void 0 ? void 0 : o.nodeDOM;
          this.mightDrag = {
            node: a,
            elt: f,
            pos: u,
            addAttr: !1
          }, f && !f.draggable && (this.mightDrag.addAttr = !0, e.domObserver.stopped(() => f.draggable = !0));
        } else
          this.mightDrag = rS(e, r);
      } else
        this.mightDrag = !1;
      e.root.addEventListener("mouseup", this.up = this.up.bind(this)), e.root.addEventListener("mousemove", this.move = this.move.bind(this)), this.mightDrag || this.select(this.startPos, !0);
    }
    done() {
      this.view.root.removeEventListener("mouseup", this.up), this.view.root.removeEventListener("mousemove", this.move), this.view.input.mouseDown == this && (this.view.input.mouseDown = null), typeof this.mightDrag == "object" && this.mightDrag.addAttr && this.view.domObserver.stopped(() => this.mightDrag.elt.removeAttribute("draggable"));
    }
    maybeRunHandler(e, n) {
      return (this.type == "singleClick" ? eS : this.type == "doubleClick" ? tS : nS)(this.view, e.pos, e.inside, n, this.selectNode);
    }
    up(e) {
      if (this.done(), !this.view.dom.contains(e.target))
        return;
      let n = this.startPos;
      this.view.state.doc != this.startDoc && (n = this.view.posAtCoords(Ko(e))), n && (this.didMove || this.maybeRunHandler(n, e) || this.select(n, !0), e.preventDefault());
    }
    move(e) {
      if (e.buttons == 0) {
        this.done();
        return;
      }
      if (!this.didMove && (Math.abs(this.event.x - e.clientX) > 8 || Math.abs(this.event.y - e.clientY) > 8) && (this.didMove = !0, this.mightDrag = !1), !this.mightDrag) {
        let n = this.view.posAtCoords(Ko(e));
        n && this.select(n, !1);
      }
      e.preventDefault();
    }
    select(e, n) {
      if (e.pos == this.lastPos)
        return;
      this.lastPos = e.pos;
      let { view: r } = this, { doc: i } = r.state, o = this.type == "singleClick" ? ug(r, i, e) : this.type == "doubleClick" ? lg(i, e.pos) : sg(i, e.inside, n);
      o && (n && !this.extend ? this.anchorRange = o : (!n || this.extend) && (i.eq(this.anchorDoc) || this.restoreAnchor(), this.anchorRange && this.anchorRange.from < o.from ? o = yi(r, i.resolve(this.anchorRange.from), i.resolve(o.to)) : this.anchorRange && this.anchorRange.to > o.to && (o = yi(r, i.resolve(this.anchorRange.to), i.resolve(o.from)))), o.eq(r.state.selection) || r.dispatch(r.state.tr.setSelection(o).setMeta("pointer", !0).scrollIntoView()));
    }
    restoreAnchor() {
      let e = ag(this.view), n = this.view.posAtCoords({ left: this.anchorOffset.x + e.x, top: this.anchorOffset.y + e.y });
      if (!n)
        this.anchorRange = null;
      else {
        let { doc: r } = this.view.state;
        this.anchorRange = this.type == "singleClick" ? ug(this.view, r, n) : this.type == "doubleClick" ? lg(r, n.pos) : sg(r, n.inside, !1), this.anchorDoc = this.view.state.doc;
      }
    }
  };
  function ag(t) {
    let e = t.dom.getBoundingClientRect();
    return { x: e.left - t.dom.scrollLeft, y: e.top - t.dom.scrollTop };
  }
  function ug(t, e, n) {
    if (n.inside > -1) {
      let i = e.nodeAt(n.inside);
      if (i.isAtom && H.isSelectable(i))
        return H.create(e, n.inside);
    }
    let r = e.resolve(n.pos);
    return yi(t, r, r);
  }
  function rS(t, e) {
    let { selection: n } = t.state;
    if (n.empty)
      return !1;
    let r = t.domSelection();
    if (!r || r.rangeCount == 0)
      return !0;
    let i = r.getRangeAt(0).getClientRects();
    for (let o = 0; o < i.length; o++) {
      let s = i[o];
      if (s.left <= e.clientX && s.right >= e.clientX && s.top <= e.clientY && s.bottom >= e.clientY)
        return !0;
    }
    return !1;
  }
  _e.touchstart = (t) => {
    t.input.lastTouch = Date.now(), cr(t), Ll(t, "pointer");
  };
  _e.touchmove = (t) => {
    t.input.lastTouch = Date.now(), Ll(t, "pointer");
  };
  _e.contextmenu = (t) => cr(t);
  function iS(t, e) {
    return t.composing ? !0 : Fe && Math.abs(Date.now() - t.input.compositionEndedAt) < 500 ? (t.input.compositionEndedAt = -2e8, !0) : !1;
  }
  var oS = en ? 5e3 : -1;
  $e.compositionstart = $e.compositionupdate = (t) => {
    if (!t.composing) {
      t.domObserver.flush();
      let { state: e } = t, n = e.selection.$to;
      if (e.selection instanceof j && e.selection.empty && (e.storedMarks || !n.textOffset && n.parentOffset && n.nodeBefore.marks.some((r) => r.type.spec.inclusive === !1) || Be && wg && sS(t)))
        t.markCursor = t.state.storedMarks || n.marks(), cr(t, !0), t.markCursor = null;
      else if (cr(t, !e.selection.empty), wt && t.domSel.active && e.selection.empty && n.parentOffset && !n.textOffset && n.nodeBefore.marks.length)
        for (let { focusNode: r, focusOffset: i } = t.domSel.range; r && $(r) && i != 0; ) {
          let o = i < 0 ? r.lastChild : r.childNodes[i - 1];
          if (!o)
            break;
          if (ge(o)) {
            let s = t.domSelection();
            s && s.collapse(o, o.nodeValue.length);
            break;
          } else
            r = o, i = -1;
        }
      t.input.composing = !0;
    }
    qg(t, oS);
  };
  function sS(t) {
    let { focusNode: e, focusOffset: n } = t.domSel.range;
    if (!e || !$(e) || n >= e.childNodes.length)
      return !1;
    let r = e.childNodes[n];
    return $(r) && r.contentEditable == "false";
  }
  $e.compositionend = (t, e) => {
    t.composing && Wg(t);
  };
  function Wg(t, e = !1) {
    t.input.composing = !1, t.input.compositionEndedAt = Date.now(), t.input.compositionPendingChanges = t.domObserver.pendingRecords().length ? t.input.compositionID : 0, t.input.compositionNode = null, t.input.badSafariComposition ? t.domObserver.forceFlush() : t.input.compositionPendingChanges && Promise.resolve().then(() => t.domObserver.flush()), t.input.compositionID++, e ? cr(t) : qg(t, 20);
  }
  function qg(t, e) {
    clearTimeout(t.input.composingTimeout), e > -1 && (t.input.composingTimeout = setTimeout(() => cr(t), e));
  }
  function Kg(t) {
    t.composing && (t.input.composing = !1, t.input.compositionEndedAt = Date.now());
    for (let e; e = t.input.compositionNodes.pop(); )
      e.markParentDamage();
  }
  function lS(t) {
    let e = t.domSel.range;
    if (!t.domSel.active || !e.focusNode)
      return null;
    let n = eC(e.focusNode, e.focusOffset), r = tC(e.focusNode, e.focusOffset);
    if (n && r && n != r) {
      let i = r.pmViewDesc, o = t.domObserver.lastChangedTextNode;
      if (n == o || r == o)
        return o;
      if (!i || !i.isText(r.nodeValue))
        return r;
      if (t.input.compositionNode == r) {
        let s = n.pmViewDesc;
        if (!(!s || !s.isText(n.nodeValue)))
          return r;
      }
    }
    return n || r;
  }
  function cr(t, e = !1) {
    if (!(en && t.domObserver.flushingSoon >= 0) && (t.domObserver.forceFlush(), Kg(t), e || t.docView && t.docView.damage)) {
      let n = ac(t, t.domSel.readRange()), r = t.state.selection;
      n && !n.eq(r) ? t.dispatch(t.state.tr.setSelection(n)) : (t.markCursor || e) && !r.$from.node(r.$from.sharedDepth(r.to)).inlineContent ? t.dispatch(t.state.tr.deleteSelection()) : t.updateState(t.state);
    }
  }
  function aS(t, e) {
    if (!t.dom.parentNode)
      return;
    let n = t.dom.parentNode.appendChild(document.createElement("div"));
    n.appendChild(e), n.style.cssText = "position: fixed; left: -10000px; top: 10px";
    let r = getSelection(), i = document.createRange();
    i.selectNodeContents(e), t.dom.blur(), r.removeAllRanges(), r.addRange(i), setTimeout(() => {
      n.parentNode && n.parentNode.removeChild(n), t.focus();
    }, 50);
  }
  var Jo = gi && sC < 604;
  _e.copy = $e.cut = (t, e) => {
    let n = e, r = t.state.selection, i = n.type == "cut";
    if (r.empty)
      return;
    let o = Jo ? null : n.clipboardData, s = r.content(), { dom: l, text: a } = lc(t, s);
    o ? (n.preventDefault(), o.clearData(), o.setData("text/html", l.innerHTML), o.setData("text/plain", a)) : aS(t, l), i && t.dispatch(t.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
  };
  function uS(t) {
    return t.openStart == 0 && t.openEnd == 0 && t.content.childCount == 1 ? t.content.firstChild : null;
  }
  function cS(t, e) {
    if (!t.dom.parentNode)
      return;
    let n = t.input.shiftKey || t.state.selection.$from.parent.type.spec.code, r = t.dom.parentNode.appendChild(document.createElement(n ? "textarea" : "div"));
    n || (r.contentEditable = "true"), r.style.cssText = "position: fixed; left: -10000px; top: 10px", r.focus();
    let i = t.input.shiftKey && t.input.lastKeyCode != 45;
    setTimeout(() => {
      t.focus(), r.parentNode && r.parentNode.removeChild(r), n ? Uo(t, r.value, null, i, e) : Uo(t, r.textContent, r.innerHTML, i, e);
    }, 50);
  }
  function Uo(t, e, n, r, i) {
    let o = Rg(t, e, n, r, t.state.selection.$from);
    if (t.someProp("handlePaste", (a) => a(t, i, o || E.empty)))
      return !0;
    if (!o)
      return !1;
    let s = uS(o), l = s ? t.state.tr.replaceSelectionWith(s, r) : t.state.tr.replaceSelection(o);
    return t.dispatch(l.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0;
  }
  function Jg(t) {
    let e = t.getData("text/plain") || t.getData("Text");
    if (e)
      return e;
    let n = t.getData("text/uri-list");
    return n ? n.replace(/\r?\n/g, " ") : "";
  }
  $e.paste = (t, e) => {
    let n = e;
    if (t.composing && !en)
      return;
    let r = Jo ? null : n.clipboardData, i = t.input.shiftKey && t.input.lastKeyCode != 45;
    r && Uo(t, Jg(r), r.getData("text/html"), i, n) ? n.preventDefault() : cS(t, n);
  };
  var vl = class {
    constructor(e, n, r) {
      this.slice = e, this.move = n, this.node = r;
    }
  }, fS = ft ? "altKey" : "ctrlKey";
  function Ug(t, e) {
    let n;
    return t.someProp("dragCopies", (r) => {
      n = n || r(e);
    }), n != null ? !n : !e[fS];
  }
  _e.dragstart = (t, e) => {
    let n = e, r = t.input.mouseDown;
    if (r && r.done(), !n.dataTransfer)
      return;
    let i = t.state.selection, o = i.empty ? null : t.posAtCoords(Ko(n)), s;
    if (!(o && o.pos >= i.from && o.pos <= (i instanceof H ? i.to - 1 : i.to))) {
      if (r && typeof r.mightDrag == "object")
        s = H.create(t.state.doc, r.mightDrag.pos);
      else if (n.target && $(n.target)) {
        let f = t.docView.nearestDesc(n.target, !0);
        f && f.node.type.spec.draggable && f != t.docView && (s = H.create(t.state.doc, f.posBefore));
      }
    }
    let l = (s || t.state.selection).content(), { dom: a, text: u, slice: c } = lc(t, l);
    (!n.dataTransfer.files.length || !Be || bg > 120) && n.dataTransfer.clearData(), n.dataTransfer.setData(Jo ? "Text" : "text/html", a.innerHTML), n.dataTransfer.effectAllowed = "copyMove", Jo || n.dataTransfer.setData("text/plain", u), t.dragging = new vl(c, Ug(t, n), s);
  };
  _e.dragend = (t) => {
    let e = t.dragging;
    window.setTimeout(() => {
      t.dragging == e && (t.dragging = null);
    }, 50);
  };
  $e.dragover = $e.dragenter = (t, e) => e.preventDefault();
  $e.drop = (t, e) => {
    try {
      hS(t, e, t.dragging);
    } finally {
      t.dragging = null;
    }
  };
  function hS(t, e, n) {
    if (!e.dataTransfer)
      return;
    let r = t.posAtCoords(Ko(e));
    if (!r)
      return;
    let i = t.state.doc.resolve(r.pos), o = n && n.slice;
    o ? t.someProp("transformPasted", (p) => {
      o = p(o, t, !1);
    }) : o = Rg(t, Jg(e.dataTransfer), Jo ? null : e.dataTransfer.getData("text/html"), !1, i);
    let s = !!(n && Ug(t, e));
    if (t.someProp("handleDrop", (p) => p(t, e, o || E.empty, s))) {
      e.preventDefault();
      return;
    }
    if (!o)
      return;
    e.preventDefault();
    let l = o ? tm(t.state.doc, i.pos, o) : i.pos;
    l == null && (l = i.pos);
    let a = t.state.tr;
    if (s) {
      let { node: p } = n;
      p ? p.replace(a) : a.deleteSelection();
    }
    let u = a.mapping.map(l), c = o.openStart == 0 && o.openEnd == 0 && o.content.childCount == 1, f = a.doc;
    if (c ? a.replaceRangeWith(u, u, o.content.firstChild) : a.replaceRange(u, u, o), a.doc.eq(f))
      return;
    let h = a.doc.resolve(u);
    if (c && H.isSelectable(o.content.firstChild) && h.nodeAfter && h.nodeAfter.sameMarkup(o.content.firstChild))
      a.setSelection(new H(h));
    else {
      let p = a.mapping.map(l);
      a.mapping.maps[a.mapping.maps.length - 1].forEach((d, m, y, g) => p = g), a.setSelection(yi(t, h, a.doc.resolve(p)));
    }
    t.focus(), t.dispatch(a.setMeta("uiEvent", "drop"));
  }
  _e.focus = (t) => {
    if (t.input.lastFocus = Date.now(), !t.focused && (t.domObserver.stopped(() => t.dom.classList.add("ProseMirror-focused")), t.focused = !0, t.domSel.read(), !t.domSel.synced)) {
      let e = t.domSel.range;
      setTimeout(() => {
        let n = t.domSel.readRange();
        n && e.eq(n) && t.domSel.sync();
      }, 20);
    }
  };
  _e.blur = (t, e) => {
    let n = e;
    t.focused && (t.domObserver.stopped(() => t.dom.classList.remove("ProseMirror-focused")), n.relatedTarget && t.dom.contains(n.relatedTarget) && t.domSel.deactivate(), t.focused = !1);
  };
  _e.beforeinput = (t, e) => {
    if (en && e.inputType == "deleteContentBackward") {
      t.domObserver.flushSoon();
      let { domChangeCount: r } = t.input;
      setTimeout(() => {
        if (t.input.domChangeCount != r || t.domObserver.pendingRecords().length || (t.dom.blur(), t.focus(), vn(t, "Backspace")))
          return;
        let { $cursor: i } = t.state.selection;
        i && i.pos > 0 && t.dispatch(t.state.tr.delete(i.pos - 1, i.pos).scrollIntoView());
      }, 50);
    }
  };
  for (let t in $e)
    _e[t] = $e[t];
  function Go(t, e) {
    if (t == e)
      return !0;
    for (let n in t)
      if (t[n] !== e[n])
        return !1;
    for (let n in e)
      if (!(n in t))
        return !1;
    return !0;
  }
  var Qo = class {
    constructor(e) {
      this.frag = e, this.index = 0, this.off = 0;
    }
    nodeAt(e) {
      for (; this.off <= e && this.index < this.frag.childCount; ) {
        let n = this.frag.child(this.index);
        if (this.off == e)
          return n;
        this.off += n.nodeSize, this.index++;
      }
      return null;
    }
  }, El = class t {
    constructor(e, n) {
      this.toDOM = e, this.spec = n || ar, this.side = this.spec.side || 0;
    }
    map(e, n, r, i) {
      let { pos: o, deleted: s } = e.mapResult(n.from + i, this.side < 0 ? -1 : 1);
      return s ? null : new ye(o - r, o - r, this);
    }
    valid() {
      return !0;
    }
    eq(e) {
      return this == e || e instanceof t && (this.spec.key && this.spec.key == e.spec.key || this.toDOM == e.toDOM && Go(this.spec, e.spec));
    }
    destroy(e) {
      this.spec.destroy && this.spec.destroy(e);
    }
  }, lr = class t {
    constructor(e, n) {
      this.attrs = e, this.spec = n || ar;
    }
    map(e, n, r, i) {
      let o = e.map(n.from + i, this.spec.inclusiveStart ? -1 : 1) - r, s = e.map(n.to + i, this.spec.inclusiveEnd ? 1 : -1) - r;
      return o >= s ? null : new ye(o, s, this);
    }
    valid(e, n) {
      return n.from < n.to;
    }
    eq(e) {
      return this == e || e instanceof t && Go(this.attrs, e.attrs) && Go(this.spec, e.spec);
    }
    static is(e) {
      return e.type instanceof t;
    }
    destroy() {
    }
  }, rc = class t {
    constructor(e, n) {
      this.attrs = e, this.spec = n || ar;
    }
    map(e, n, r, i) {
      let o = e.mapResult(n.from + i, 1);
      if (o.deleted)
        return null;
      let s = e.mapResult(n.to + i, -1);
      return s.deleted || s.pos <= o.pos ? null : new ye(o.pos - r, s.pos - r, this);
    }
    valid(e, n, r) {
      let i = r.nodeAt(n.from);
      return !!i && !i.isText && n.from + i.nodeSize == n.to;
    }
    eq(e) {
      return this == e || e instanceof t && Go(this.attrs, e.attrs) && Go(this.spec, e.spec);
    }
    destroy() {
    }
  }, ye = class t {
    /**
    @internal
    */
    constructor(e, n, r) {
      this.from = e, this.to = n, this.type = r;
    }
    /**
    @internal
    */
    copy(e, n) {
      return new t(e, n, this.type);
    }
    /**
    @internal
    */
    eq(e, n = 0) {
      return this.type.eq(e.type) && this.from + n == e.from && this.to + n == e.to;
    }
    /**
    @internal
    */
    map(e, n, r) {
      return this.type.map(e, this, n, r);
    }
    /**
    Creates a widget decoration, which is a DOM node that's shown in
    the document at the given position. It is recommended that you
    delay rendering the widget by passing a function that will be
    called when the widget is actually drawn in a view, but you can
    also directly pass a DOM node. `getPos` can be used to find the
    widget's current document position.
    */
    static widget(e, n, r) {
      return new t(e, e, new El(n, r));
    }
    /**
    Creates an inline decoration, which adds the given attributes to
    each inline node between `from` and `to`.
    */
    static inline(e, n, r, i) {
      return new t(e, n, new lr(r, i));
    }
    /**
    Creates a node decoration. `from` and `to` should point precisely
    before and after a node in the document. That node, and only that
    node, will receive the given attributes.
    */
    static node(e, n, r, i) {
      return new t(e, n, new rc(r, i));
    }
    /**
    The spec provided when creating this decoration. Can be useful
    if you've stored extra information in that object.
    */
    get spec() {
      return this.type.spec;
    }
    /**
    @internal
    */
    get inline() {
      return this.type instanceof lr;
    }
    /**
    @internal
    */
    get widget() {
      return this.type instanceof El;
    }
  }, hi = [], ar = {}, ae = class t {
    /**
    @internal
    */
    constructor(e, n) {
      this.local = e.length ? e : hi, this.children = n.length ? n : hi;
    }
    /**
    Create a set of decorations, using the structure of the given
    document. This will consume (modify) the `decorations` array, so
    you must make a copy if you want need to preserve that.
    */
    static create(e, n) {
      return n.length ? Rl(n, e, 0, ar) : Oe;
    }
    /**
    Find all decorations in this set which touch the given range
    (including decorations that start or end directly at the
    boundaries) and match the given predicate on their spec. When
    `start` and `end` are omitted, all decorations in the set are
    considered. When `predicate` isn't given, all decorations are
    assumed to match.
    */
    find(e, n, r) {
      let i = [];
      return this.findInner(e ?? 0, n ?? 1e9, i, 0, r), i;
    }
    findInner(e, n, r, i, o) {
      for (let s = 0; s < this.local.length; s++) {
        let l = this.local[s];
        if (l.from > n)
          break;
        l.to >= e && (!o || o(l.spec)) && r.push(l.copy(l.from + i, l.to + i));
      }
      for (let s = 0; s < this.children.length && !(this.children[s] >= n); s += 3)
        if (this.children[s + 1] > e) {
          let l = this.children[s] + 1;
          this.children[s + 2].findInner(e - l, n - l, r, i + l, o);
        }
    }
    /**
    Map the set of decorations in response to a change in the
    document.
    */
    map(e, n, r) {
      return this == Oe || e.maps.length == 0 ? this : this.mapInner(e, n, 0, 0, r || ar);
    }
    /**
    @internal
    */
    mapInner(e, n, r, i, o) {
      let s;
      if (this.local.length) {
        let l = new Qo(n.content);
        for (let a = 0; a < this.local.length; a++) {
          let u = this.local[a].map(e, r, i);
          u && u.type.valid(n, u, l) ? (s || (s = [])).push(u) : o.onRemove && o.onRemove(this.local[a].spec);
        }
      }
      return this.children.length ? pS(this.children, s || [], e, n, r, i, o) : s ? new t(s.sort(En), hi) : Oe;
    }
    /**
    Add the given array of decorations to the ones in the set,
    producing a new set. Consumes the `decorations` array. Needs
    access to the current document to create the appropriate tree
    structure.
    */
    add(e, n) {
      return n.length ? this == Oe ? t.create(e, n) : this.addInner(e, n, 0) : this;
    }
    addInner(e, n, r) {
      let i, o = 0;
      e.forEach((l, a) => {
        let u = a + r, c;
        if (c = Qg(n, l, u)) {
          for (i || (i = this.children.slice()); o < i.length && i[o] < a; )
            o += 3;
          i[o] == a ? i[o + 2] = i[o + 2].addInner(l, c, u + 1) : i.splice(o, 0, a, a + l.nodeSize, Rl(c, l, u + 1, ar)), o += 3;
        }
      });
      let s = Gg(o ? Yg(n) : n, -r).sort(En);
      if (s.length) {
        let l = new Qo(e.content);
        for (let a = 0; a < s.length; a++)
          s[a].type.valid(e, s[a], l) || s.splice(a--, 1);
      }
      return new t(s.length ? this.local.concat(s).sort(En) : this.local, i || this.children);
    }
    /**
    Create a new set that contains the decorations in this set, minus
    the ones in the given array.
    */
    remove(e) {
      return e.length == 0 || this == Oe ? this : this.removeInner(e, 0);
    }
    removeInner(e, n) {
      let r = this.children, i = this.local;
      for (let o = 0; o < r.length; o += 3) {
        let s, l = r[o] + n, a = r[o + 1] + n;
        for (let c = 0, f; c < e.length; c++)
          (f = e[c]) && f.from > l && f.to < a && (e[c] = null, (s || (s = [])).push(f));
        if (!s)
          continue;
        r == this.children && (r = this.children.slice());
        let u = r[o + 2].removeInner(s, l + 1);
        u != Oe ? r[o + 2] = u : (r.splice(o, 3), o -= 3);
      }
      if (i.length) {
        for (let o = 0, s; o < e.length; o++)
          if (s = e[o])
            for (let l = 0; l < i.length; l++)
              i[l].eq(s, n) && (i == this.local && (i = this.local.slice()), i.splice(l--, 1));
      }
      return r == this.children && i == this.local ? this : i.length || r.length ? new t(i, r) : Oe;
    }
    forChild(e, n) {
      if (this == Oe)
        return this;
      if (n.isLeaf)
        return t.empty;
      let r, i, o = 0, s = this.children.length / 3;
      for (; o < s; ) {
        let u = o + s >>> 1, c = u * 3, f = this.children[c];
        if (f < e)
          o = u + 1;
        else if (f > e)
          s = u;
        else {
          r = this.children[c + 2];
          break;
        }
      }
      let l = e + 1, a = l + n.content.size;
      for (let u = 0; u < this.local.length; u++) {
        let c = this.local[u];
        if (c.from < a && c.to > l && c.type instanceof lr) {
          let f = Math.max(l, c.from) - l, h = Math.min(a, c.to) - l;
          f < h && (i || (i = [])).push(c.copy(f, h));
        }
      }
      if (i) {
        let u = new t(i.sort(En), hi);
        return r ? new Ol([u, r]) : u;
      }
      return r || Oe;
    }
    /**
    @internal
    */
    eq(e) {
      if (this == e)
        return !0;
      if (!(e instanceof t) || this.local.length != e.local.length || this.children.length != e.children.length)
        return !1;
      for (let n = 0; n < this.local.length; n++)
        if (!this.local[n].eq(e.local[n]))
          return !1;
      for (let n = 0; n < this.children.length; n += 3)
        if (this.children[n] != e.children[n] || this.children[n + 1] != e.children[n + 1] || !this.children[n + 2].eq(e.children[n + 2]))
          return !1;
      return !0;
    }
    /**
    @internal
    */
    locals(e) {
      return fc(this.localsInner(e));
    }
    /**
    @internal
    */
    localsInner(e) {
      if (this == Oe)
        return hi;
      if (e.inlineContent || !this.local.some(lr.is))
        return this.local;
      let n = [];
      for (let r = 0; r < this.local.length; r++)
        this.local[r].type instanceof lr || n.push(this.local[r]);
      return n;
    }
    forEachSet(e) {
      e(this);
    }
  };
  ae.empty = new ae([], []);
  ae.removeOverlap = fc;
  var Oe = ae.empty, Ol = class t {
    constructor(e) {
      this.members = e;
    }
    map(e, n) {
      let r = this.members.map((i) => i.map(e, n, ar));
      return t.from(r);
    }
    forChild(e, n) {
      if (n.isLeaf)
        return ae.empty;
      let r = [];
      for (let i = 0; i < this.members.length; i++) {
        let o = this.members[i].forChild(e, n);
        o != Oe && (o instanceof t ? r = r.concat(o.members) : r.push(o));
      }
      return t.from(r);
    }
    eq(e) {
      if (!(e instanceof t) || e.members.length != this.members.length)
        return !1;
      for (let n = 0; n < this.members.length; n++)
        if (!this.members[n].eq(e.members[n]))
          return !1;
      return !0;
    }
    locals(e) {
      let n, r = !0;
      for (let i = 0; i < this.members.length; i++) {
        let o = this.members[i].localsInner(e);
        if (o.length)
          if (!n)
            n = o;
          else {
            r && (n = n.slice(), r = !1);
            for (let s = 0; s < o.length; s++)
              n.push(o[s]);
          }
      }
      return n ? fc(r ? n : n.sort(En)) : hi;
    }
    // Create a group for the given array of decoration sets, or return
    // a single set when possible.
    static from(e) {
      switch (e.length) {
        case 0:
          return Oe;
        case 1:
          return e[0];
        default:
          return new t(e.every((n) => n instanceof ae) ? e : e.reduce((n, r) => n.concat(r instanceof ae ? r : r.members), []));
      }
    }
    forEachSet(e) {
      for (let n = 0; n < this.members.length; n++)
        this.members[n].forEachSet(e);
    }
  };
  function pS(t, e, n, r, i, o, s) {
    let l = t.slice();
    for (let u = 0, c = o; u < n.maps.length; u++) {
      let f = 0;
      n.maps[u].forEach((h, p, d, m) => {
        let y = m - d - (p - h);
        for (let g = 0; g < l.length; g += 3) {
          let M = l[g + 1];
          if (M < 0 || h > M + c - f)
            continue;
          let w = l[g] + c - f;
          p >= w ? l[g + 1] = h <= w ? -2 : -1 : h >= c && y && (l[g] += y, l[g + 1] += y);
        }
        f += y;
      }), c = n.maps[u].map(c, -1);
    }
    let a = !1;
    for (let u = 0; u < l.length; u += 3)
      if (l[u + 1] < 0) {
        if (l[u + 1] == -2) {
          a = !0, l[u + 1] = -1;
          continue;
        }
        let c = n.map(t[u] + o), f = c - i;
        if (f < 0 || f >= r.content.size) {
          a = !0;
          continue;
        }
        let h = n.map(t[u + 1] + o, -1), p = h - i, { index: d, offset: m } = r.content.findIndex(f), y = r.maybeChild(d);
        if (y && m == f && m + y.nodeSize == p) {
          let g = l[u + 2].mapInner(n, y, c + 1, t[u] + o + 1, s);
          g != Oe ? (l[u] = f, l[u + 1] = p, l[u + 2] = g) : (l[u + 1] = -2, a = !0);
        } else
          a = !0;
      }
    if (a) {
      let u = dS(l, t, e, n, i, o, s), c = Rl(u, r, 0, s);
      e = c.local;
      for (let f = 0; f < l.length; f += 3)
        l[f + 1] < 0 && (l.splice(f, 3), f -= 3);
      for (let f = 0, h = 0; f < c.children.length; f += 3) {
        let p = c.children[f];
        for (; h < l.length && l[h] < p; )
          h += 3;
        l.splice(h, 0, c.children[f], c.children[f + 1], c.children[f + 2]);
      }
    }
    return new ae(e.sort(En), l);
  }
  function Gg(t, e) {
    if (!e || !t.length)
      return t;
    let n = [];
    for (let r = 0; r < t.length; r++) {
      let i = t[r];
      n.push(new ye(i.from + e, i.to + e, i.type));
    }
    return n;
  }
  function dS(t, e, n, r, i, o, s) {
    function l(a, u) {
      for (let c = 0; c < a.local.length; c++) {
        let f = a.local[c].map(r, i, u);
        f ? n.push(f) : s.onRemove && s.onRemove(a.local[c].spec);
      }
      for (let c = 0; c < a.children.length; c += 3)
        l(a.children[c + 2], a.children[c] + u + 1);
    }
    for (let a = 0; a < t.length; a += 3)
      t[a + 1] == -1 && l(t[a + 2], e[a] + o + 1);
    return n;
  }
  function Qg(t, e, n) {
    if (e.isLeaf)
      return null;
    let r = n + e.nodeSize, i = null;
    for (let o = 0, s; o < t.length; o++)
      (s = t[o]) && s.from > n && s.to < r && ((i || (i = [])).push(s), t[o] = null);
    return i;
  }
  function Yg(t) {
    let e = [];
    for (let n = 0; n < t.length; n++)
      t[n] != null && e.push(t[n]);
    return e;
  }
  function Rl(t, e, n, r) {
    let i = [], o = !1;
    e.forEach((l, a) => {
      let u = Qg(t, l, a + n);
      if (u) {
        o = !0;
        let c = Rl(u, l, n + a + 1, r);
        c != Oe && i.push(a, a + l.nodeSize, c);
      }
    });
    let s = Gg(o ? Yg(t) : t, -n).sort(En);
    if (s.length) {
      let l = new Qo(e.content);
      for (let a = 0; a < s.length; a++)
        s[a].type.valid(e, s[a], l) || (r.onRemove && r.onRemove(s[a].spec), s.splice(a--, 1));
    }
    return s.length || i.length ? new ae(s, i) : Oe;
  }
  function En(t, e) {
    return t.from - e.from || t.to - e.to;
  }
  function fc(t) {
    let e = t;
    for (let n = 0; n < e.length - 1; n++) {
      let r = e[n];
      if (r.from != r.to)
        for (let i = n + 1; i < e.length; i++) {
          let o = e[i];
          if (o.from == r.from) {
            o.to != r.to && (e == t && (e = t.slice()), e[i] = o.copy(o.from, r.to), cg(e, i + 1, o.copy(r.to, o.to)));
            continue;
          } else {
            o.from < r.to && (e == t && (e = t.slice()), e[n] = r.copy(r.from, o.from), cg(e, i, r.copy(o.from, r.to)));
            break;
          }
        }
    }
    return e;
  }
  function cg(t, e, n) {
    for (; e < t.length && En(n, t[e]) > 0; )
      e++;
    t.splice(e, 0, n);
  }
  function Vu(t) {
    let e = [];
    return t.someProp("decorations", (n) => {
      let r = n(t.state);
      r && r != Oe && e.push(r);
    }), t.cursorWrapper && e.push(ae.create(t.state.doc, [t.cursorWrapper.deco])), Ol.from(e);
  }
  function mS(t, e, n, r) {
    let { node: i, fromOffset: o, toOffset: s, from: l, to: a } = t.docView.parseRange(e, n), u = t.domSel.range, c, f = u.anchorNode;
    if (f && di(t.dom, f) && (c = [{ node: f, offset: u.anchorOffset }], Dl(u) || c.push({ node: u.focusNode, offset: u.focusOffset })), Be && t.input.lastKeyCode === 8)
      for (let g = s; g > o; g--) {
        let M = i.childNodes[g - 1], w = M.pmViewDesc;
        if (M.nodeName == "BR" && !w) {
          s = g;
          break;
        }
        if (!w || w.size)
          break;
      }
    let h = t.state.doc, p = t.someProp("domParser") || kt.fromSchema(t.state.schema), d = h.resolve(l), m = null, y = p.parse(i, {
      topNode: d.parent,
      topMatch: d.parent.contentMatchAt(d.index()),
      topOpen: !0,
      from: o,
      to: s,
      preserveWhitespace: d.parent.type.whitespace == "pre" ? "full" : !0,
      findPositions: c,
      ruleFromNode: gS(r),
      context: d
    });
    if (c && c[0].pos != null) {
      let g = c[0].pos, M = c[1] && c[1].pos;
      M == null && (M = g), m = { anchor: g + l, head: M + l };
    }
    return { doc: y, sel: m, from: l, to: a };
  }
  var gS = (t) => (e) => {
    let n = e.pmViewDesc;
    if (n)
      return n.parseRule(t);
    if (e.nodeName == "BR" && e.parentNode) {
      if (Fe && /^(ul|ol)$/i.test(e.parentNode.nodeName)) {
        let r = document.createElement("div");
        return r.appendChild(document.createElement("li")), { skip: r };
      } else if (e.parentNode.lastChild == e || Fe && /^(tr|table)$/i.test(e.parentNode.nodeName))
        return { ignore: !0 };
    } else if (e.nodeName == "IMG" && e.getAttribute("mark-placeholder"))
      return { ignore: !0 };
    return null;
  }, yS = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
  function kS(t, e, n, r, i, o) {
    let s = t.input.compositionPendingChanges || (t.composing ? t.input.compositionID : 0);
    if (t.input.compositionPendingChanges = 0, e < 0) {
      let P = t.input.lastSelectionTime > Date.now() - 50 ? t.input.lastSelectionOrigin : null, K = ac(t, t.domSel.range, P);
      if (K && !t.state.selection.eq(K) && t.domSel.active) {
        if (Be && en && t.input.lastKeyCode === 13 && Date.now() - 100 < t.input.lastKeyCodeTime && vn(t, "Enter"))
          return;
        let S = t.state.tr.setSelection(K);
        P == "pointer" ? S.setMeta("pointer", !0) : P == "key" && S.scrollIntoView(), s && S.setMeta("composition", s), t.dispatch(S);
      }
      return;
    }
    let l = t.state.doc.resolve(e), a = l.sharedDepth(n);
    e = l.before(a + 1), n = t.state.doc.resolve(n).after(a + 1);
    let u = t.state.selection, c = mS(t, e, n, o), f = t.state.doc, h = f.slice(c.from, c.to), p, d;
    t.input.lastKeyCode === 8 && Date.now() - 100 < t.input.lastKeyCodeTime ? (p = t.state.selection.to, d = "end") : (p = t.state.selection.from, d = "start"), t.input.lastKeyCode = null;
    let m = CS(h.content, c.doc.content, c.from, p, d);
    if (m && t.input.domChangeCount++, (gi && t.input.lastIOSEnter > Date.now() - 225 || en) && o.some((P) => $(P) && !yS.test(P.nodeName)) && (!m || m.endA >= m.endB) && vn(t, "Enter")) {
      t.input.lastIOSEnter = 0;
      return;
    }
    if (!m)
      if (i && u instanceof j && !u.empty && u.$head.sameParent(u.$anchor) && !t.composing && !(c.sel && c.sel.anchor != c.sel.head))
        m = { start: u.from, endA: u.to, endB: u.to };
      else {
        if (c.sel) {
          let P = fg(t, t.state.doc, c.sel);
          if (P && !P.eq(t.state.selection)) {
            let K = t.state.tr.setSelection(P);
            s && K.setMeta("composition", s), t.dispatch(K);
          }
        }
        return;
      }
    t.state.selection.from < t.state.selection.to && m.start == m.endB && t.state.selection instanceof j && (m.start > t.state.selection.from && m.start <= t.state.selection.from + 2 && t.state.selection.from >= c.from ? m.start = t.state.selection.from : m.endA < t.state.selection.to && m.endA >= t.state.selection.to - 2 && t.state.selection.to <= c.to && (m.endB += t.state.selection.to - m.endA, m.endA = t.state.selection.to));
    let y = c.doc.resolveNoCache(m.start - c.from), g = c.doc.resolveNoCache(m.endB - c.from), M = f.resolve(m.start), w = y.sameParent(g) && y.parent.inlineContent && M.end() >= m.endA;
    if ((gi && t.input.lastIOSEnter > Date.now() - 225 && (!w || o.some((P) => P.nodeName == "DIV" || P.nodeName == "P")) || !w && wS(c.doc, y.pos, g.pos)) && vn(t, "Enter")) {
      t.input.lastIOSEnter = 0;
      return;
    }
    if (t.state.selection.anchor > m.start && (w ? m.endA > m.start && m.endB == m.start : bS(f, m.start, m.endA, y, g)) && vn(t, "Backspace")) {
      en && Be && t.domSel.suppressChanges();
      return;
    }
    Be && m.endB == m.start && (t.input.lastChromeDelete = Date.now()), en && !w && y.start() != g.start() && g.parentOffset == 0 && y.depth == g.depth && c.sel && c.sel.anchor == c.sel.head && c.sel.head == m.endA && (m.endB -= 2, g = c.doc.resolveNoCache(m.endB - c.from), setTimeout(() => vn(t, "Enter"), 20));
    let T = m.start, R = m.endA, C = (P) => {
      let K = P || t.state.tr.replace(T, R, c.doc.slice(m.start - c.from, m.endB - c.from));
      if (c.sel) {
        let S = fg(t, K.doc, c.sel);
        S && !(Be && t.composing && S.empty && (m.start != m.endB || t.input.lastChromeDelete < Date.now() - 100) && (S.head == T || S.head == K.mapping.map(R) - 1)) && K.setSelection(S);
      }
      return s && K.setMeta("composition", s), K.scrollIntoView();
    }, L;
    if (w)
      if (y.pos == g.pos) {
        let P = C(t.state.tr.delete(T, R)), K = f.resolve(m.start).marksAcross(f.resolve(m.endA));
        K && P.ensureMarks(K), t.dispatch(P);
      } else if (
        // Adding or removing a mark
        m.endA == m.endB && (L = xS(y.parent.content.cut(y.parentOffset, g.parentOffset), M.parent.content.cut(M.parentOffset, m.endA - M.start())))
      ) {
        let P = C(t.state.tr);
        L.type == "add" ? P.addMark(T, R, L.mark) : P.removeMark(T, R, L.mark), t.dispatch(P);
      } else if (y.parent.child(y.index()).isText && y.index() == g.index() - (g.textOffset ? 0 : 1)) {
        let P = y.parent.textBetween(y.parentOffset, g.parentOffset), K = () => C(t.state.tr.insertText(P, T, R));
        t.someProp("handleTextInput", (S) => S(t, T, R, P, K)) || t.dispatch(K());
      } else
        t.dispatch(C());
    else
      t.dispatch(C());
  }
  function fg(t, e, n) {
    return Math.max(n.anchor, n.head) > e.content.size ? null : yi(t, e.resolve(n.anchor), e.resolve(n.head));
  }
  function xS(t, e) {
    let n = t.firstChild.marks, r = e.firstChild.marks, i = n, o = r, s, l, a;
    for (let c = 0; c < r.length; c++)
      i = r[c].removeFromSet(i);
    for (let c = 0; c < n.length; c++)
      o = n[c].removeFromSet(o);
    if (i.length == 1 && o.length == 0)
      l = i[0], s = "add", a = (c) => c.mark(l.addToSet(c.marks));
    else if (i.length == 0 && o.length == 1)
      l = o[0], s = "remove", a = (c) => c.mark(l.removeFromSet(c.marks));
    else
      return null;
    let u = [];
    for (let c = 0; c < e.childCount; c++)
      u.push(a(e.child(c)));
    if (A.from(u).eq(t))
      return { mark: l, type: s };
  }
  function bS(t, e, n, r, i) {
    if (
      // The content must have shrunk
      n - e <= i.pos - r.pos || // newEnd must point directly at or after the end of the block that newStart points into
      ju(r, !0, !1) < i.pos
    )
      return !1;
    let o = t.resolve(e);
    if (!r.parent.inlineContent) {
      let l = o.nodeAfter;
      return l != null && n == e + l.nodeSize;
    }
    if (o.parentOffset < o.parent.content.size || !o.parent.isTextblock)
      return !1;
    let s = t.resolve(ju(o, !0, !0));
    return !s.parent.isTextblock || s.pos > n || ju(s, !0, !1) < n ? !1 : r.parent.content.cut(r.parentOffset).eq(s.parent.content);
  }
  function wS(t, e, n) {
    let r = 0, i = 0;
    return t.nodesBetween(e, n, (o, s) => {
      o.isTextblock && s >= e && s < n ? r++ : (o.isText ? /\S/.test(o.text.slice(Math.max(0, e - s), Math.min(o.nodeSize, n - s))) : o.isLeaf) && i++;
    }), i == 0 && r == 1;
  }
  function ju(t, e, n) {
    let r = t.depth, i = e ? t.end() : t.pos;
    for (; r > 0 && (e || t.indexAfter(r) == t.node(r).childCount); )
      r--, i++, e = !1;
    if (n) {
      let o = t.node(r).maybeChild(t.indexAfter(r));
      for (; o && !o.isLeaf; )
        o = o.firstChild, i++;
    }
    return i;
  }
  function CS(t, e, n, r, i) {
    let o = t.findDiffStart(e, n), s = n + t.size, l = n + e.size;
    if (o == null)
      return null;
    let { a, b: u } = t.findDiffEnd(e, s, l);
    if (i == "end") {
      let c = Math.max(0, o - Math.min(a, u));
      r -= a + c - o;
    }
    if (a < o && s < l) {
      let c = r <= o && r >= a ? o - r : 0;
      o -= c, u = o + (u - a), a = o;
    } else if (u < o) {
      let c = r <= o && r >= u ? o - r : 0;
      o -= c, a = o + (a - u), u = o;
    }
    return { start: o, endA: a, endB: u };
  }
  var SS = {
    childList: !0,
    characterData: !0,
    characterDataOldValue: !0,
    attributes: !0,
    attributeOldValue: !0,
    subtree: !0
  }, ic = class {
    constructor(e) {
      this.view = e, this.queue = [], this.flushingSoon = -1, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.started = !1, this.observer = new window.MutationObserver((n) => {
        for (let r = 0; r < n.length; r++)
          this.queue.push(n[r]);
        Fe && e.composing && n.some((r) => r.type == "childList" && r.target.nodeName == "TR") ? (e.input.badSafariComposition = !0, this.flushSoon()) : this.flush();
      });
    }
    flushSoon() {
      this.flushingSoon < 0 && (this.flushingSoon = window.setTimeout(() => {
        this.flushingSoon = -1, this.flush();
      }, 20));
    }
    forceFlush(e = !1) {
      this.flushingSoon > -1 ? (window.clearTimeout(this.flushingSoon), this.flushingSoon = -1, this.flush(!0)) : e && this.flush(!0);
    }
    start() {
      this.observer.takeRecords(), this.observer.observe(this.view.dom, SS), this.started = !0;
    }
    stop() {
      let e = this.observer.takeRecords();
      if (e.length) {
        for (let n = 0; n < e.length; n++)
          this.queue.push(e[n]);
        window.setTimeout(() => this.flush(), 20);
      }
      this.observer.disconnect(), this.started = !1;
    }
    stopped(e) {
      if (!this.started)
        return e();
      this.stop();
      try {
        return e();
      } finally {
        this.start();
      }
    }
    ignoreSelectionChange(e) {
      if (!e.focusNode)
        return !0;
      let n = /* @__PURE__ */ new Set(), r;
      for (let o = e.focusNode; o; o = pi(o))
        n.add(o);
      for (let o = e.anchorNode; o; o = pi(o))
        if (n.has(o)) {
          r = o;
          break;
        }
      let i = r && this.view.docView.nearestDesc(r);
      if (i && i.ignoreMutation({
        type: "selection",
        target: ge(r) ? r.parentNode : r
      }))
        return this.view.domSel.ignore(e), !0;
    }
    pendingRecords() {
      for (let e of this.observer.takeRecords())
        this.queue.push(e);
      return this.queue;
    }
    flush(e = !0) {
      let { view: n } = this;
      if (!n.docView || this.flushingSoon > -1)
        return;
      let r = this.pendingRecords();
      r.length && (this.queue = []), e && n.domSel.read();
      let i = !n.domSel.suppress && !n.domSel.synced && !!$g(n) && !this.ignoreSelectionChange(n.domSel.range), o = -1, s = -1, l = !1, a = [];
      if (n.editable)
        for (let c = 0; c < r.length; c++) {
          let f = this.registerMutation(r[c], a);
          f && (o = o < 0 ? f.from : Math.min(f.from, o), s = s < 0 ? f.to : Math.max(f.to, s), f.typeOver && (l = !0));
        }
      if (a.some((c) => c.nodeName == "BR") && (n.input.lastKeyCode == 8 || n.input.lastKeyCode == 46 || Be && (n.composing || n.input.compositionEndedAt > Date.now() - 50) && r.some((c) => c.type == "childList" && c.removedNodes.length))) {
        for (let c of a)
          if (c.nodeName == "BR" && c.parentNode) {
            let f = c.nextSibling;
            for (; f && $(f); ) {
              if (f.contentEditable == "false") {
                c.parentNode.removeChild(c);
                break;
              }
              f = f.firstChild;
            }
          }
      } else if (wt && a.length) {
        let c = a.filter((f) => f.nodeName == "BR");
        if (c.length == 2) {
          let [f, h] = c;
          f.parentNode && f.parentNode.parentNode == h.parentNode ? h.remove() : f.remove();
        } else {
          let { focusNode: f } = n.domSel.range;
          for (let h of c) {
            let p = h.parentNode;
            p && p.nodeName == "LI" && (!f || NS(n, f) != p) && h.remove();
          }
        }
      }
      let u = null;
      o < 0 && i && n.domSel.active && n.input.lastFocus > Date.now() - 200 && Math.max(n.input.lastTouch, n.input.lastClick.time) < Date.now() - 300 && Dl(n.domSel.range) && (u = ac(n, n.domSel.range)) && u.eq(_.near(n.state.doc.resolve(0), 1)) ? (n.input.lastFocus = 0, n.domSel.sync(), n.scrollToSelection()) : (o > -1 || i) && (o > -1 && MS(n), n.input.badSafariComposition && (n.input.badSafariComposition = !1, IS(n, a)), kS(this.view, o, s, i, l, a), n.docView && n.docView.damage ? n.updateState(n.state) : i && n.domSel.sync());
    }
    registerMutation(e, n) {
      var r;
      if (n.indexOf(e.target) > -1)
        return null;
      let i;
      for (let o = e.target; o && !(i = this.view.docView.getDesc(o)); o = o.parentNode)
        ;
      if (e.type == "attributes" && (i == this.view.docView || e.attributeName == "contenteditable" || // Firefox sometimes fires spurious events for null/empty styles
      e.attributeName == "style" && !e.oldValue && !e.target.getAttribute("style")) || !i || i.ignoreMutation(e))
        return null;
      if (e.type == "childList") {
        for (let f = 0; f < e.addedNodes.length; f++) {
          let h = e.addedNodes[f];
          n.push(h), ge(h) && (this.lastChangedTextNode = h);
        }
        if (i.contentDOM && i.contentDOM != i.dom && !i.contentDOM.contains(e.target))
          return i.markDamage(
            4
            /* Damage.Structure */
          ), { from: i.posBefore, to: i.posAfter };
        let o = e.previousSibling, s = e.nextSibling, l = o && o.parentNode == e.target ? Ne(o) + 1 : 0, a = i.localPosFromDOM(e.target, l, -1), u = s && s.parentNode == e.target ? Ne(s) : e.target.childNodes.length, c = i.localPosFromDOM(e.target, u, 1);
        return i.markDamage(
          !((r = i.contentDOM) === null || r === void 0) && r.contains(e.target) ? 2 : 4
          /* Damage.Structure */
        ), { from: a, to: c };
      } else return e.type == "attributes" ? (i.markDamage(
        4
        /* Damage.Structure */
      ), { from: i.posAtStart - i.border, to: i.posAtEnd + i.border }) : (this.lastChangedTextNode = e.target, i.markDamage(
        i instanceof Wo && e.target == i.nodeDOM ? 8 : 4
        /* Damage.Structure */
      ), {
        from: i.posAtStart,
        to: i.posAtEnd,
        // An event was generated for a text change that didn't change
        // any text. Mark the dom change to fall back to assuming the
        // selection was typed over with an identical value if it can't
        // find another change.
        typeOver: e.target.nodeValue == e.oldValue
      });
    }
  }, hg = /* @__PURE__ */ new WeakMap(), pg = !1;
  function MS(t) {
    if (!hg.has(t) && (hg.set(t, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(t.dom).whiteSpace) !== -1)) {
      if (t.requiresGeckoHackNode = wt, pg)
        return;
      console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), pg = !0;
    }
  }
  function NS(t, e) {
    for (let n = e.parentNode; n && n != t.dom; n = n.parentNode) {
      let r = t.docView.nearestDesc(n, !0);
      if (r && r.node.isBlock)
        return n;
    }
    return null;
  }
  function IS(t, e) {
    var n;
    let { focusNode: r, focusOffset: i } = t.domSel.range;
    for (let o of e)
      if (((n = o.parentNode) === null || n === void 0 ? void 0 : n.nodeName) == "TR") {
        let s = o.nextSibling;
        for (; s && s.nodeName != "TD" && s.nodeName != "TH"; )
          s = s.nextSibling;
        if (s) {
          let l = s;
          for (; ; ) {
            let a = l.firstChild;
            if (!a || !$(a) || a.contentEditable == "false" || /^(BR|IMG)$/.test(a.nodeName))
              break;
            l = a;
          }
          l.insertBefore(o, l.firstChild), r == o && t.domSelection().collapse(o, i);
        } else
          o.parentNode.removeChild(o);
      }
  }
  var Yo = class {
    /**
    Create a view. `place` may be a DOM node that the editor should
    be appended to, a function that will place it into the document,
    or an object whose `mount` property holds the node to use as the
    document container. If it is `null`, the editor will not be
    added to the document.
    */
    constructor(e, n) {
      this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new Zu(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = n, this.state = n.state, this.directPlugins = n.plugins || [], this.directPlugins.forEach(kg), this.dispatch = this.dispatch.bind(this), this.dom = e && e.mount || document.createElement("div"), e && (e.appendChild ? e.appendChild(this.dom) : typeof e == "function" ? e(this.dom) : e.mount && (this.mounted = !0)), this.editable = gg(this), mg(this), this.nodeViews = yg(this), this.docView = Jm(this.state.doc, dg(this), Vu(this), this.dom, this), this.domObserver = new ic(this), this.domSel = new Xu(this), this.domObserver.start(), this.domSel.read(), JC(this), this.updatePluginViews();
    }
    /**
    Holds `true` when a
    [composition](https://w3c.github.io/uievents/#events-compositionevents)
    is active.
    */
    get composing() {
      return this.input.composing;
    }
    /**
    The view's current [props](https://prosemirror.net/docs/ref/#view.EditorProps).
    */
    get props() {
      if (this._props.state != this.state) {
        let e = this._props;
        this._props = {};
        for (let n in e)
          this._props[n] = e[n];
        this._props.state = this.state;
      }
      return this._props;
    }
    /**
    Update the view's props. Will immediately cause an update to
    the DOM.
    */
    update(e) {
      e.handleDOMEvents != this._props.handleDOMEvents && ec(this);
      let n = this._props;
      this._props = e, e.plugins && (e.plugins.forEach(kg), this.directPlugins = e.plugins), this.updateStateInner(e.state, n);
    }
    /**
    Update the view by updating existing props object with the object
    given as argument. Equivalent to `view.update(Object.assign({},
    view.props, props))`.
    */
    setProps(e) {
      let n = {};
      for (let r in this._props)
        n[r] = this._props[r];
      n.state = this.state;
      for (let r in e)
        n[r] = e[r];
      this.update(n);
    }
    /**
    Update the editor's `state` prop, without touching any of the
    other props.
    */
    updateState(e) {
      this.updateStateInner(e, this._props);
    }
    updateStateInner(e, n) {
      var r;
      let i = this.state, o = !1, s = !1;
      e.storedMarks && this.composing && (Kg(this), s = !0), this.state = e;
      let l = i.plugins != e.plugins || this._props.plugins != n.plugins;
      if (l || this._props.plugins != n.plugins || this._props.nodeViews != n.nodeViews) {
        let p = yg(this);
        AS(p, this.nodeViews) && (this.nodeViews = p, o = !0);
      }
      (l || n.handleDOMEvents != this._props.handleDOMEvents) && ec(this), this.editable = gg(this), mg(this);
      let a = Vu(this), u = dg(this), c = i.plugins != e.plugins && !i.doc.eq(e.doc) ? "reset" : e.scrollToSelection > i.scrollToSelection ? "to selection" : "preserve", f = o || !this.docView.matchesNode(e.doc, u, a);
      (f || !e.selection.eq(i.selection)) && (s = !0);
      let h = c == "preserve" && s && this.dom.style.overflowAnchor == null && uC(this);
      s && this.domObserver.stopped(() => {
        let p = f && Be && !this.composing && !i.selection.empty && !e.selection.empty && TS(i.selection, e.selection);
        if (f) {
          let d = Be ? this.trackWrites = this.domSel.range.focusNode : null;
          if (this.composing && (this.input.compositionNode = lS(this)), o || !this.docView.update(e.doc, u, a, this, -1)) {
            let m = this.docView.outerDeco;
            this.docView.destroy(), this.docView = Jm(e.doc, u, a, this.dom, this, m);
          }
          d && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (p = !0);
        }
        this.domSel.sync(p);
      }), this.updatePluginViews(i), !((r = this.dragging) === null || r === void 0) && r.node && !i.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, i), c == "reset" ? this.dom.scrollTop = 0 : c == "to selection" ? this.scrollToSelection() : h && cC(h);
    }
    /**
    @internal
    */
    scrollToSelection() {
      let e = this.domSel.range.focusNode;
      if (!(!e || !this.domSel.active)) {
        if (!this.someProp("handleScrollToSelection", (n) => n(this))) if (this.state.selection instanceof H) {
          let n = this.docView.domAfterPos(this.state.selection.from);
          $(n) && Hm(this, n.getBoundingClientRect(), e);
        } else
          Hm(this, this.coordsAtPos(this.state.selection.head, 1), e);
      }
    }
    destroyPluginViews() {
      let e;
      for (; e = this.pluginViews.pop(); )
        e.destroy && e.destroy();
    }
    updatePluginViews(e) {
      if (!e || e.plugins != this.state.plugins || this.directPlugins != this.prevDirectPlugins) {
        this.prevDirectPlugins = this.directPlugins, this.destroyPluginViews();
        for (let n = 0; n < this.directPlugins.length; n++) {
          let r = this.directPlugins[n];
          r.spec.view && this.pluginViews.push(r.spec.view(this));
        }
        for (let n = 0; n < this.state.plugins.length; n++) {
          let r = this.state.plugins[n];
          r.spec.view && this.pluginViews.push(r.spec.view(this));
        }
      } else
        for (let n = 0; n < this.pluginViews.length; n++) {
          let r = this.pluginViews[n];
          r.update && r.update(this, e);
        }
    }
    updateDraggedNode(e, n) {
      let r = e.node, i = -1;
      if (r.from < this.state.doc.content.size && this.state.doc.nodeAt(r.from) == r.node)
        i = r.from;
      else {
        let o = r.from + (this.state.doc.content.size - n.doc.content.size);
        (o > 0 && o < this.state.doc.content.size && this.state.doc.nodeAt(o)) == r.node && (i = o);
      }
      this.dragging = new vl(e.slice, e.move, i < 0 ? void 0 : H.create(this.state.doc, i));
    }
    someProp(e, n) {
      let r = this._props && this._props[e], i;
      if (r != null && (i = n ? n(r) : r))
        return i;
      for (let s = 0; s < this.directPlugins.length; s++) {
        let l = this.directPlugins[s].props[e];
        if (l != null && (i = n ? n(l) : l))
          return i;
      }
      let o = this.state.plugins;
      if (o)
        for (let s = 0; s < o.length; s++) {
          let l = o[s].props[e];
          if (l != null && (i = n ? n(l) : l))
            return i;
        }
    }
    /**
    Query whether the view has focus.
    */
    hasFocus() {
      return this.root.activeElement == this.dom;
    }
    /**
    Focus the editor.
    */
    focus() {
      this.editable && Mg(this.dom), this.domSel.sync();
    }
    /**
    Get the document root in which the editor exists. This will
    usually be the top-level `document`, but might be a [shadow
    DOM](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Shadow_DOM)
    root if the editor is inside one.
    */
    get root() {
      let e = this.dom.isConnected !== !1;
      e || (this._root = null);
      let n = this._root;
      if (n == null && e) {
        for (let r = this.dom.parentNode; r; r = r.parentNode)
          if (r.nodeType == 9 || r.nodeType == 11 && r.host)
            return r.getSelection || (Object.getPrototypeOf(r).getSelection = () => r.ownerDocument.getSelection()), this._root = r;
      }
      return n || document;
    }
    /**
    When an existing editor view is moved to a new document or
    shadow tree, call this to make it recompute its root.
    */
    updateRoot() {
      this._root = null;
    }
    /**
    Given a pair of viewport coordinates, return the document
    position that corresponds to them. May return null if the given
    coordinates aren't inside of the editor. When an object is
    returned, its `pos` property is the position nearest to the
    coordinates, and its `inside` property holds the position of the
    inner node that the position falls inside of, or -1 if it is at
    the top level, not in any node.
    */
    posAtCoords(e) {
      return mC(this, e);
    }
    /**
    Returns the viewport rectangle at a given document position.
    `left` and `right` will be the same number, as this returns a
    flat cursor-ish rectangle. If the position is between two things
    that aren't directly adjacent, `side` determines which element
    is used. When < 0, the element before the position is used,
    otherwise the element after.
    */
    coordsAtPos(e, n = 1) {
      return Tg(this, e, n);
    }
    /**
    Find the DOM position that corresponds to the given document
    position. When `side` is negative, find the position as close as
    possible to the content before the position. When positive,
    prefer positions close to the content after the position. When
    zero, prefer as shallow a position as possible.
    
    Note that you should **not** mutate the editor's internal DOM,
    only inspect it (and even that is usually not necessary).
    */
    domAtPos(e, n = 0) {
      return this.docView.domFromPos(e, n);
    }
    /**
    Find the DOM node that represents the document node after the
    given position. May return `null` when the position doesn't point
    in front of a node or if the node is inside an opaque node view.
    
    This is intended to be able to call things like
    `getBoundingClientRect` on that DOM node. Do **not** mutate the
    editor DOM directly, or add styling this way, since that will be
    immediately overriden by the editor as it redraws the node.
    */
    nodeDOM(e) {
      let n = this.docView.descAt(e);
      return n ? n.nodeDOM : null;
    }
    /**
    Find the document position that corresponds to a given DOM
    position. (Whenever possible, it is preferable to inspect the
    document structure directly, rather than poking around in the
    DOM, but sometimes\u2014for example when interpreting an event
    target\u2014you don't have a choice.)
    
    The `bias` parameter can be used to influence which side of a DOM
    node to use when the position is inside a leaf node.
    */
    posAtDOM(e, n, r = -1) {
      let i = this.docView.posFromDOM(e, n, r);
      if (i == null)
        throw new RangeError("DOM position not inside the editor");
      return i;
    }
    /**
    Find out whether the selection is at the end of a textblock when
    moving in a given direction. When, for example, given `"left"`,
    it will return true if moving left from the current cursor
    position would leave that position's parent textblock. Will apply
    to the view's current state by default, but it is possible to
    pass a different state.
    */
    endOfTextblock(e, n) {
      return bC(this, n || this.state, e);
    }
    /**
    Run the editor's paste logic with the given HTML string. The
    `event`, if given, will be passed to the
    [`handlePaste`](https://prosemirror.net/docs/ref/#view.EditorProps.handlePaste) hook.
    */
    pasteHTML(e, n) {
      return Uo(this, "", e, !1, n || new ClipboardEvent("paste"));
    }
    /**
    Run the editor's paste logic with the given plain-text input.
    */
    pasteText(e, n) {
      return Uo(this, e, null, !0, n || new ClipboardEvent("paste"));
    }
    /**
    Serialize the given slice as it would be if it was copied from
    this editor. Returns a DOM element that contains a
    representation of the slice as its children, a textual
    representation, and the transformed slice (which can be
    different from the given input due to hooks like
    [`transformCopied`](https://prosemirror.net/docs/ref/#view.EditorProps.transformCopied)).
    */
    serializeForClipboard(e) {
      return lc(this, e);
    }
    /**
    Removes the editor from the DOM and destroys all [node
    views](https://prosemirror.net/docs/ref/#view.NodeView).
    */
    destroy() {
      this.docView && (UC(this), this.domSel.destroy(), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], Vu(this), this, -1), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, X1());
    }
    /**
    This is true when the view has been
    [destroyed](https://prosemirror.net/docs/ref/#view.EditorView.destroy) (and thus should not be
    used anymore).
    */
    get isDestroyed() {
      return this.docView == null;
    }
    /**
    Used for testing.
    */
    dispatchEvent(e) {
      return QC(this, e);
    }
    /**
    @internal
    */
    domSelection() {
      return this.root.getSelection();
    }
  };
  Yo.prototype.dispatch = function(t) {
    let e = this._props.dispatchTransaction;
    e ? e.call(this, t) : this.updateState(this.state.apply(t));
  };
  function dg(t) {
    let e = /* @__PURE__ */ Object.create(null);
    return e.class = "ProseMirror", e.contenteditable = String(t.editable), t.someProp("attributes", (n) => {
      if (typeof n == "function" && (n = n(t.state)), n)
        for (let r in n)
          r == "class" ? e.class += " " + n[r] : r == "style" ? e.style = (e.style ? e.style + ";" : "") + n[r] : !e[r] && r != "contenteditable" && r != "nodeName" && (e[r] = String(n[r]));
    }), e.translate || (e.translate = "no"), [ye.node(0, t.state.doc.content.size, e)];
  }
  function mg(t) {
    if (t.markCursor) {
      let e = document.createElement("img");
      e.className = "ProseMirror-separator", e.setAttribute("mark-placeholder", "true"), e.setAttribute("alt", ""), t.cursorWrapper = { dom: e, deco: ye.widget(t.state.selection.from, e, { raw: !0, marks: t.markCursor }) };
    } else
      t.cursorWrapper = null;
  }
  function gg(t) {
    return !t.someProp("editable", (e) => e(t.state) === !1);
  }
  function TS(t, e) {
    let n = Math.min(t.$anchor.sharedDepth(t.head), e.$anchor.sharedDepth(e.head));
    return t.$anchor.start(n) != e.$anchor.start(n);
  }
  function yg(t) {
    let e = /* @__PURE__ */ Object.create(null);
    function n(r) {
      for (let i in r)
        Object.prototype.hasOwnProperty.call(e, i) || (e[i] = r[i]);
    }
    return t.someProp("nodeViews", n), t.someProp("markViews", n), e;
  }
  function AS(t, e) {
    let n = 0, r = 0;
    for (let i in t) {
      if (t[i] != e[i])
        return !0;
      n++;
    }
    for (let i in e)
      r++;
    return n != r;
  }
  function kg(t) {
    if (t.spec.state || t.spec.filterTransaction || t.spec.appendTransaction)
      throw new RangeError("Plugins passed directly to the view must not have a state component");
  }

  // node_modules/@milkdown/core/lib/index.js
  function on(t, e) {
    return t.meta = {
      package: "@milkdown/core",
      group: "System",
      ...e
    }, t;
  }
  var ny = {
    text: (t, e, n, r) => {
      let i = t.value;
      return /^[^*_\\]*\s+$/.test(i) ? i : n.safe(i, {
        ...r,
        encode: []
      });
    },
    strong: (t, e, n, r) => {
      let i = t.marker || n.options.strong || "*", o = n.enter("strong"), s = n.createTracker(r), l = s.move(i + i);
      return l += s.move(n.containerPhrasing(t, {
        before: l,
        after: i,
        ...s.current()
      })), l += s.move(i + i), o(), l;
    },
    emphasis: (t, e, n, r) => {
      let i = t.marker || n.options.emphasis || "*", o = n.enter("emphasis"), s = n.createTracker(r), l = s.move(i);
      return l += s.move(n.containerPhrasing(t, {
        before: l,
        after: i,
        ...s.current()
      })), l += s.move(i), o(), l;
    }
  }, Je = Q({}, "editorView"), Zo = Q({}, "editorState"), hc = Q([], "initTimer"), Xg = Q({}, "editor"), Ti = Q([], "inputRules"), Mt = Q([], "prosePlugins"), Ai = Q([], "remarkPlugins"), ql = Q([], "nodeView"), Kl = Q([], "markView"), gr = Q(go().use(Fr).use(Wr), "remark"), Dn = Q({
    handlers: ny,
    encode: []
  }, "remarkStringifyOptions"), zl = ut("ConfigReady");
  function vS(t) {
    let e = (n) => (n.record(zl), async () => (await t(n), n.done(zl), () => {
      n.clearTimer(zl);
    }));
    return on(e, { displayName: "Config" }), e;
  }
  var rn = ut("InitReady");
  function ES(t) {
    let e = (n) => (n.inject(Xg, t).inject(Mt, []).inject(Ai, []).inject(Ti, []).inject(ql, []).inject(Kl, []).inject(Dn, {
      handlers: ny,
      encode: []
    }).inject(gr, go().use(Fr).use(Wr)).inject(hc, [zl]).record(rn), async () => {
      await n.waitTimers(hc);
      let r = n.get(Dn);
      return n.set(gr, go().use(Fr).use(Wr, r)), n.done(rn), () => {
        n.remove(Xg).remove(Mt).remove(Ai).remove(Ti).remove(ql).remove(Kl).remove(Dn).remove(gr).remove(hc).clearTimer(rn);
      };
    });
    return on(e, { displayName: "Init" }), e;
  }
  var Ve = ut("SchemaReady"), Bl = Q([], "schemaTimer"), Ue = Q({}, "schema"), ki = Q([], "nodes"), xi = Q([], "marks");
  function Zg(t) {
    return {
      ...t,
      parseDOM: t.parseDOM?.map((e) => ({
        priority: t.priority,
        ...e
      }))
    };
  }
  var ry = (t) => (t.inject(Ue, {}).inject(ki, []).inject(xi, []).inject(Bl, [rn]).record(Ve), async () => {
    await t.waitTimers(Bl);
    let e = t.get(gr), n = t.get(Ai).reduce((s, l) => s.use(l.plugin, l.options), e);
    t.set(gr, n);
    let r = Object.fromEntries(t.get(ki).map(([s, l]) => [s, Zg(l)])), i = Object.fromEntries(t.get(xi).map(([s, l]) => [s, Zg(l)])), o = new cl({
      nodes: r,
      marks: i
    });
    return t.set(Ue, o), t.done(Ve), () => {
      t.remove(Ue).remove(ki).remove(xi).remove(Bl).clearTimer(Ve);
    };
  });
  on(ry, { displayName: "Schema" });
  var fr, ht, ey, iy = (ey = class {
    constructor() {
      z(this, fr);
      z(this, ht);
      v(this, fr, new ba()), v(this, ht, null), this.setCtx = (t) => {
        v(this, ht, t);
      }, this.chain = () => {
        if (b(this, ht) == null) throw Os();
        let t = b(this, ht), e = [], n = this.get.bind(this), r = {
          run: () => {
            let o = Zn(...e), s = t.get(Je);
            return o(s.state, s.dispatch, s);
          },
          inline: (o) => (e.push(o), r),
          pipe: i.bind(this)
        };
        function i(o, s) {
          let l = n(o);
          return e.push(l(s)), r;
        }
        return r;
      };
    }
    get ctx() {
      return b(this, ht);
    }
    create(t, e) {
      let n = t.create(b(this, fr).sliceMap);
      return n.set(e), n;
    }
    get(t) {
      return b(this, fr).get(t).get();
    }
    remove(t) {
      return b(this, fr).remove(t);
    }
    call(t, e) {
      if (b(this, ht) == null) throw Os();
      let n = this.get(t)(e), r = b(this, ht).get(Je);
      return n(r.state, r.dispatch, r);
    }
    inline(t) {
      if (b(this, ht) == null) throw Os();
      let e = b(this, ht).get(Je);
      return t(e.state, e.dispatch, e);
    }
  }, fr = new WeakMap(), ht = new WeakMap(), ey);
  function oy(t = "cmdKey") {
    return Q((() => () => !1), t);
  }
  var ee = Q(new iy(), "commands"), Fl = Q([Ve], "commandsTimer"), bi = ut("CommandsReady"), sy = (t) => {
    let e = new iy();
    return e.setCtx(t), t.inject(ee, e).inject(Fl, [Ve]).record(bi), async () => (await t.waitTimers(Fl), t.done(bi), () => {
      t.remove(ee).remove(Fl).clearTimer(bi);
    });
  };
  on(sy, { displayName: "Commands" });
  function OS(t) {
    return t.Backspace = Zn(Cm, kl, gm, Tu), t;
  }
  var hr, qe, ty, ly = (ty = class {
    constructor() {
      z(this, hr);
      z(this, qe);
      v(this, hr, null), v(this, qe, []), this.setCtx = (t) => {
        v(this, hr, t);
      }, this.add = (t) => (b(this, qe).push(t), () => {
        v(this, qe, b(this, qe).filter((e) => e !== t));
      }), this.addObjectKeymap = (t) => {
        let e = [];
        return Object.entries(t).forEach(([n, r]) => {
          if (typeof r == "function") {
            let i = {
              key: n,
              onRun: () => r
            };
            b(this, qe).push(i), e.push(() => {
              v(this, qe, b(this, qe).filter((o) => o !== i));
            });
          } else
            b(this, qe).push(r), e.push(() => {
              v(this, qe, b(this, qe).filter((i) => i !== r));
            });
        }), () => {
          e.forEach((n) => n());
        };
      }, this.addBaseKeymap = () => {
        let t = OS(wm);
        return this.addObjectKeymap(t);
      }, this.build = () => {
        let t = {};
        return b(this, qe).forEach((e) => {
          t[e.key] = [...t[e.key] || [], e];
        }), Object.fromEntries(Object.entries(t).map(([e, n]) => {
          let r = n.sort((o, s) => (s.priority ?? 50) - (o.priority ?? 50));
          return [e, (o, s, l) => {
            let a = b(this, hr);
            if (a == null) throw Tr();
            let u = r.map((c) => c.onRun(a));
            return Zn(...u)(o, s, l);
          }];
        }));
      };
    }
    get ctx() {
      return b(this, hr);
    }
  }, hr = new WeakMap(), qe = new WeakMap(), ty), is = Q(new ly(), "keymap"), pc = Q([Ve], "keymapTimer"), wi = ut("KeymapReady"), RS = (t) => {
    let e = new ly();
    return e.setCtx(t), t.inject(is, e).inject(pc, [Ve]).record(wi), async () => (await t.waitTimers(pc), t.done(wi), () => {
      t.remove(is).remove(pc).clearTimer(wi);
    });
  }, _l = ut("ParserReady"), ay = (() => {
    throw Tr();
  }), Ct = Q(ay, "parser"), dc = Q([], "parserTimer"), uy = (t) => (t.inject(Ct, ay).inject(dc, [Ve]).record(_l), async () => {
    await t.waitTimers(dc);
    let e = t.get(gr), n = t.get(Ue);
    return t.set(Ct, _m.create(n, e)), t.done(_l), () => {
      t.remove(Ct).remove(dc).clearTimer(_l);
    };
  });
  on(uy, { displayName: "Parser" });
  var Ci = ut("SerializerReady"), mc = Q([], "serializerTimer"), cy = (() => {
    throw Tr();
  }), St = Q(cy, "serializer"), fy = (t) => (t.inject(St, cy).inject(mc, [Ve]).record(Ci), async () => {
    await t.waitTimers(mc);
    let e = t.get(gr), n = t.get(Ue);
    return t.set(St, $m.create(n, e)), t.done(Ci), () => {
      t.remove(St).remove(mc).clearTimer(Ci);
    };
  });
  on(fy, { displayName: "Serializer" });
  var es = Q("", "defaultValue"), ts = Q((t) => t, "stateOptions"), $l = Q([], "editorStateTimer"), Vl = ut("EditorStateReady");
  function DS(t, e, n) {
    if (typeof t == "string") return e(t);
    if (t.type === "html") return kt.fromSchema(n).parse(t.dom);
    if (t.type === "json") return We.fromJSON(n, t.value);
    throw Ah(t);
  }
  var PS = new ne("MILKDOWN_STATE_TRACKER"), hy = (t) => (t.inject(es, "").inject(Zo, {}).inject(ts, (e) => e).inject($l, [
    _l,
    Ci,
    bi,
    wi
  ]).record(Vl), async () => {
    await t.waitTimers($l);
    let e = t.get(Ue), n = t.get(Ct), r = t.get(Ti), i = t.get(ts), o = t.get(Mt), s = DS(t.get(es), n, e), l = t.get(is), a = l.addBaseKeymap(), u = [
      ...o,
      new te({
        key: PS,
        state: {
          init: () => {
          },
          apply: (h, p, d, m) => {
            t.set(Zo, m);
          }
        }
      }),
      Im({ rules: r }),
      Pm(l.build())
    ];
    t.set(Mt, u);
    let c = i({
      schema: e,
      doc: s,
      plugins: u
    }), f = Zr.create(c);
    return t.set(Zo, f), t.done(Vl), () => {
      a(), t.remove(es).remove(Zo).remove(ts).remove($l).clearTimer(Vl);
    };
  });
  on(hy, { displayName: "EditorState" });
  var vi = Q([], "pasteRule"), jl = Q([Ve], "pasteRuleTimer"), Hl = ut("PasteRuleReady"), py = (t) => (t.inject(vi, []).inject(jl, [Ve]).record(Hl), async () => (await t.waitTimers(jl), t.done(Hl), () => {
    t.remove(vi).remove(jl).clearTimer(Hl);
  }));
  on(py, { displayName: "PasteRule" });
  var ns = ut("EditorViewReady"), Wl = Q([], "editorViewTimer"), yr = Q({}, "editorViewOptions"), rs = Q(null, "root"), gc = Q(null, "rootDOM"), yc = Q({}, "rootAttrs");
  function LS(t, e) {
    let n = document.createElement("div");
    n.className = "milkdown", t.appendChild(n), e.set(gc, n);
    let r = e.get(yc);
    return Object.entries(r).forEach(([i, o]) => n.setAttribute(i, o)), n;
  }
  function zS(t) {
    t.classList.add("editor"), t.setAttribute("role", "textbox");
  }
  var BS = new ne("MILKDOWN_VIEW_CLEAR"), dy = (t) => (t.inject(rs, document.body).inject(Je, {}).inject(yr, {}).inject(gc, null).inject(yc, {}).inject(Wl, [Vl, Hl]).record(ns), async () => {
    await t.wait(rn);
    let e = t.get(rs) || document.body, n = typeof e == "string" ? document.querySelector(e) : e;
    t.update(Mt, (a) => [new te({
      key: BS,
      view: (u) => {
        let c = n ? LS(n, t) : void 0;
        return (() => {
          if (c && n) {
            let h = u.dom;
            n.replaceChild(c, h), c.appendChild(h);
          }
        })(), { destroy: () => {
          c?.parentNode && c?.parentNode.replaceChild(u.dom, c), c?.remove();
        } };
      }
    }), ...a]), await t.waitTimers(Wl);
    let r = t.get(Zo), i = t.get(yr), o = Object.fromEntries(t.get(ql)), s = Object.fromEntries(t.get(Kl)), l = new Yo(n, {
      state: r,
      nodeViews: o,
      markViews: s,
      transformPasted: (a, u, c) => (t.get(vi).sort((f, h) => (h.priority ?? 50) - (f.priority ?? 50)).map((f) => f.run).forEach((f) => {
        a = f(a, u, c);
      }), a),
      ...i
    });
    return zS(l.dom), t.set(Je, l), t.done(ns), () => {
      l?.destroy(), t.remove(rs).remove(Je).remove(yr).remove(gc).remove(yc).remove(Wl).clearTimer(ns);
    };
  });
  on(dy, { displayName: "EditorView" });
  var pr, it, tn, Si, ss, ls, Ke, nn, dr, as, mr, Mi, us, Rn, Ni, Ii, my = (Ii = class {
    constructor() {
      z(this, pr);
      z(this, it);
      z(this, tn);
      z(this, Si);
      z(this, ss);
      z(this, ls);
      z(this, Ke);
      z(this, nn);
      z(this, dr);
      z(this, as);
      z(this, mr);
      z(this, Mi);
      z(this, us);
      z(this, Rn);
      z(this, Ni);
      v(this, pr, !1), v(this, it, "Idle"), v(this, tn, []), v(this, Si, () => {
      }), v(this, ss, new ba()), v(this, ls, new Vh()), v(this, Ke, /* @__PURE__ */ new Map()), v(this, nn, /* @__PURE__ */ new Map()), v(this, dr, new $h(b(this, ss), b(this, ls))), v(this, as, () => {
        let e = vS(async (r) => {
          await Promise.all(b(this, tn).map((i) => Promise.resolve(i(r))));
        }), n = [
          ry,
          uy,
          fy,
          sy,
          RS,
          py,
          hy,
          dy,
          ES(this),
          e
        ];
        b(this, mr).call(this, n, b(this, nn));
      }), v(this, mr, (e, n) => {
        e.forEach((r) => {
          let i = b(this, dr).produce(b(this, pr) ? r.meta : void 0), o = r(i);
          n.set(r, {
            ctx: i,
            handler: o,
            cleanup: void 0
          });
        });
      }), v(this, Mi, (e, n = !1) => Promise.all([e].flat().map(async (r) => {
        let i = b(this, Ke).get(r)?.cleanup;
        return n ? b(this, Ke).delete(r) : b(this, Ke).set(r, {
          ctx: void 0,
          handler: void 0,
          cleanup: void 0
        }), typeof i == "function" ? i() : i;
      }))), v(this, us, async () => {
        await Promise.all([...b(this, nn).entries()].map(async ([e, { cleanup: n }]) => typeof n == "function" ? n() : n)), b(this, nn).clear();
      }), v(this, Rn, (e) => {
        v(this, it, e), b(this, Si).call(this, e);
      }), v(this, Ni, (e) => [...e.entries()].map(async ([n, r]) => {
        let { ctx: i, handler: o } = r;
        if (!o) return;
        let s = await o();
        e.set(n, {
          ctx: i,
          handler: o,
          cleanup: s
        });
      })), this.enableInspector = (e = !0) => (v(this, pr, e), this), this.onStatusChange = (e) => (v(this, Si, e), this), this.config = (e) => (b(this, tn).push(e), this), this.removeConfig = (e) => (v(this, tn, b(this, tn).filter((n) => n !== e)), this), this.use = (e) => {
        let n = [e].flat();
        return n.flat().forEach((r) => {
          b(this, Ke).set(r, {
            ctx: void 0,
            handler: void 0,
            cleanup: void 0
          });
        }), b(this, it) === "Created" && b(this, mr).call(this, n, b(this, Ke)), this;
      }, this.remove = async (e) => b(this, it) === "OnCreate" ? (console.warn("[Milkdown]: You are trying to remove plugins when the editor is creating, this is not recommended, please check your code."), new Promise((n) => {
        setTimeout(() => {
          n(this.remove(e));
        }, 50);
      })) : (await b(this, Mi).call(this, [e].flat(), !0), this), this.create = async () => b(this, it) === "OnCreate" ? this : (b(this, it) === "Created" && await this.destroy(), b(this, Rn).call(this, "OnCreate"), b(this, as).call(this), b(this, mr).call(this, [...b(this, Ke).keys()], b(this, Ke)), await Promise.all([b(this, Ni).call(this, b(this, nn)), b(this, Ni).call(this, b(this, Ke))].flat()), b(this, Rn).call(this, "Created"), this), this.destroy = async (e = !1) => b(this, it) === "Destroyed" || b(this, it) === "OnDestroy" ? this : b(this, it) === "OnCreate" ? new Promise((n) => {
        setTimeout(() => {
          n(this.destroy(e));
        }, 50);
      }) : (e && v(this, tn, []), b(this, Rn).call(this, "OnDestroy"), await b(this, Mi).call(this, [...b(this, Ke).keys()], e), await b(this, us).call(this), b(this, Rn).call(this, "Destroyed"), this), this.action = (e) => e(b(this, dr)), this.inspect = () => b(this, pr) ? [...b(this, nn).values(), ...b(this, Ke).values()].map(({ ctx: e }) => e?.inspector?.read()).filter((e) => !!e) : (console.warn("[Milkdown]: You are trying to collect inspection when inspector is disabled, please enable inspector by `editor.enableInspector()` first."), []);
    }
    static make() {
      return new Ii();
    }
    get ctx() {
      return b(this, dr);
    }
    get status() {
      return b(this, it);
    }
  }, pr = new WeakMap(), it = new WeakMap(), tn = new WeakMap(), Si = new WeakMap(), ss = new WeakMap(), ls = new WeakMap(), Ke = new WeakMap(), nn = new WeakMap(), dr = new WeakMap(), as = new WeakMap(), mr = new WeakMap(), Mi = new WeakMap(), us = new WeakMap(), Rn = new WeakMap(), Ni = new WeakMap(), Ii);

  // node_modules/nanoid/index.browser.js
  var FS = (t) => crypto.getRandomValues(new Uint8Array(t)), _S = (t, e, n) => {
    let r = 256 - 256 % t.length;
    if (r === 256) {
      let i = t.length - 1;
      return (o = e) => {
        if (!o) return "";
        let s = "";
        for (; ; ) {
          let l = n(o), a = o |= 0;
          for (; a--; )
            if (s += t[l[a] & i], s.length >= o) return s;
        }
      };
    }
    return (i = e) => {
      if (!i) return "";
      let o = "", s = Math.ceil(1.6 * 256 * i / r);
      for (; ; ) {
        let l = n(s), a = s;
        for (; a--; )
          if (l[a] < r && (o += t[l[a] % t.length], o.length >= i))
            return o;
      }
    };
  }, gy = (t, e = 21) => _S(t, e | 0, FS);

  // node_modules/@milkdown/utils/lib/index.js
  var az = gy("abcedfghicklmn", 10);
  function yy(t, e, n) {
    let r = t.findIndex(([o]) => o === e);
    if (r === -1) return [...t, n];
    let i = t.slice();
    return i[r] = n, i;
  }
  function W(t, e) {
    let n = oy(t), r = (i) => async () => {
      r.key = n, await i.wait(bi);
      let o = e(i);
      return i.get(ee).create(n, o), r.run = (s) => i.get(ee).call(t, s), () => {
        i.get(ee).remove(n);
      };
    };
    return r;
  }
  function De(t) {
    let e = (n) => async () => {
      await n.wait(Ve);
      let r = t(n);
      return n.update(Ti, (i) => [...i, r]), e.inputRule = r, () => {
        n.update(Ti, (i) => i.filter((o) => o !== r));
      };
    };
    return e;
  }
  function ky(t) {
    let e = (n) => async () => {
      await n.wait(Ve);
      let r = t(n);
      return n.update(vi, (i) => [...i, r]), e.pasteRule = r, () => {
        n.update(vi, (i) => i.filter((o) => o !== r));
      };
    };
    return e;
  }
  function $S(t, e) {
    let n = (r) => async () => {
      let i = e(r);
      return r.update(xi, (o) => yy(o, t, [t, i])), n.id = t, n.schema = i, () => {
        r.update(xi, (o) => o.filter(([s]) => s !== t));
      };
    };
    return n.type = (r) => {
      let i = r.get(Ue).marks[t];
      if (!i) throw zh(t);
      return i;
    }, n;
  }
  function Jl(t, e) {
    let n = (r) => async () => {
      let i = e(r);
      return r.update(ki, (o) => yy(o, t, [t, i])), n.id = t, n.schema = i, () => {
        r.update(ki, (o) => o.filter(([s]) => s !== t));
      };
    };
    return n.type = (r) => {
      let i = r.get(Ue).nodes[t];
      if (!i) throw Lh(t);
      return i;
    }, n;
  }
  function ke(t) {
    let e, n = (r) => async () => (await r.wait(Ve), e = t(r), r.update(Mt, (i) => [...i, e]), () => {
      r.update(Mt, (i) => i.filter((o) => o !== e));
    });
    return n.plugin = () => e, n.key = () => e.spec.key, n;
  }
  function VS(t) {
    let e = (n) => async () => {
      await n.wait(wi);
      let r = n.get(is), i = t(n), o = r.addObjectKeymap(i);
      return e.keymap = i, () => {
        o();
      };
    };
    return e;
  }
  function Ge(t, e) {
    let n = Q(t, e), r = (i) => (i.inject(n), () => () => {
      i.remove(n);
    });
    return r.key = n, r;
  }
  function pe(t, e) {
    let n = Ge(e, t), r = Jl(t, (o) => o.get(n.key)(o)), i = [n, r];
    return i.id = r.id, i.node = r, i.type = (o) => r.type(o), i.ctx = n, i.key = n.key, i.extendSchema = (o) => pe(t, o(e)), i;
  }
  function Pn(t, e) {
    let n = Ge(e, t), r = $S(t, (o) => o.get(n.key)(o)), i = [n, r];
    return i.id = r.id, i.mark = r, i.type = (o) => r.type(o), i.ctx = n, i.key = n.key, i.extendSchema = (o) => Pn(t, o(e)), i;
  }
  function Ie(t, e) {
    let n = Ge(Object.fromEntries(Object.entries(e).map(([o, { shortcuts: s, priority: l }]) => [o, {
      shortcuts: s,
      priority: l
    }])), `${t}Keymap`), r = VS((o) => {
      let s = o.get(n.key), l = Object.entries(e).flatMap(([a, { command: u }]) => {
        let c = s[a], f = [c.shortcuts].flat(), h = c.priority;
        return f.map((p) => [p, {
          key: p,
          onRun: u,
          priority: h
        }]);
      });
      return Object.fromEntries(l);
    }), i = [n, r];
    return i.ctx = n, i.shortcuts = r, i.key = n.key, i.keymap = r.keymap, i;
  }
  var pt = (t, e = () => ({})) => Ge(e, `${t}Attr`), kr = (t, e = () => ({})) => Ge(e, `${t}Attr`);
  function sn(t, e, n) {
    let r = Ge(n ?? {}, t), i = (s) => async () => {
      await s.wait(rn);
      let l = {
        plugin: e(s),
        options: s.get(r.key)
      };
      return s.update(Ai, (a) => [...a, l]), () => {
        s.update(Ai, (a) => a.filter((u) => u !== l));
      };
    }, o = [r, i];
    return o.id = t, o.plugin = i, o.options = r, o;
  }
  function xy(t, e) {
    return (n) => n.get(ee).call(t, e);
  }
  function by(t) {
    return (e) => {
      let n = e.get(Je), r = e.get(Ue), i = e.get(St);
      if (!t) return i(n.state.doc);
      let o = n.state.doc.slice(t.from, t.to, !0), s = r.topNodeType.createAndFill(null, o.content);
      return s ? i(s) : (console.error("No document found"), "");
    };
  }
  function wy(t, e = !1) {
    return (n) => {
      let r = n.get(Je), i = n.get(Ct)(t);
      if (!i) return;
      if (!e) {
        let u = r.state.selection.content();
        return r.dispatch(r.state.tr.replaceSelection(new E(i.content, u.openStart, u.openEnd)).scrollIntoView());
      }
      let o = n.get(Ue), s = xt.fromSchema(o).serializeFragment(i.content), l = kt.fromSchema(o).parseSlice(s), a = wl(l);
      if (a) {
        r.dispatch(r.state.tr.replaceSelectionWith(a, !0));
        return;
      }
      r.dispatch(r.state.tr.replaceSelection(l));
    };
  }
  function Cy(t, e = !1) {
    return (n) => {
      let r = n.get(Je), i = n.get(Ct)(t);
      if (!i) return;
      if (!e) {
        let { state: a } = r;
        return r.dispatch(a.tr.replace(0, a.doc.content.size, new E(i.content, 0, 0)));
      }
      let o = n.get(Ue), s = n.get(ts)({
        schema: o,
        doc: i,
        plugins: n.get(Mt)
      }), l = Zr.create(s);
      r.updateState(l);
    };
  }

  // node_modules/prosemirror-schema-list/dist/index.js
  function Ei(t, e) {
    return t instanceof Ot ? e == t : t.indexOf(e) > -1;
  }
  function Sy(t, e) {
    return function(n, r) {
      let { $from: i, $to: o, node: s } = n.selection;
      if (s && s.isBlock || i.depth < 2 || !i.sameParent(o))
        return !1;
      let l = i.node(-1);
      if (!Ei(t, l.type))
        return !1;
      if (i.parent.content.size == 0 && i.node(-1).childCount == i.indexAfter(-1)) {
        if (i.depth == 3 || !Ei(t, i.node(-3).type) || i.index(-2) != i.node(-2).childCount - 1)
          return !1;
        if (r) {
          let f = A.empty, h = i.index(-1) ? 1 : i.index(-2) ? 2 : 3;
          for (let g = i.depth - h; g >= i.depth - 3; g--)
            f = A.from(i.node(g).copy(f));
          let p = i.indexAfter(-1) < i.node(-2).childCount ? 1 : i.indexAfter(-2) < i.node(-3).childCount ? 2 : 3;
          f = f.append(A.from(i.node(-3).type.createAndFill()));
          let d = i.before(i.depth - (h - 1)), m = n.tr.replace(d, i.after(-p), new E(f, 4 - h, 0)), y = -1;
          m.doc.nodesBetween(d, m.doc.content.size, (g, M) => {
            if (y > -1)
              return !1;
            g.isTextblock && g.content.size == 0 && (y = M + 1);
          }), y > -1 && m.setSelection(_.near(m.doc.resolve(y))), r(m.scrollIntoView());
        }
        return !0;
      }
      let a = o.pos == i.end() ? l.contentMatchAt(0).defaultType : null, u = n.tr.delete(i.pos, o.pos), c = a || e ? [
        e ? { type: l.type, attrs: e } : null,
        a ? { type: a } : null
      ] : void 0;
      return Qn(u.doc, i.pos, 2, c) ? (r && r(u.split(i.pos, 2, c).scrollIntoView()), !0) : !1;
    };
  }
  function My(t) {
    return function(e, n) {
      let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && Ei(t, s.firstChild.type));
      return o ? n ? Ei(t, r.node(o.depth - 1).type) ? jS(e, n, o) : HS(e, n, o) : !0 : !1;
    };
  }
  function jS(t, e, n) {
    let r = t.tr, i = n.end, o = n.$to.end(n.depth), s = n.parent.child(n.endIndex - 1).type;
    i < o && (r.step(new Me(i - 1, o, i, o, new E(A.from(s.create(null, n.parent.copy())), 1, 0), 1, !0)), n = new xo(r.doc.resolve(n.$from.pos), r.doc.resolve(o), n.depth));
    let l = Yr(n);
    if (l == null)
      return !1;
    r.lift(n, l);
    let a = r.doc.resolve(r.mapping.map(i, -1) - 1);
    return Yn(r.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && r.join(a.pos), e(r.scrollIntoView()), !0;
  }
  function HS(t, e, n) {
    let r = t.tr, i = n.parent;
    for (let p = n.end, d = n.endIndex - 1, m = n.startIndex; d > m; d--)
      p -= i.child(d).nodeSize, r.delete(p - 1, p + 1);
    let o = r.doc.resolve(n.start), s = o.nodeAfter;
    if (r.mapping.map(n.end) != n.start + o.nodeAfter.nodeSize)
      return !1;
    let l = n.startIndex == 0, a = n.endIndex == i.childCount, u = o.node(-1), c = o.index(-1);
    if (!u.canReplace(c + (l ? 0 : 1), c + 1, s.content.append(a ? A.empty : A.from(i))))
      return !1;
    let f = o.pos, h = f + s.nodeSize;
    return r.step(new Me(f - (l ? 1 : 0), h + (a ? 1 : 0), f + 1, h - 1, new E((l ? A.empty : A.from(i.copy(A.empty))).append(a ? A.empty : A.from(i.copy(A.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
  }
  function Ny(t) {
    return function(e, n) {
      let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (u) => u.childCount > 0 && Ei(t, u.firstChild.type));
      if (!o)
        return !1;
      let s = o.startIndex;
      if (s == 0)
        return !1;
      let l = o.parent, a = l.child(s - 1);
      if (!Ei(t, a.type))
        return !1;
      if (n) {
        let u = a.lastChild && a.lastChild.type == l.type, c = A.from(u ? a.lastChild.lastChild.type.create() : null), f = new E(A.from(a.type.create(null, A.from(l.type.create(null, c)))), u ? 3 : 1, 0), h = o.start, p = o.end;
        n(e.tr.step(new Me(h - (u ? 3 : 1), p, h, p, f, 1, !0)).scrollIntoView());
      }
      return !0;
    };
  }

  // node_modules/mdast-util-definitions/lib/index.js
  function kc(t) {
    let e = /* @__PURE__ */ new Map();
    if (!t || !t.type)
      throw new Error("mdast-util-definitions expected node");
    return tt(t, "definition", function(r) {
      let i = Iy(r.identifier);
      i && !e.get(i) && e.set(i, r);
    }), n;
    function n(r) {
      let i = Iy(r);
      return e.get(i);
    }
  }
  function Iy(t) {
    return String(t || "").toUpperCase();
  }

  // node_modules/remark-inline-links/lib/index.js
  function Ul() {
    return function(t) {
      let e = kc(t);
      tt(t, function(n, r, i) {
        if (n.type === "definition" && i !== void 0 && typeof r == "number")
          return i.children.splice(r, 1), [ct, r];
        if (n.type === "imageReference" || n.type === "linkReference") {
          let o = e(n.identifier);
          if (o && i && typeof r == "number")
            return i.children[r] = n.type === "imageReference" ? { type: "image", url: o.url, title: o.title, alt: n.alt } : {
              type: "link",
              url: o.url,
              title: o.title,
              children: n.children
            }, [ct, r];
        }
      });
    };
  }

  // node_modules/@milkdown/preset-commonmark/lib/index.js
  function WS(t) {
    let e = { ...t };
    return e.position && (e.position = {
      start: { ...e.position.start },
      end: { ...e.position.end }
    }), delete e.children, e;
  }
  var qS = "<br />", KS = /^<br\s*\/?\s*>$/i, JS = (t) => typeof t == "string" && KS.test(t.trim());
  function Ay(t, e) {
    if (!(e.childCount >= 1 && e.lastChild?.type.name === "hardbreak")) {
      t.next(e.content);
      return;
    }
    let n = [];
    e.content.forEach((r, i, o) => {
      o !== e.childCount - 1 && n.push(r);
    }), t.next(A.fromArray(n));
  }
  function I(t, e) {
    return Object.assign(t, { meta: {
      package: "@milkdown/preset-commonmark",
      ...e
    } }), t;
  }
  var xc = kr("emphasis");
  I(xc, {
    displayName: "Attr<emphasis>",
    group: "Emphasis"
  });
  var Ri = Pn("emphasis", (t) => ({
    attrs: { marker: {
      default: t.get(Dn).emphasis || "*",
      validate: "string"
    } },
    parseDOM: [
      { tag: "i" },
      { tag: "em" },
      {
        style: "font-style",
        getAttrs: (e) => e === "italic"
      }
    ],
    toDOM: (e) => ["em", t.get(xc.key)(e)],
    parseMarkdown: {
      match: (e) => e.type === "emphasis",
      runner: (e, n, r) => {
        e.openMark(r, { marker: n.marker }), e.next(n.children), e.closeMark(r);
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "emphasis",
      runner: (e, n) => {
        e.withMark(n, "emphasis", void 0, { marker: n.attrs.marker });
      }
    }
  }));
  I(Ri.mark, {
    displayName: "MarkSchema<emphasis>",
    group: "Emphasis"
  });
  I(Ri.ctx, {
    displayName: "MarkSchemaCtx<emphasis>",
    group: "Emphasis"
  });
  var cs = W("ToggleEmphasis", (t) => () => ni(Ri.type(t)));
  I(cs, {
    displayName: "Command<toggleEmphasisCommand>",
    group: "Emphasis"
  });
  var vy = De((t) => er(/(?:^|[^*])\*([^*]+)\*$/, Ri.type(t), {
    getAttr: () => ({ marker: "*" }),
    updateCaptured: ({ fullMatch: e, start: n }) => e.startsWith("*") ? {} : {
      fullMatch: e.slice(1),
      start: n + 1
    }
  }));
  I(vy, {
    displayName: "InputRule<emphasis>|Star",
    group: "Emphasis"
  });
  var Ey = De((t) => er(/\b_(?![_\s])(.*?[^_\s])_$/, Ri.type(t), {
    getAttr: () => ({ marker: "_" }),
    updateCaptured: ({ fullMatch: e, start: n }) => e.startsWith("_") ? {} : {
      fullMatch: e.slice(1),
      start: n + 1
    }
  }));
  I(Ey, {
    displayName: "InputRule<emphasis>|Underscore",
    group: "Emphasis"
  });
  var bc = Ie("emphasisKeymap", { ToggleEmphasis: {
    shortcuts: "Mod-i",
    command: (t) => {
      let e = t.get(ee);
      return () => e.call(cs.key);
    }
  } });
  I(bc.ctx, {
    displayName: "KeymapCtx<emphasis>",
    group: "Emphasis"
  });
  I(bc.shortcuts, {
    displayName: "Keymap<emphasis>",
    group: "Emphasis"
  });
  var wc = kr("strong");
  I(wc, {
    displayName: "Attr<strong>",
    group: "Strong"
  });
  var fs = Pn("strong", (t) => ({
    attrs: { marker: {
      default: t.get(Dn).strong || "*",
      validate: "string"
    } },
    parseDOM: [
      {
        tag: "b",
        getAttrs: (e) => e.style.fontWeight != "normal" && null
      },
      { tag: "strong" },
      {
        style: "font-style",
        getAttrs: (e) => e === "bold"
      },
      {
        style: "font-weight=400",
        clearMark: (e) => e.type.name == "strong"
      },
      {
        style: "font-weight",
        getAttrs: (e) => /^(bold(er)?|[5-9]\d{2,})$/.test(e) && null
      }
    ],
    toDOM: (e) => ["strong", t.get(wc.key)(e)],
    parseMarkdown: {
      match: (e) => e.type === "strong",
      runner: (e, n, r) => {
        e.openMark(r, { marker: n.marker }), e.next(n.children), e.closeMark(r);
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "strong",
      runner: (e, n) => {
        e.withMark(n, "strong", void 0, { marker: n.attrs.marker });
      }
    }
  }));
  I(fs.mark, {
    displayName: "MarkSchema<strong>",
    group: "Strong"
  });
  I(fs.ctx, {
    displayName: "MarkSchemaCtx<strong>",
    group: "Strong"
  });
  var hs = W("ToggleStrong", (t) => () => ni(fs.type(t)));
  I(hs, {
    displayName: "Command<toggleStrongCommand>",
    group: "Strong"
  });
  var Oy = De((t) => er(/(?<![\w:/])(?:\*\*|__)([^*_]+?)(?:\*\*|__)(?![\w/])$/, fs.type(t), { getAttr: (e) => ({ marker: e[0].startsWith("*") ? "*" : "_" }) }));
  I(Oy, {
    displayName: "InputRule<strong>",
    group: "Strong"
  });
  var Cc = Ie("strongKeymap", { ToggleBold: {
    shortcuts: ["Mod-b"],
    command: (t) => {
      let e = t.get(ee);
      return () => e.call(hs.key);
    }
  } });
  I(Cc.ctx, {
    displayName: "KeymapCtx<strong>",
    group: "Strong"
  });
  I(Cc.shortcuts, {
    displayName: "Keymap<strong>",
    group: "Strong"
  });
  var Sc = kr("inlineCode");
  I(Sc, {
    displayName: "Attr<inlineCode>",
    group: "InlineCode"
  });
  var Ln = Pn("inlineCode", (t) => ({
    priority: 100,
    code: !0,
    inclusive: !1,
    parseDOM: [{ tag: "code" }],
    toDOM: (e) => ["code", t.get(Sc.key)(e)],
    parseMarkdown: {
      match: (e) => e.type === "inlineCode",
      runner: (e, n, r) => {
        e.openMark(r), e.addText(n.value), e.closeMark(r);
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "inlineCode",
      runner: (e, n, r) => (e.withMark(n, "inlineCode", r.text || ""), !0)
    }
  }));
  I(Ln.mark, {
    displayName: "MarkSchema<inlineCode>",
    group: "InlineCode"
  });
  I(Ln.ctx, {
    displayName: "MarkSchemaCtx<inlineCode>",
    group: "InlineCode"
  });
  var ps = W("ToggleInlineCode", (t) => () => (e, n) => {
    let { selection: r, tr: i } = e;
    if (r.empty) return !1;
    let { from: o, to: s } = r;
    return e.doc.rangeHasMark(o, s, Ln.type(t)) ? (n?.(i.removeMark(o, s, Ln.type(t))), !0) : (Object.keys(e.schema.marks).filter((l) => l !== Ln.type.name).map((l) => e.schema.marks[l]).forEach((l) => {
      i.removeMark(o, s, l);
    }), n?.(i.addMark(o, s, Ln.type(t).create())), !0);
  });
  I(ps, {
    displayName: "Command<toggleInlineCodeCommand>",
    group: "InlineCode"
  });
  var Ry = De((t) => er(/(?:`)([^`]+)(?:`)$/, Ln.type(t)));
  I(Ry, {
    displayName: "InputRule<inlineCodeInputRule>",
    group: "InlineCode"
  });
  var Mc = Ie("inlineCodeKeymap", { ToggleInlineCode: {
    shortcuts: "Mod-e",
    command: (t) => {
      let e = t.get(ee);
      return () => e.call(ps.key);
    }
  } });
  I(Mc.ctx, {
    displayName: "KeymapCtx<inlineCode>",
    group: "InlineCode"
  });
  I(Mc.shortcuts, {
    displayName: "Keymap<inlineCode>",
    group: "InlineCode"
  });
  var US = /* @__PURE__ */ new Set([
    "http:",
    "https:",
    "mailto:",
    "tel:",
    "ftp:"
  ]);
  function GS(t) {
    return t <= 32 || t >= 127 && t <= 160 || t >= 8203 && t <= 8205 || t === 8232 || t === 8233 || t === 65279;
  }
  function QS(t) {
    let e = "";
    for (let n of t) GS(n.codePointAt(0) ?? 0) || (e += n);
    return e;
  }
  function YS(t) {
    if (typeof t != "string") return "";
    let e = t.trim();
    if (!e) return "";
    let n = QS(e), r = /^([a-z][a-z0-9+.-]*):/i.exec(n)?.[1];
    return !r || US.has(`${r.toLowerCase()}:`) ? e : "";
  }
  var Nc = kr("link");
  I(Nc, {
    displayName: "Attr<link>",
    group: "Link"
  });
  var Oi = Pn("link", (t) => ({
    attrs: {
      href: { validate: "string" },
      title: {
        default: null,
        validate: "string|null"
      }
    },
    parseDOM: [{
      tag: "a[href]",
      getAttrs: (e) => {
        if (!(e instanceof HTMLElement)) throw et(e);
        return {
          href: e.getAttribute("href"),
          title: e.getAttribute("title")
        };
      }
    }],
    toDOM: (e) => ["a", {
      ...t.get(Nc.key)(e),
      ...e.attrs,
      href: YS(e.attrs.href)
    }],
    parseMarkdown: {
      match: (e) => e.type === "link",
      runner: (e, n, r) => {
        let i = n.url, o = n.title;
        e.openMark(r, {
          href: i,
          title: o
        }), e.next(n.children), e.closeMark(r);
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "link",
      runner: (e, n) => {
        e.withMark(n, "link", void 0, {
          title: n.attrs.title,
          url: n.attrs.href
        });
      }
    }
  }));
  I(Oi.mark, {
    displayName: "MarkSchema<link>",
    group: "Link"
  });
  var Yl = W("ToggleLink", (t) => (e = {}) => ni(Oi.type(t), e));
  I(Yl, {
    displayName: "Command<toggleLinkCommand>",
    group: "Link"
  });
  var Dy = W("UpdateLink", (t) => (e = {}) => (n, r) => {
    if (!r) return !1;
    let i, o = -1, { selection: s } = n, { from: l, to: a } = s;
    if (n.doc.nodesBetween(l, l === a ? a + 1 : a, (d, m) => {
      if (Oi.type(t).isInSet(d.marks))
        return i = d, o = m, !1;
    }), !i) return !1;
    let u = i.marks.find(({ type: d }) => d === Oi.type(t));
    if (!u) return !1;
    let c = o, f = o + i.nodeSize, { tr: h } = n, p = Oi.type(t).create({
      ...u.attrs,
      ...e
    });
    return p ? (r(h.removeMark(c, f, u).addMark(c, f, p).setSelection(new j(h.selection.$anchor)).scrollIntoView()), !0) : !1;
  });
  I(Dy, {
    displayName: "Command<updateLinkCommand>",
    group: "Link"
  });
  var Py = Jl("doc", () => ({
    content: "block+",
    parseMarkdown: {
      match: ({ type: t }) => t === "root",
      runner: (t, e, n) => {
        t.injectRoot(e, n);
      }
    },
    toMarkdown: {
      match: (t) => t.type.name === "doc",
      runner: (t, e) => {
        t.openNode("root");
        let n = e.childCount > 0 ? e.child(e.childCount - 1) : null, r = n?.type.name === "paragraph" && n.content.size === 0 ? e.content.cut(0, e.content.size - n.nodeSize) : e.content;
        t.next(r);
      }
    }
  }));
  I(Py, {
    displayName: "NodeSchema<doc>",
    group: "Doc"
  });
  var Ly = Object.freeze([
    "root",
    "blockquote",
    "listItem",
    "footnoteDefinition"
  ]), XS = /* @__PURE__ */ new Set([
    "paragraph",
    "heading",
    "tableCell",
    "link",
    "linkReference",
    "emphasis",
    "strong",
    "delete",
    "footnote"
  ]), Gl = Ge(Ly, "blockContainerTypes");
  I(Gl, {
    displayName: "Ctx<blockContainerTypes>",
    group: "Remark"
  });
  var Ty = /* @__PURE__ */ new Set();
  function zy(t) {
    let e = t.isInjected(Gl.key) ? t.get(Gl.key) : Ly, n = /* @__PURE__ */ new Set();
    for (let r of e) {
      if (XS.has(r)) {
        Ty.has(r) || (Ty.add(r), console.warn(`[milkdown/preset-commonmark] "${r}" holds phrasing content and cannot be a block container; it is ignored in blockContainerTypes.`));
        continue;
      }
      n.add(r);
    }
    return n;
  }
  var ZS = /* @__PURE__ */ new Set(["paragraph", "tableCell"]);
  function eM(t, e) {
    return xn(t, (n) => n.type === "html" && JS(n.value), (n, r) => {
      let i = r[r.length - 1];
      if (i) {
        if (ZS.has(i.type)) {
          i.children.length === 1 && (i.children = []);
          return;
        }
        if (e.has(i.type)) {
          let o = n;
          return o.children = [], delete o.value, o.type = "paragraph", ct;
        }
      }
    });
  }
  var Di = sn("remark-preserve-empty-line", (t) => () => (e) => eM(e, zy(t)));
  I(Di.plugin, {
    displayName: "Remark<remarkPreserveEmptyLine>",
    group: "Remark"
  });
  I(Di.options, {
    displayName: "RemarkConfig<remarkPreserveEmptyLine>",
    group: "Remark"
  });
  var Ic = pt("paragraph");
  I(Ic, {
    displayName: "Attr<paragraph>",
    group: "Paragraph"
  });
  var Nt = pe("paragraph", (t) => ({
    content: "inline*",
    group: "block",
    parseDOM: [{ tag: "p" }],
    toDOM: (e) => [
      "p",
      t.get(Ic.key)(e),
      0
    ],
    parseMarkdown: {
      match: (e) => e.type === "paragraph",
      runner: (e, n, r) => {
        e.openNode(r), n.children ? e.next(n.children) : e.addText(n.value || ""), e.closeNode();
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "paragraph",
      runner: (e, n) => {
        e.openNode("paragraph"), (!n.content || n.content.size === 0) && tM(t) ? e.addNode("html", void 0, qS) : Ay(e, n), e.closeNode();
      }
    }
  }));
  function tM(t) {
    return t.isInjected(Di.options.key);
  }
  I(Nt.node, {
    displayName: "NodeSchema<paragraph>",
    group: "Paragraph"
  });
  I(Nt.ctx, {
    displayName: "NodeSchemaCtx<paragraph>",
    group: "Paragraph"
  });
  var Tc = W("TurnIntoText", (t) => () => ti(Nt.type(t)));
  I(Tc, {
    displayName: "Command<turnIntoTextCommand>",
    group: "Paragraph"
  });
  var Ac = Ie("paragraphKeymap", { TurnIntoText: {
    shortcuts: "Mod-Alt-0",
    command: (t) => {
      let e = t.get(ee);
      return () => e.call(Tc.key);
    }
  } });
  I(Ac.ctx, {
    displayName: "KeymapCtx<paragraph>",
    group: "Paragraph"
  });
  I(Ac.shortcuts, {
    displayName: "Keymap<paragraph>",
    group: "Paragraph"
  });
  var nM = Array(6).fill(0).map((t, e) => e + 1);
  function rM(t) {
    return t.textContent.toLowerCase().trim().replace(/\s+/g, "-");
  }
  var Xl = Ge(rM, "headingIdGenerator");
  I(Xl, {
    displayName: "Ctx<HeadingIdGenerator>",
    group: "Heading"
  });
  var vc = pt("heading");
  I(vc, {
    displayName: "Attr<heading>",
    group: "Heading"
  });
  var xr = pe("heading", (t) => {
    let e = t.get(Xl.key);
    return {
      content: "inline*",
      group: "block",
      defining: !0,
      attrs: {
        id: {
          default: "",
          validate: "string"
        },
        level: {
          default: 1,
          validate: "number"
        }
      },
      parseDOM: nM.map((n) => ({
        tag: `h${n}`,
        getAttrs: (r) => {
          if (!(r instanceof HTMLElement)) throw et(r);
          return {
            level: n,
            id: r.id
          };
        }
      })),
      toDOM: (n) => [
        `h${n.attrs.level}`,
        {
          ...t.get(vc.key)(n),
          id: n.attrs.id || e(n)
        },
        0
      ],
      parseMarkdown: {
        match: ({ type: n }) => n === "heading",
        runner: (n, r, i) => {
          let o = r.depth;
          n.openNode(i, { level: o }), n.next(r.children), n.closeNode();
        }
      },
      toMarkdown: {
        match: (n) => n.type.name === "heading",
        runner: (n, r) => {
          n.openNode("heading", void 0, { depth: r.attrs.level }), Ay(n, r), n.closeNode();
        }
      }
    };
  });
  I(xr.node, {
    displayName: "NodeSchema<heading>",
    group: "Heading"
  });
  I(xr.ctx, {
    displayName: "NodeSchemaCtx<heading>",
    group: "Heading"
  });
  var By = De((t) => Eu(/^(?<hashes>#+)\s$/, xr.type(t), (e) => {
    let n = e.groups?.hashes?.length || 0, { $from: r } = t.get(Je).state.selection, i = r.node();
    if (i.type.name === "heading") {
      let o = Number(i.attrs.level) + Number(n);
      return o > 6 && (o = 6), { level: o };
    }
    return { level: n };
  }));
  I(By, {
    displayName: "InputRule<wrapInHeadingInputRule>",
    group: "Heading"
  });
  var Dt = W("WrapInHeading", (t) => (e) => (e ?? (e = 1), e < 1 ? ti(Nt.type(t)) : ti(xr.type(t), { level: e })));
  I(Dt, {
    displayName: "Command<wrapInHeadingCommand>",
    group: "Heading"
  });
  var Ec = W("DowngradeHeading", (t) => () => (e, n, r) => {
    let { $from: i } = e.selection, o = i.node();
    if (o.type !== xr.type(t) || !e.selection.empty || i.parentOffset !== 0) return !1;
    let s = o.attrs.level - 1;
    return s ? (n?.(e.tr.setNodeMarkup(e.selection.$from.before(), void 0, {
      ...o.attrs,
      level: s
    })), !0) : ti(Nt.type(t))(e, n, r);
  });
  I(Ec, {
    displayName: "Command<downgradeHeadingCommand>",
    group: "Heading"
  });
  var Oc = Ie("headingKeymap", {
    TurnIntoH1: {
      shortcuts: "Mod-Alt-1",
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Dt.key, 1);
      }
    },
    TurnIntoH2: {
      shortcuts: "Mod-Alt-2",
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Dt.key, 2);
      }
    },
    TurnIntoH3: {
      shortcuts: "Mod-Alt-3",
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Dt.key, 3);
      }
    },
    TurnIntoH4: {
      shortcuts: "Mod-Alt-4",
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Dt.key, 4);
      }
    },
    TurnIntoH5: {
      shortcuts: "Mod-Alt-5",
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Dt.key, 5);
      }
    },
    TurnIntoH6: {
      shortcuts: "Mod-Alt-6",
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Dt.key, 6);
      }
    },
    DowngradeHeading: {
      shortcuts: ["Delete", "Backspace"],
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Ec.key);
      }
    }
  });
  I(Oc.ctx, {
    displayName: "KeymapCtx<heading>",
    group: "Heading"
  });
  I(Oc.shortcuts, {
    displayName: "Keymap<heading>",
    group: "Heading"
  });
  var Rc = pt("blockquote");
  I(Rc, {
    displayName: "Attr<blockquote>",
    group: "Blockquote"
  });
  var ds = pe("blockquote", (t) => ({
    content: "block+",
    group: "block",
    defining: !0,
    parseDOM: [{ tag: "blockquote" }],
    toDOM: (e) => [
      "blockquote",
      t.get(Rc.key)(e),
      0
    ],
    parseMarkdown: {
      match: ({ type: e }) => e === "blockquote",
      runner: (e, n, r) => {
        e.openNode(r).next(n.children).closeNode();
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "blockquote",
      runner: (e, n) => {
        e.openNode("blockquote").next(n.content).closeNode();
      }
    }
  }));
  I(ds.node, {
    displayName: "NodeSchema<blockquote>",
    group: "Blockquote"
  });
  I(ds.ctx, {
    displayName: "NodeSchemaCtx<blockquote>",
    group: "Blockquote"
  });
  var Fy = De((t) => bl(/^\s*>\s$/, ds.type(t)));
  I(Fy, {
    displayName: "InputRule<wrapInBlockquoteInputRule>",
    group: "Blockquote"
  });
  var ms = W("WrapInBlockquote", (t) => () => xl(ds.type(t)));
  I(ms, {
    displayName: "Command<wrapInBlockquoteCommand>",
    group: "Blockquote"
  });
  var Dc = Ie("blockquoteKeymap", { WrapInBlockquote: {
    shortcuts: "Mod-Shift-b",
    command: (t) => {
      let e = t.get(ee);
      return () => e.call(ms.key);
    }
  } });
  I(Dc.ctx, {
    displayName: "KeymapCtx<blockquote>",
    group: "Blockquote"
  });
  I(Dc.shortcuts, {
    displayName: "Keymap<blockquote>",
    group: "Blockquote"
  });
  var Pc = pt("codeBlock", () => ({
    pre: {},
    code: {}
  }));
  I(Pc, {
    displayName: "Attr<codeBlock>",
    group: "CodeBlock"
  });
  var gs = pe("code_block", (t) => ({
    content: "text*",
    group: "block",
    marks: "",
    defining: !0,
    code: !0,
    attrs: { language: {
      default: "",
      validate: "string"
    } },
    parseDOM: [{
      tag: "pre",
      preserveWhitespace: "full",
      getAttrs: (e) => {
        if (!(e instanceof HTMLElement)) throw et(e);
        return { language: e.dataset.language };
      }
    }],
    toDOM: (e) => {
      let n = t.get(Pc.key)(e), r = e.attrs.language, i = r && r.length > 0 ? { "data-language": r } : void 0;
      return [
        "pre",
        {
          ...n.pre,
          ...i
        },
        [
          "code",
          n.code,
          0
        ]
      ];
    },
    parseMarkdown: {
      match: ({ type: e }) => e === "code",
      runner: (e, n, r) => {
        let i = n.lang ?? "", o = n.value;
        e.openNode(r, { language: i }), o && e.addText(o), e.closeNode();
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "code_block",
      runner: (e, n) => {
        e.addNode("code", void 0, n.content.firstChild?.text || "", { lang: n.attrs.language });
      }
    }
  }));
  I(gs.node, {
    displayName: "NodeSchema<codeBlock>",
    group: "CodeBlock"
  });
  I(gs.ctx, {
    displayName: "NodeSchemaCtx<codeBlock>",
    group: "CodeBlock"
  });
  var _y = De((t) => Eu(/^```(?<language>[a-z]*)?[\s\n]$/, gs.type(t), (e) => ({ language: e.groups?.language ?? "" })));
  I(_y, {
    displayName: "InputRule<createCodeBlockInputRule>",
    group: "CodeBlock"
  });
  var Lc = W("CreateCodeBlock", (t) => (e = "") => ti(gs.type(t), { language: e }));
  I(Lc, {
    displayName: "Command<createCodeBlockCommand>",
    group: "CodeBlock"
  });
  var iM = W("UpdateCodeBlockLanguage", () => ({ pos: t, language: e } = {
    pos: -1,
    language: ""
  }) => (n, r) => t >= 0 ? (r?.(n.tr.setNodeAttribute(t, "language", e)), !0) : !1);
  I(iM, {
    displayName: "Command<updateCodeBlockLanguageCommand>",
    group: "CodeBlock"
  });
  var zc = Ie("codeBlockKeymap", { CreateCodeBlock: {
    shortcuts: "Mod-Alt-c",
    command: (t) => {
      let e = t.get(ee);
      return () => e.call(Lc.key);
    }
  } });
  I(zc.ctx, {
    displayName: "KeymapCtx<codeBlock>",
    group: "CodeBlock"
  });
  I(zc.shortcuts, {
    displayName: "Keymap<codeBlock>",
    group: "CodeBlock"
  });
  var Bc = pt("image");
  I(Bc, {
    displayName: "Attr<image>",
    group: "Image"
  });
  var Pi = pe("image", (t) => ({
    inline: !0,
    group: "inline",
    selectable: !0,
    draggable: !0,
    marks: "",
    atom: !0,
    defining: !0,
    isolating: !0,
    attrs: {
      src: {
        default: "",
        validate: "string"
      },
      alt: {
        default: "",
        validate: "string"
      },
      title: {
        default: "",
        validate: "string"
      }
    },
    parseDOM: [{
      tag: "img[src]",
      getAttrs: (e) => {
        if (!(e instanceof HTMLElement)) throw et(e);
        return {
          src: e.getAttribute("src") || "",
          alt: e.getAttribute("alt") || "",
          title: e.getAttribute("title") || e.getAttribute("alt") || ""
        };
      }
    }],
    toDOM: (e) => ["img", {
      ...t.get(Bc.key)(e),
      ...e.attrs
    }],
    parseMarkdown: {
      match: ({ type: e }) => e === "image",
      runner: (e, n, r) => {
        let i = n.url, o = n.alt ?? "", s = n.title ?? "";
        e.addNode(r, {
          src: i,
          alt: o,
          title: s
        });
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "image",
      runner: (e, n) => {
        e.addNode("image", void 0, void 0, {
          title: n.attrs.title,
          url: n.attrs.src,
          alt: n.attrs.alt
        });
      }
    }
  }));
  I(Pi.node, {
    displayName: "NodeSchema<image>",
    group: "Image"
  });
  I(Pi.ctx, {
    displayName: "NodeSchemaCtx<image>",
    group: "Image"
  });
  var Zl = W("InsertImage", (t) => (e = {}) => (n, r) => {
    if (!r) return !0;
    let { src: i = "", alt: o = "", title: s = "" } = e, l = Pi.type(t).create({
      src: i,
      alt: o,
      title: s
    });
    return l && r(n.tr.replaceSelectionWith(l).scrollIntoView()), !0;
  });
  I(Zl, {
    displayName: "Command<insertImageCommand>",
    group: "Image"
  });
  var $y = W("UpdateImage", (t) => (e = {}) => (n, r) => {
    let i = Om(n.selection, Pi.type(t));
    if (!i) return !1;
    let { node: o, pos: s } = i, l = { ...o.attrs }, { src: a, alt: u, title: c } = e;
    return a !== void 0 && (l.src = a), u !== void 0 && (l.alt = u), c !== void 0 && (l.title = c), r?.(n.tr.setNodeMarkup(s, void 0, l).scrollIntoView()), !0;
  });
  I($y, {
    displayName: "Command<updateImageCommand>",
    group: "Image"
  });
  var oM = De((t) => new we(/!\[(?<alt>.*?)]\((?<filename>.*?)\s*(?="|\))"?(?<title>[^"]+)?"?\)/, (e, n, r, i) => {
    let [o, s, l = "", a] = n;
    return o ? e.tr.replaceWith(r, i, Pi.type(t).create({
      src: l,
      alt: s,
      title: a
    })) : null;
  }));
  I(oM, {
    displayName: "InputRule<insertImageInputRule>",
    group: "Image"
  });
  var Ql = pt("hardbreak", (t) => ({
    "data-type": "hardbreak",
    "data-is-inline": t.attrs.isInline
  }));
  I(Ql, {
    displayName: "Attr<hardbreak>",
    group: "Hardbreak"
  });
  var ys = pe("hardbreak", (t) => ({
    inline: !0,
    group: "inline",
    attrs: { isInline: {
      default: !1,
      validate: "boolean"
    } },
    selectable: !1,
    parseDOM: [{ tag: "br" }, {
      tag: 'span[data-type="hardbreak"]',
      getAttrs: () => ({ isInline: !0 })
    }],
    toDOM: (e) => e.attrs.isInline ? [
      "span",
      t.get(Ql.key)(e),
      " "
    ] : ["br", t.get(Ql.key)(e)],
    parseMarkdown: {
      match: ({ type: e }) => e === "break",
      runner: (e, n, r) => {
        e.addNode(r, { isInline: !!n.data?.isInline });
      }
    },
    leafText: () => `
`,
    toMarkdown: {
      match: (e) => e.type.name === "hardbreak",
      runner: (e, n) => {
        n.attrs.isInline ? e.addNode("text", void 0, `
`) : e.addNode("break");
      }
    }
  }));
  I(ys.node, {
    displayName: "NodeSchema<hardbreak>",
    group: "Hardbreak"
  });
  I(ys.ctx, {
    displayName: "NodeSchemaCtx<hardbreak>",
    group: "Hardbreak"
  });
  var Fc = W("InsertHardbreak", (t) => () => (e, n) => {
    let { selection: r, tr: i } = e;
    if (!(r instanceof j)) return !1;
    if (r.empty) {
      let o = r.$from.node();
      if (o.childCount > 0 && o.lastChild?.type.name === "hardbreak")
        return n?.(i.replaceRangeWith(r.to - 1, r.to, e.schema.node("paragraph")).setSelection(_.near(i.doc.resolve(r.to))).scrollIntoView()), !0;
    }
    return n?.(i.setMeta("hardbreak", !0).replaceSelectionWith(ys.type(t).create(), !1).scrollIntoView()), !0;
  });
  I(Fc, {
    displayName: "Command<insertHardbreakCommand>",
    group: "Hardbreak"
  });
  var _c = Ie("hardbreakKeymap", { InsertHardbreak: {
    shortcuts: "Shift-Enter",
    command: (t) => {
      let e = t.get(ee);
      return () => e.call(Fc.key);
    }
  } });
  I(_c.ctx, {
    displayName: "KeymapCtx<hardbreak>",
    group: "Hardbreak"
  });
  I(_c.shortcuts, {
    displayName: "Keymap<hardbreak>",
    group: "Hardbreak"
  });
  var $c = pt("hr");
  I($c, {
    displayName: "Attr<hr>",
    group: "Hr"
  });
  var ks = pe("hr", (t) => ({
    group: "block",
    parseDOM: [{ tag: "hr" }],
    toDOM: (e) => ["hr", t.get($c.key)(e)],
    parseMarkdown: {
      match: ({ type: e }) => e === "thematicBreak",
      runner: (e, n, r) => {
        e.addNode(r);
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "hr",
      runner: (e) => {
        e.addNode("thematicBreak");
      }
    }
  }));
  I(ks.node, {
    displayName: "NodeSchema<hr>",
    group: "Hr"
  });
  I(ks.ctx, {
    displayName: "NodeSchemaCtx<hr>",
    group: "Hr"
  });
  var Vy = De((t) => new we(/^(?:---|___\s|\*\*\*\s)$/, (e, n, r, i) => {
    let { tr: o } = e;
    return n[0] && o.replaceWith(r - 1, i, ks.type(t).create()), o;
  }));
  I(Vy, {
    displayName: "InputRule<insertHrInputRule>",
    group: "Hr"
  });
  var ea = W("InsertHr", (t) => () => (e, n) => {
    if (!n) return !0;
    let r = Nt.node.type(t).create(), { tr: i, selection: o } = e, { from: s } = o, l = ks.type(t).create();
    if (!l) return !0;
    let a = i.replaceSelectionWith(l).insert(s, r), u = _.findFrom(a.doc.resolve(s), 1, !0);
    return u && n(a.setSelection(u).scrollIntoView()), !0;
  });
  I(ea, {
    displayName: "Command<insertHrCommand>",
    group: "Hr"
  });
  var Vc = pt("bulletList");
  I(Vc, {
    displayName: "Attr<bulletList>",
    group: "BulletList"
  });
  var Li = pe("bullet_list", (t) => ({
    content: "listItem+",
    group: "block",
    attrs: { spread: {
      default: !1,
      validate: "boolean"
    } },
    parseDOM: [{
      tag: "ul",
      getAttrs: (e) => {
        if (!(e instanceof HTMLElement)) throw et(e);
        return { spread: e.dataset.spread === "true" };
      }
    }],
    toDOM: (e) => [
      "ul",
      {
        ...t.get(Vc.key)(e),
        "data-spread": e.attrs.spread
      },
      0
    ],
    parseMarkdown: {
      match: ({ type: e, ordered: n }) => e === "list" && !n,
      runner: (e, n, r) => {
        let i = n.spread ?? !1;
        e.openNode(r, { spread: i }).next(n.children).closeNode();
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "bullet_list",
      runner: (e, n) => {
        e.openNode("list", void 0, {
          ordered: !1,
          spread: n.attrs.spread
        }).next(n.content).closeNode();
      }
    }
  }));
  I(Li.node, {
    displayName: "NodeSchema<bulletList>",
    group: "BulletList"
  });
  I(Li.ctx, {
    displayName: "NodeSchemaCtx<bulletList>",
    group: "BulletList"
  });
  var jy = De((t) => bl(/^\s*([-+*])\s$/, Li.type(t)));
  I(jy, {
    displayName: "InputRule<wrapInBulletListInputRule>",
    group: "BulletList"
  });
  var xs = W("WrapInBulletList", (t) => () => xl(Li.type(t)));
  I(xs, {
    displayName: "Command<wrapInBulletListCommand>",
    group: "BulletList"
  });
  var jc = Ie("bulletListKeymap", { WrapInBulletList: {
    shortcuts: "Mod-Alt-8",
    command: (t) => {
      let e = t.get(ee);
      return () => e.call(xs.key);
    }
  } });
  I(jc.ctx, {
    displayName: "KeymapCtx<bulletListKeymap>",
    group: "BulletList"
  });
  I(jc.shortcuts, {
    displayName: "Keymap<bulletListKeymap>",
    group: "BulletList"
  });
  var Hc = pt("orderedList");
  I(Hc, {
    displayName: "Attr<orderedList>",
    group: "OrderedList"
  });
  var zi = pe("ordered_list", (t) => ({
    content: "listItem+",
    group: "block",
    attrs: {
      order: {
        default: 1,
        validate: "number"
      },
      spread: {
        default: !1,
        validate: "boolean"
      }
    },
    parseDOM: [{
      tag: "ol",
      getAttrs: (e) => {
        if (!(e instanceof HTMLElement)) throw et(e);
        return {
          spread: e.dataset.spread === "true",
          order: e.hasAttribute("start") ? Number(e.getAttribute("start")) : 1
        };
      }
    }],
    toDOM: (e) => [
      "ol",
      {
        ...t.get(Hc.key)(e),
        ...e.attrs.order === 1 ? {} : { start: e.attrs.order },
        "data-spread": e.attrs.spread
      },
      0
    ],
    parseMarkdown: {
      match: ({ type: e, ordered: n }) => e === "list" && !!n,
      runner: (e, n, r) => {
        let i = n.spread ?? !0;
        e.openNode(r, {
          spread: i,
          order: n.start ?? 1
        }).next(n.children).closeNode();
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "ordered_list",
      runner: (e, n) => {
        e.openNode("list", void 0, {
          ordered: !0,
          start: n.attrs.order ?? 1,
          spread: n.attrs.spread
        }), e.next(n.content), e.closeNode();
      }
    }
  }));
  I(zi.node, {
    displayName: "NodeSchema<orderedList>",
    group: "OrderedList"
  });
  I(zi.ctx, {
    displayName: "NodeSchemaCtx<orderedList>",
    group: "OrderedList"
  });
  var Hy = De((t) => bl(/^\s*(\d+)\.\s$/, zi.type(t), (e) => ({ order: Number(e[1]) }), (e, n) => n.childCount + n.attrs.order === Number(e[1])));
  I(Hy, {
    displayName: "InputRule<wrapInOrderedListInputRule>",
    group: "OrderedList"
  });
  var Wc = W("WrapInOrderedList", (t) => () => xl(zi.type(t)));
  I(Wc, {
    displayName: "Command<wrapInOrderedListCommand>",
    group: "OrderedList"
  });
  var qc = Ie("orderedListKeymap", { WrapInOrderedList: {
    shortcuts: "Mod-Alt-7",
    command: (t) => {
      let e = t.get(ee);
      return () => e.call(Wc.key);
    }
  } });
  I(qc.ctx, {
    displayName: "KeymapCtx<orderedList>",
    group: "OrderedList"
  });
  I(qc.shortcuts, {
    displayName: "Keymap<orderedList>",
    group: "OrderedList"
  });
  var Kc = pt("listItem");
  I(Kc, {
    displayName: "Attr<listItem>",
    group: "ListItem"
  });
  var Pt = pe("list_item", (t) => ({
    group: "listItem",
    content: "paragraph block*",
    attrs: {
      label: {
        default: "\u2022",
        validate: "string"
      },
      listType: {
        default: "bullet",
        validate: "string"
      },
      spread: {
        default: !0,
        validate: "boolean"
      }
    },
    defining: !0,
    parseDOM: [{
      tag: "li",
      getAttrs: (e) => {
        if (!(e instanceof HTMLElement)) throw et(e);
        return {
          label: e.dataset.label,
          listType: e.dataset.listType,
          spread: e.dataset.spread === "true"
        };
      }
    }],
    toDOM: (e) => [
      "li",
      {
        ...t.get(Kc.key)(e),
        "data-label": e.attrs.label,
        "data-list-type": e.attrs.listType,
        "data-spread": e.attrs.spread
      },
      0
    ],
    parseMarkdown: {
      match: ({ type: e }) => e === "listItem",
      runner: (e, n, r) => {
        let i = n.label != null ? `${n.label}.` : "\u2022", o = n.label != null ? "ordered" : "bullet", s = n.spread ?? !0;
        e.openNode(r, {
          label: i,
          listType: o,
          spread: s
        }), e.next(n.children), e.closeNode();
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "list_item",
      runner: (e, n) => {
        e.openNode("listItem", void 0, { spread: n.attrs.spread }), e.next(n.content), e.closeNode();
      }
    }
  }));
  I(Pt.node, {
    displayName: "NodeSchema<listItem>",
    group: "ListItem"
  });
  I(Pt.ctx, {
    displayName: "NodeSchemaCtx<listItem>",
    group: "ListItem"
  });
  var Jc = W("SinkListItem", (t) => () => Ny(Pt.type(t)));
  I(Jc, {
    displayName: "Command<sinkListItemCommand>",
    group: "ListItem"
  });
  var Uc = W("LiftListItem", (t) => () => My(Pt.type(t)));
  I(Uc, {
    displayName: "Command<liftListItemCommand>",
    group: "ListItem"
  });
  var Gc = W("SplitListItem", (t) => () => (e, n, r) => Sy(Pt.type(t))(e, n && ((i) => {
    let { $from: o } = e.selection;
    if (o.parent.content.size === 0 && o.node(-1).childCount === o.indexAfter(-1)) {
      let { $from: s } = i.selection;
      i.setNodeMarkup(s.before(-1), void 0, o.node(-3).attrs);
    }
    n(i);
  }), r));
  I(Gc, {
    displayName: "Command<splitListItemCommand>",
    group: "ListItem"
  });
  function sM(t) {
    return (e, n, r) => {
      let { selection: i } = e;
      if (!(i instanceof j)) return !1;
      let { empty: o, $from: s } = i;
      return !o || s.parentOffset !== 0 || s.node(-1).type !== Pt.type(t) ? !1 : Iu(e, n, r);
    };
  }
  var Qc = W("LiftFirstListItem", (t) => () => sM(t));
  I(Qc, {
    displayName: "Command<liftFirstListItemCommand>",
    group: "ListItem"
  });
  var Yc = Ie("listItemKeymap", {
    NextListItem: {
      shortcuts: "Enter",
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Gc.key);
      }
    },
    SinkListItem: {
      shortcuts: ["Tab", "Mod-]"],
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Jc.key);
      }
    },
    LiftListItem: {
      shortcuts: ["Shift-Tab", "Mod-["],
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Uc.key);
      }
    },
    LiftFirstListItem: {
      shortcuts: ["Backspace", "Delete"],
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Qc.key);
      }
    }
  });
  I(Yc.ctx, {
    displayName: "KeymapCtx<listItem>",
    group: "ListItem"
  });
  I(Yc.shortcuts, {
    displayName: "Keymap<listItem>",
    group: "ListItem"
  });
  var Wy = Jl("text", () => ({
    group: "inline",
    parseMarkdown: {
      match: ({ type: t }) => t === "text",
      runner: (t, e) => {
        t.addText(e.value);
      }
    },
    toMarkdown: {
      match: (t) => t.type.name === "text",
      runner: (t, e) => {
        t.addNode("text", void 0, e.text);
      }
    }
  }));
  I(Wy, {
    displayName: "NodeSchema<text>",
    group: "Text"
  });
  var Xc = pt("html");
  I(Xc, {
    displayName: "Attr<html>",
    group: "Html"
  });
  var Zc = pe("html", (t) => ({
    atom: !0,
    group: "inline",
    inline: !0,
    attrs: { value: {
      default: "",
      validate: "string"
    } },
    toDOM: (e) => {
      let n = document.createElement("span"), r = {
        ...t.get(Xc.key)(e),
        "data-value": e.attrs.value,
        "data-type": "html"
      };
      return n.textContent = e.attrs.value, [
        "span",
        r,
        e.attrs.value
      ];
    },
    parseDOM: [{
      tag: 'span[data-type="html"]',
      getAttrs: (e) => ({ value: e.dataset.value ?? "" })
    }],
    parseMarkdown: {
      match: ({ type: e }) => e === "html",
      runner: (e, n, r) => {
        e.addNode(r, { value: n.value });
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "html",
      runner: (e, n) => {
        e.addNode("html", void 0, n.attrs.value);
      }
    }
  }));
  I(Zc.node, {
    displayName: "NodeSchema<html>",
    group: "Html"
  });
  I(Zc.ctx, {
    displayName: "NodeSchemaCtx<html>",
    group: "Html"
  });
  var lM = [
    Py,
    Ic,
    Nt,
    Xl,
    vc,
    xr,
    Ql,
    ys,
    Rc,
    ds,
    Pc,
    gs,
    $c,
    ks,
    Bc,
    Pi,
    Vc,
    Li,
    Hc,
    zi,
    Kc,
    Pt,
    xc,
    Ri,
    wc,
    fs,
    Sc,
    Ln,
    Nc,
    Oi,
    Xc,
    Zc,
    Wy
  ].flat(), aM = [
    Fy,
    jy,
    Hy,
    _y,
    Vy,
    By
  ].flat(), uM = [
    vy,
    Ey,
    Ry,
    Oy
  ], cM = W("IsMarkSelected", () => (t) => (e) => {
    if (!t) return !1;
    let { doc: n, selection: r } = e;
    return n.rangeHasMark(r.from, r.to, t);
  }), fM = W("IsNoteSelected", () => (t) => (e) => t ? Rm(e, t).hasNode : !1), hM = W("ClearTextInCurrentBlock", () => () => (t, e) => {
    let n = t.tr, { $from: r, $to: i } = n.selection, { pos: o } = r, { pos: s } = i, l = o - r.node().content.size;
    return l < 0 ? !1 : (n = n.deleteRange(l, s), e?.(n), !0);
  }), pM = W("SetBlockType", () => (t) => (e, n) => {
    let { nodeType: r, attrs: i = null } = t ?? {};
    if (!r) return !1;
    let o = e.tr, { from: s, to: l } = o.selection;
    try {
      o.setBlockType(s, l, r, i);
    } catch {
      return !1;
    }
    return n?.(o), !0;
  }), dM = W("WrapInBlockType", () => (t) => (e, n) => {
    let { nodeType: r, attrs: i = null } = t ?? {};
    if (!r) return !1;
    let o = e.tr;
    try {
      let { $from: s, $to: l } = o.selection, a = s.blockRange(l), u = a && Gn(a, r, i);
      if (!u) return !1;
      o = o.wrap(a, u);
    } catch {
      return !1;
    }
    return n?.(o), !0;
  }), mM = W("AddBlockType", () => (t) => (e, n) => {
    let { nodeType: r, attrs: i = null } = t ?? {};
    if (!r) return !1;
    let o = e.tr;
    try {
      let s = r instanceof We ? r : r.createAndFill(i);
      if (!s) return !1;
      o.replaceSelectionWith(s);
    } catch {
      return !1;
    }
    return n?.(o), !0;
  }), gM = W("SelectTextNearPos", () => (t) => (e, n) => {
    let { pos: r } = t ?? {};
    if (r == null) return !1;
    let i = (s, l, a) => Math.min(Math.max(s, l), a), o = e.tr;
    try {
      let s = e.doc.resolve(i(r, 0, e.doc.content.size));
      o.setSelection(j.near(s));
    } catch {
      return !1;
    }
    return n?.(o.scrollIntoView()), !0;
  }), yM = [
    Tc,
    ms,
    Dt,
    Ec,
    Lc,
    Fc,
    ea,
    Zl,
    $y,
    Wc,
    xs,
    Jc,
    Gc,
    Uc,
    Qc,
    cs,
    ps,
    hs,
    Yl,
    Dy,
    cM,
    fM,
    hM,
    pM,
    dM,
    mM,
    gM
  ], kM = [
    Dc,
    zc,
    _c,
    Oc,
    Yc,
    qc,
    jc,
    Ac,
    bc,
    Mc,
    Cc
  ].flat(), ef = sn("remarkAddOrderInList", () => () => (t) => {
    tt(t, "list", (e) => {
      if (e.ordered) {
        let n = e.start ?? 1;
        e.children.forEach((r, i) => {
          r.label = i + n;
        });
      }
    });
  });
  I(ef.plugin, {
    displayName: "Remark<remarkAddOrderInListPlugin>",
    group: "Remark"
  });
  I(ef.options, {
    displayName: "RemarkConfig<remarkAddOrderInListPlugin>",
    group: "Remark"
  });
  var tf = sn("remarkLineBreak", () => () => (t) => {
    let e = /(?<![\t ])[\t ]*(?:\r?\n|\r)/g;
    tt(t, "text", (n, r, i) => {
      if (!n.value || typeof n.value != "string") return;
      let o = [], s = 0;
      e.lastIndex = 0;
      let l = e.exec(n.value);
      for (; l; ) {
        let a = l.index;
        s !== a && o.push({
          type: "text",
          value: n.value.slice(s, a)
        }), o.push({
          type: "break",
          data: { isInline: !0 }
        }), s = a + l[0].length, l = e.exec(n.value);
      }
      if (o.length > 0 && i && typeof r == "number")
        return s < n.value.length && o.push({
          type: "text",
          value: n.value.slice(s)
        }), i.children.splice(r, 1, ...o), r + o.length;
    });
  });
  I(tf.plugin, {
    displayName: "Remark<remarkLineBreak>",
    group: "Remark"
  });
  I(tf.options, {
    displayName: "RemarkConfig<remarkLineBreak>",
    group: "Remark"
  });
  var nf = sn("remarkInlineLink", () => Ul);
  I(nf.plugin, {
    displayName: "Remark<remarkInlineLinkPlugin>",
    group: "Remark"
  });
  I(nf.options, {
    displayName: "RemarkConfig<remarkInlineLinkPlugin>",
    group: "Remark"
  });
  var xM = (t) => !!t.children, bM = (t) => t.type === "html";
  function wM(t, e) {
    return n(t, 0, null)[0];
    function n(r, i, o) {
      if (xM(r)) {
        let s = [];
        for (let l = 0, a = r.children.length; l < a; l++) {
          let u = r.children[l];
          if (u) {
            let c = n(u, l, r);
            if (c) for (let f = 0, h = c.length; f < h; f++) {
              let p = c[f];
              p && s.push(p);
            }
          }
        }
        r.children = s;
      }
      return e(r, i, o);
    }
  }
  var rf = sn("remarkHTMLTransformer", (t) => () => (e) => {
    let n = zy(t);
    wM(e, (r, i, o) => bM(r) ? (o && n.has(o.type) && (r.children = [WS(r)], delete r.value, r.type = "paragraph"), [r]) : [r]);
  });
  I(rf.plugin, {
    displayName: "Remark<remarkHtmlTransformer>",
    group: "Remark"
  });
  I(rf.options, {
    displayName: "RemarkConfig<remarkHtmlTransformer>",
    group: "Remark"
  });
  var of = sn("remarkMarker", () => () => (t, e) => {
    let n = (r) => e.value.charAt(r.position.start.offset);
    tt(t, (r) => ["strong", "emphasis"].includes(r.type), (r) => {
      r.marker = n(r);
    });
  });
  I(of.plugin, {
    displayName: "Remark<remarkMarker>",
    group: "Remark"
  });
  I(of.options, {
    displayName: "RemarkConfig<remarkMarker>",
    group: "Remark"
  });
  var qy = ke(() => {
    let t = !1, e = new ne("MILKDOWN_INLINE_NODES_CURSOR"), n = new te({
      key: e,
      state: {
        init() {
          return !1;
        },
        apply(r) {
          if (!r.selection.empty) return !1;
          let i = r.selection.$from, o = i.nodeBefore, s = i.nodeAfter;
          return !!(o && s && o.isInline && !o.isText && s.isInline && !s.isText);
        }
      },
      props: {
        handleDOMEvents: {
          compositionend: (r, i) => t ? (t = !1, requestAnimationFrame(() => {
            if (n.getState(r.state)) {
              let o = r.state.selection.from;
              i.preventDefault(), r.dispatch(r.state.tr.insertText(i.data || "", o));
            }
          }), !0) : !1,
          compositionstart: (r) => (n.getState(r.state) && (t = !0), !1),
          beforeinput: (r, i) => {
            if (n.getState(r.state) && i instanceof InputEvent && i.data && !t) {
              let o = r.state.selection.from;
              return i.preventDefault(), r.dispatch(r.state.tr.insertText(i.data || "", o)), !0;
            }
            return !1;
          }
        },
        decorations(r) {
          if (n.getState(r)) {
            let i = r.selection.$from.pos, o = document.createElement("span"), s = ye.widget(i, o, { side: -1 }), l = document.createElement("span"), a = ye.widget(i, l);
            return setTimeout(() => {
              o.contentEditable = "true", l.contentEditable = "true";
            }), ae.create(r.doc, [s, a]);
          }
          return ae.empty;
        }
      }
    });
    return n;
  });
  I(qy, {
    displayName: "Prose<inlineNodesCursorPlugin>",
    group: "Prose"
  });
  var Ky = ke((t) => new te({
    key: new ne("MILKDOWN_HARDBREAK_MARKS"),
    appendTransaction: (e, n, r) => {
      if (!e.length) return;
      let i = ys.type(t), o;
      return e.forEach((s, l) => {
        s.steps.forEach((a, u) => {
          if (!(a instanceof Gt)) return;
          let c = (p, d) => e.slice(l).reduce((m, y, g) => (g === 0 ? y.mapping.slice(u + 1) : y.mapping).map(m, d), p), f = c(a.from, -1), h = c(a.to, 1);
          r.doc.nodesBetween(f, h, (p, d) => {
            p.type !== i || p.attrs.isInline || p.marks.length && (o ?? (o = r.tr), o.setNodeMarkup(d, i, p.attrs, []));
          });
        });
      }), o;
    }
  }));
  I(Ky, {
    displayName: "Prose<hardbreakClearMarkPlugin>",
    group: "Prose"
  });
  var sf = Ge(["table", "code_block"], "hardbreakFilterNodes");
  I(sf, {
    displayName: "Ctx<hardbreakFilterNodes>",
    group: "Prose"
  });
  var Jy = ke((t) => {
    let e = t.get(sf.key);
    return new te({
      key: new ne("MILKDOWN_HARDBREAK_FILTER"),
      filterTransaction: (n, r) => {
        let i = n.getMeta("hardbreak"), [o] = n.steps;
        if (i && o instanceof Se) {
          let s = r.doc.resolve(o.from), l = s.depth, a = !0;
          for (; l > 0; )
            e.includes(s.node(l).type.name) && (a = !1), l--;
          return a;
        }
        return !0;
      }
    });
  });
  I(Jy, {
    displayName: "Prose<hardbreakFilterPlugin>",
    group: "Prose"
  });
  var Uy = ke((t) => {
    let e = new ne("MILKDOWN_HEADING_ID"), n = (r) => {
      if (r.composing) return;
      let i = t.get(Xl.key), o = r.state.tr.setMeta("addToHistory", !1), s = !1, l = {};
      r.state.doc.descendants((a, u) => {
        if (a.type === xr.type(t)) {
          if (a.textContent.trim().length === 0) return;
          let c = a.attrs, f = i(a);
          l[f] ? (l[f] += 1, f += `-#${l[f]}`) : l[f] = 1, c.id !== f && (s = !0, o.setMeta(e, !0).setNodeMarkup(u, void 0, {
            ...c,
            id: f
          }));
        }
      }), s && r.dispatch(o);
    };
    return new te({
      key: e,
      view: (r) => (n(r), { update: (i, o) => {
        i.state.doc.eq(o.doc) || n(i);
      } })
    });
  });
  I(Uy, {
    displayName: "Prose<syncHeadingIdPlugin>",
    group: "Prose"
  });
  var Gy = ke((t) => {
    let e = (n, r, i) => {
      if (!i.selection || n.some((f) => f.getMeta("addToHistory") === !1 || !f.isGeneric)) return null;
      let o = zi.type(t), s = Li.type(t), l = Pt.type(t), a = (f, h, p = 1) => {
        let d = !1, m = `${h + p}.`;
        return f.label !== m && (f.label = m, d = !0), d;
      }, u = i.tr, c = !1;
      return i.doc.descendants((f, h, p, d) => {
        if (f.type === s) {
          let m = f.maybeChild(0);
          m?.type === l && m.attrs.listType === "ordered" && (c = !0, u.setNodeMarkup(h, o, { spread: !0 }), f.descendants((y, g, M, w) => {
            if (y.type === l) {
              let T = { ...y.attrs };
              a(T, w) && (u = u.setNodeMarkup(g, void 0, T));
            }
            return !1;
          }));
        } else if (f.type === l && p?.type === o) {
          let m = { ...f.attrs }, y = !1;
          m.listType !== "ordered" && (m.listType = "ordered", y = !0), p?.maybeChild(0) && (y = a(m, d, p?.attrs.order ?? 1)), y && (u = u.setNodeMarkup(h, void 0, m), c = !0);
        }
      }), c ? u.setMeta("addToHistory", !1) : null;
    };
    return new te({
      key: new ne("MILKDOWN_KEEP_LIST_ORDER"),
      appendTransaction: e
    });
  });
  I(Gy, {
    displayName: "Prose<syncListOrderPlugin>",
    group: "Prose"
  });
  var CM = [
    Ky,
    sf,
    Jy,
    qy,
    Gl,
    ef,
    nf,
    tf,
    rf,
    of,
    Di,
    Uy,
    Gy
  ].flat(), Qy = [
    lM,
    aM,
    uM,
    yM,
    kM,
    CM
  ].flat();

  // node_modules/prosemirror-tables/dist/index.js
  var af, uf;
  if (typeof WeakMap < "u") {
    let t = /* @__PURE__ */ new WeakMap();
    af = (e) => t.get(e), uf = (e, n) => (t.set(e, n), n);
  } else {
    let t = [], n = 0;
    af = (r) => {
      for (let i = 0; i < t.length; i += 2) if (t[i] == r) return t[i + 1];
    }, uf = (r, i) => (n == 10 && (n = 0), t[n++] = r, t[n++] = i);
  }
  var re = class {
    constructor(t, e, n, r) {
      this.width = t, this.height = e, this.map = n, this.problems = r;
    }
    findCell(t) {
      for (let e = 0; e < this.map.length; e++) {
        let n = this.map[e];
        if (n != t) continue;
        let r = e % this.width, i = e / this.width | 0, o = r + 1, s = i + 1;
        for (let l = 1; o < this.width && this.map[e + l] == n; l++) o++;
        for (let l = 1; s < this.height && this.map[e + this.width * l] == n; l++) s++;
        return {
          left: r,
          top: i,
          right: o,
          bottom: s
        };
      }
      throw new RangeError(`No cell with offset ${t} found`);
    }
    colCount(t) {
      for (let e = 0; e < this.map.length; e++) if (this.map[e] == t) return e % this.width;
      throw new RangeError(`No cell with offset ${t} found`);
    }
    nextCell(t, e, n) {
      let { left: r, right: i, top: o, bottom: s } = this.findCell(t);
      return e == "horiz" ? (n < 0 ? r == 0 : i == this.width) ? null : this.map[o * this.width + (n < 0 ? r - 1 : i)] : (n < 0 ? o == 0 : s == this.height) ? null : this.map[r + this.width * (n < 0 ? o - 1 : s)];
    }
    rectBetween(t, e) {
      let { left: n, right: r, top: i, bottom: o } = this.findCell(t), { left: s, right: l, top: a, bottom: u } = this.findCell(e);
      return {
        left: Math.min(n, s),
        top: Math.min(i, a),
        right: Math.max(r, l),
        bottom: Math.max(o, u)
      };
    }
    cellsInRect(t) {
      let e = [], n = {};
      for (let r = t.top; r < t.bottom; r++) for (let i = t.left; i < t.right; i++) {
        let o = r * this.width + i, s = this.map[o];
        n[s] || (n[s] = !0, !(i == t.left && i && this.map[o - 1] == s || r == t.top && r && this.map[o - this.width] == s) && e.push(s));
      }
      return e;
    }
    positionAt(t, e, n) {
      for (let r = 0, i = 0; ; r++) {
        let o = i + n.child(r).nodeSize;
        if (r == t) {
          let s = e + t * this.width, l = (t + 1) * this.width;
          for (; s < l && this.map[s] < i; ) s++;
          return s == l ? o - 1 : this.map[s];
        }
        i = o;
      }
    }
    static get(t) {
      return af(t) || uf(t, SM(t));
    }
  };
  function SM(t) {
    if (t.type.spec.tableRole != "table") throw new RangeError("Not a table node: " + t.type.name);
    let e = MM(t), n = t.childCount, r = [], i = 0, o = null, s = [];
    for (let u = 0, c = e * n; u < c; u++) r[u] = 0;
    for (let u = 0, c = 0; u < n; u++) {
      let f = t.child(u);
      c++;
      for (let d = 0; ; d++) {
        for (; i < r.length && r[i] != 0; ) i++;
        if (d == f.childCount) break;
        let m = f.child(d), { colspan: y, rowspan: g, colwidth: M } = m.attrs;
        for (let w = 0; w < g; w++) {
          if (w + u >= n) {
            (o || (o = [])).push({
              type: "overlong_rowspan",
              pos: c,
              n: g - w
            });
            break;
          }
          let T = i + w * e;
          for (let R = 0; R < y; R++) {
            r[T + R] == 0 ? r[T + R] = c : (o || (o = [])).push({
              type: "collision",
              row: u,
              pos: c,
              n: y - R
            });
            let C = M && M[R];
            if (C) {
              let L = (T + R) % e * 2, P = s[L];
              P == null || P != C && s[L + 1] == 1 ? (s[L] = C, s[L + 1] = 1) : P == C && s[L + 1]++;
            }
          }
        }
        i += y, c += m.nodeSize;
      }
      let h = (u + 1) * e, p = 0;
      for (; i < h; ) r[i++] == 0 && p++;
      p && (o || (o = [])).push({
        type: "missing",
        row: u,
        n: p
      }), c++;
    }
    (e === 0 || n === 0) && (o || (o = [])).push({ type: "zero_sized" });
    let l = new re(e, n, r, o), a = !1;
    for (let u = 0; !a && u < s.length; u += 2) s[u] != null && s[u + 1] < n && (a = !0);
    return a && NM(l, s, t), l;
  }
  function MM(t) {
    let e = -1, n = !1;
    for (let r = 0; r < t.childCount; r++) {
      let i = t.child(r), o = 0;
      if (n) for (let s = 0; s < r; s++) {
        let l = t.child(s);
        for (let a = 0; a < l.childCount; a++) {
          let u = l.child(a);
          s + u.attrs.rowspan > r && (o += u.attrs.colspan);
        }
      }
      for (let s = 0; s < i.childCount; s++) {
        let l = i.child(s);
        o += l.attrs.colspan, l.attrs.rowspan > 1 && (n = !0);
      }
      e == -1 ? e = o : e != o && (e = Math.max(e, o));
    }
    return e;
  }
  function NM(t, e, n) {
    t.problems || (t.problems = []);
    let r = {};
    for (let i = 0; i < t.map.length; i++) {
      let o = t.map[i];
      if (r[o]) continue;
      r[o] = !0;
      let s = n.nodeAt(o);
      if (!s) throw new RangeError(`No cell with offset ${o} found`);
      let l = null, a = s.attrs;
      for (let u = 0; u < a.colspan; u++) {
        let c = e[(i + u) % t.width * 2];
        c != null && (!a.colwidth || a.colwidth[u] != c) && ((l || (l = IM(a)))[u] = c);
      }
      l && t.problems.unshift({
        type: "colwidth mismatch",
        pos: o,
        colwidth: l
      });
    }
  }
  function IM(t) {
    if (t.colwidth) return t.colwidth.slice();
    let e = [];
    for (let n = 0; n < t.colspan; n++) e.push(0);
    return e;
  }
  function Yy(t, e) {
    if (typeof t == "string") return {};
    let n = t.getAttribute("data-colwidth"), r = n && /^\d+(,\d+)*$/.test(n) ? n.split(",").map((s) => Number(s)) : null, i = Number(t.getAttribute("colspan") || 1), o = {
      colspan: i,
      rowspan: Number(t.getAttribute("rowspan") || 1),
      colwidth: r && r.length == i ? r : null
    };
    for (let s in e) {
      let l = e[s].getFromDOM, a = l && l(t);
      a != null && (o[s] = a);
    }
    return o;
  }
  function Xy(t, e) {
    let n = {};
    t.attrs.colspan != 1 && (n.colspan = t.attrs.colspan), t.attrs.rowspan != 1 && (n.rowspan = t.attrs.rowspan), t.attrs.colwidth && (n["data-colwidth"] = t.attrs.colwidth.join(","));
    for (let r in e) {
      let i = e[r].setDOMAttr;
      i && i(t.attrs[r], n);
    }
    return n;
  }
  function TM(t) {
    if (t !== null) {
      if (!Array.isArray(t)) throw new TypeError("colwidth must be null or an array");
      for (let e of t) if (typeof e != "number") throw new TypeError("colwidth must be null or an array of numbers");
    }
  }
  function ck(t) {
    let e = t.cellAttributes || {}, n = {
      colspan: {
        default: 1,
        validate: "number"
      },
      rowspan: {
        default: 1,
        validate: "number"
      },
      colwidth: {
        default: null,
        validate: TM
      }
    };
    for (let r in e) n[r] = {
      default: e[r].default,
      validate: e[r].validate
    };
    return {
      table: {
        content: "table_row+",
        tableRole: "table",
        isolating: !0,
        group: t.tableGroup,
        parseDOM: [{ tag: "table" }],
        toDOM() {
          return ["table", ["tbody", 0]];
        }
      },
      table_row: {
        content: "(table_cell | table_header)*",
        tableRole: "row",
        parseDOM: [{ tag: "tr" }],
        toDOM() {
          return ["tr", 0];
        }
      },
      table_cell: {
        content: t.cellContent,
        attrs: n,
        tableRole: "cell",
        isolating: !0,
        parseDOM: [{
          tag: "td",
          getAttrs: (r) => Yy(r, e)
        }],
        toDOM(r) {
          return [
            "td",
            Xy(r, e),
            0
          ];
        }
      },
      table_header: {
        content: t.cellContent,
        attrs: n,
        tableRole: "header_cell",
        isolating: !0,
        parseDOM: [{
          tag: "th",
          getAttrs: (r) => Yy(r, e)
        }],
        toDOM(r) {
          return [
            "th",
            Xy(r, e),
            0
          ];
        }
      }
    };
  }
  function dt(t) {
    let e = t.cached.tableNodeTypes;
    if (!e) {
      e = t.cached.tableNodeTypes = {};
      for (let n in t.nodes) {
        let r = t.nodes[n], i = r.spec.tableRole;
        i && (e[i] = r);
      }
    }
    return e;
  }
  var zn = new ne("selectingCells");
  function _i(t) {
    for (let e = t.depth - 1; e > 0; e--) if (t.node(e).type.spec.tableRole == "row") return t.node(0).resolve(t.before(e + 1));
    return null;
  }
  function st(t) {
    let e = t.selection.$head;
    for (let n = e.depth; n > 0; n--) if (e.node(n).type.spec.tableRole == "row") return !0;
    return !1;
  }
  function sa(t) {
    let e = t.selection;
    if ("$anchorCell" in e && e.$anchorCell) return e.$anchorCell.pos > e.$headCell.pos ? e.$anchorCell : e.$headCell;
    if ("node" in e && e.node && e.node.type.spec.tableRole == "cell") return e.$anchor;
    let n = _i(e.$head) || AM(e.$head);
    if (n) return n;
    throw new RangeError(`No cell found around position ${e.head}`);
  }
  function AM(t) {
    for (let e = t.nodeAfter, n = t.pos; e; e = e.firstChild, n++) {
      let r = e.type.spec.tableRole;
      if (r == "cell" || r == "header_cell") return t.doc.resolve(n);
    }
    for (let e = t.nodeBefore, n = t.pos; e; e = e.lastChild, n--) {
      let r = e.type.spec.tableRole;
      if (r == "cell" || r == "header_cell") return t.doc.resolve(n - e.nodeSize);
    }
  }
  function cf(t) {
    return t.parent.type.spec.tableRole == "row" && !!t.nodeAfter;
  }
  function vM(t) {
    return t.node(0).resolve(t.pos + t.nodeAfter.nodeSize);
  }
  function pf(t, e) {
    return t.depth == e.depth && t.pos >= e.start(-1) && t.pos <= e.end(-1);
  }
  function fk(t, e, n) {
    let r = t.node(-1), i = re.get(r), o = t.start(-1), s = i.nextCell(t.pos - o, e, n);
    return s == null ? null : t.node(0).resolve(o + s);
  }
  function br(t, e, n = 1) {
    let r = {
      ...t,
      colspan: t.colspan - n
    };
    return r.colwidth && (r.colwidth = r.colwidth.slice(), r.colwidth.splice(e, n), r.colwidth.some((i) => i > 0) || (r.colwidth = null)), r;
  }
  function EM(t, e, n = 1) {
    let r = {
      ...t,
      colspan: t.colspan + n
    };
    if (r.colwidth) {
      r.colwidth = r.colwidth.slice();
      for (let i = 0; i < n; i++) r.colwidth.splice(e, 0, 0);
    }
    return r;
  }
  function OM(t, e, n) {
    let r = dt(e.type.schema).header_cell;
    for (let i = 0; i < t.height; i++) if (e.nodeAt(t.map[n + i * t.width]).type != r) return !1;
    return !0;
  }
  var se = class ln extends _ {
    constructor(e, n = e) {
      let r = e.node(-1), i = re.get(r), o = e.start(-1), s = i.rectBetween(e.pos - o, n.pos - o), l = e.node(0), a = i.cellsInRect(s).filter((c) => c != n.pos - o);
      a.unshift(n.pos - o);
      let u = a.map((c) => {
        let f = r.nodeAt(c);
        if (!f) throw new RangeError(`No cell with offset ${c} found`);
        let h = o + c + 1;
        return new Sn(l.resolve(h), l.resolve(h + f.content.size));
      });
      super(u[0].$from, u[0].$to, u), this.$anchorCell = e, this.$headCell = n;
    }
    map(e, n) {
      let r = e.resolve(n.map(this.$anchorCell.pos)), i = e.resolve(n.map(this.$headCell.pos));
      if (cf(r) && cf(i) && pf(r, i)) {
        let o = this.$anchorCell.node(-1) != r.node(-1);
        return o && this.isRowSelection() ? ln.rowSelection(r, i) : o && this.isColSelection() ? ln.colSelection(r, i) : new ln(r, i);
      }
      return j.between(r, i);
    }
    content() {
      let e = this.$anchorCell.node(-1), n = re.get(e), r = this.$anchorCell.start(-1), i = n.rectBetween(this.$anchorCell.pos - r, this.$headCell.pos - r), o = {}, s = [];
      for (let a = i.top; a < i.bottom; a++) {
        let u = [];
        for (let c = a * n.width + i.left, f = i.left; f < i.right; f++, c++) {
          let h = n.map[c];
          if (o[h]) continue;
          o[h] = !0;
          let p = n.findCell(h), d = e.nodeAt(h);
          if (!d) throw new RangeError(`No cell with offset ${h} found`);
          let m = i.left - p.left, y = p.right - i.right;
          if (m > 0 || y > 0) {
            let g = d.attrs;
            if (m > 0 && (g = br(g, 0, m)), y > 0 && (g = br(g, g.colspan - y, y)), p.left < i.left) {
              if (d = d.type.createAndFill(g), !d) throw new RangeError(`Could not create cell with attrs ${JSON.stringify(g)}`);
            } else d = d.type.create(g, d.content);
          }
          if (p.top < i.top || p.bottom > i.bottom) {
            let g = {
              ...d.attrs,
              rowspan: Math.min(p.bottom, i.bottom) - Math.max(p.top, i.top)
            };
            p.top < i.top ? d = d.type.createAndFill(g) : d = d.type.create(g, d.content);
          }
          u.push(d);
        }
        s.push(e.child(a).copy(A.from(u)));
      }
      let l = this.isColSelection() && this.isRowSelection() ? e : s;
      return new E(A.from(l), 1, 1);
    }
    replace(e, n = E.empty) {
      let r = e.steps.length, i = this.ranges;
      for (let s = 0; s < i.length; s++) {
        let { $from: l, $to: a } = i[s], u = e.mapping.slice(r);
        e.replace(u.map(l.pos), u.map(a.pos), s ? E.empty : n);
      }
      let o = _.findFrom(e.doc.resolve(e.mapping.slice(r).map(this.to)), -1);
      o && e.setSelection(o);
    }
    replaceWith(e, n) {
      this.replace(e, new E(A.from(n), 0, 0));
    }
    forEachCell(e) {
      let n = this.$anchorCell.node(-1), r = re.get(n), i = this.$anchorCell.start(-1), o = r.cellsInRect(r.rectBetween(this.$anchorCell.pos - i, this.$headCell.pos - i));
      for (let s = 0; s < o.length; s++) e(n.nodeAt(o[s]), i + o[s]);
    }
    isColSelection() {
      let e = this.$anchorCell.index(-1), n = this.$headCell.index(-1);
      if (Math.min(e, n) > 0) return !1;
      let r = e + this.$anchorCell.nodeAfter.attrs.rowspan, i = n + this.$headCell.nodeAfter.attrs.rowspan;
      return Math.max(r, i) == this.$headCell.node(-1).childCount;
    }
    static colSelection(e, n = e) {
      let r = e.node(-1), i = re.get(r), o = e.start(-1), s = i.findCell(e.pos - o), l = i.findCell(n.pos - o), a = e.node(0);
      return s.top <= l.top ? (s.top > 0 && (e = a.resolve(o + i.map[s.left])), l.bottom < i.height && (n = a.resolve(o + i.map[i.width * (i.height - 1) + l.right - 1]))) : (l.top > 0 && (n = a.resolve(o + i.map[l.left])), s.bottom < i.height && (e = a.resolve(o + i.map[i.width * (i.height - 1) + s.right - 1]))), new ln(e, n);
    }
    isRowSelection() {
      let e = this.$anchorCell.node(-1), n = re.get(e), r = this.$anchorCell.start(-1), i = n.colCount(this.$anchorCell.pos - r), o = n.colCount(this.$headCell.pos - r);
      if (Math.min(i, o) > 0) return !1;
      let s = i + this.$anchorCell.nodeAfter.attrs.colspan, l = o + this.$headCell.nodeAfter.attrs.colspan;
      return Math.max(s, l) == n.width;
    }
    eq(e) {
      return e instanceof ln && e.$anchorCell.pos == this.$anchorCell.pos && e.$headCell.pos == this.$headCell.pos;
    }
    static rowSelection(e, n = e) {
      let r = e.node(-1), i = re.get(r), o = e.start(-1), s = i.findCell(e.pos - o), l = i.findCell(n.pos - o), a = e.node(0);
      return s.left <= l.left ? (s.left > 0 && (e = a.resolve(o + i.map[s.top * i.width])), l.right < i.width && (n = a.resolve(o + i.map[i.width * (l.top + 1) - 1]))) : (l.left > 0 && (n = a.resolve(o + i.map[l.top * i.width])), s.right < i.width && (e = a.resolve(o + i.map[i.width * (s.top + 1) - 1]))), new ln(e, n);
    }
    toJSON() {
      return {
        type: "cell",
        anchor: this.$anchorCell.pos,
        head: this.$headCell.pos
      };
    }
    static fromJSON(e, n) {
      return new ln(e.resolve(n.anchor), e.resolve(n.head));
    }
    static create(e, n, r = n) {
      return new ln(e.resolve(n), e.resolve(r));
    }
    getBookmark() {
      return new RM(this.$anchorCell.pos, this.$headCell.pos);
    }
  };
  se.prototype.visible = !1;
  _.jsonID("cell", se);
  var RM = class hk {
    constructor(e, n) {
      this.anchor = e, this.head = n;
    }
    map(e) {
      return new hk(e.map(this.anchor), e.map(this.head));
    }
    resolve(e) {
      let n = e.resolve(this.anchor), r = e.resolve(this.head);
      return n.parent.type.spec.tableRole == "row" && r.parent.type.spec.tableRole == "row" && n.index() < n.parent.childCount && r.index() < r.parent.childCount && pf(n, r) ? new se(n, r) : _.near(r, 1);
    }
  };
  function DM(t) {
    if (!(t.selection instanceof se)) return null;
    let e = [];
    return t.selection.forEachCell((n, r) => {
      e.push(ye.node(r, r + n.nodeSize, { class: "selectedCell" }));
    }), ae.create(t.doc, e);
  }
  function PM({ $from: t, $to: e }) {
    if (t.pos == e.pos || t.pos < e.pos - 6) return !1;
    let n = t.pos, r = e.pos, i = t.depth;
    for (; i >= 0 && !(t.after(i + 1) < t.end(i)); i--, n++) ;
    for (let o = e.depth; o >= 0 && !(e.before(o + 1) > e.start(o)); o--, r--) ;
    return n == r && /row|table/.test(t.node(i).type.spec.tableRole);
  }
  function LM({ $from: t, $to: e }) {
    let n, r;
    for (let i = t.depth; i > 0; i--) {
      let o = t.node(i);
      if (o.type.spec.tableRole === "cell" || o.type.spec.tableRole === "header_cell") {
        n = o;
        break;
      }
    }
    for (let i = e.depth; i > 0; i--) {
      let o = e.node(i);
      if (o.type.spec.tableRole === "cell" || o.type.spec.tableRole === "header_cell") {
        r = o;
        break;
      }
    }
    return n !== r && e.parentOffset === 0;
  }
  function zM(t, e, n) {
    let r = (e || t).selection, i = (e || t).doc, o, s;
    if (r instanceof H && (s = r.node.type.spec.tableRole)) {
      if (s == "cell" || s == "header_cell") o = se.create(i, r.from);
      else if (s == "row") {
        let l = i.resolve(r.from + 1);
        o = se.rowSelection(l, l);
      } else if (!n) {
        let l = re.get(r.node), a = r.from + 1, u = a + l.map[l.width * l.height - 1];
        o = se.create(i, a + 1, u);
      }
    } else r instanceof j && PM(r) ? o = j.create(i, r.from) : r instanceof j && LM(r) && (o = j.create(i, r.$from.start(), r.$from.end()));
    return o && (e || (e = t.tr)).setSelection(o), e;
  }
  var BM = new ne("fix-tables");
  function pk(t, e, n, r) {
    let i = t.childCount, o = e.childCount;
    e: for (let s = 0, l = 0; s < o; s++) {
      let a = e.child(s);
      for (let u = l, c = Math.min(i, s + 3); u < c; u++) if (t.child(u) == a) {
        l = u + 1, n += a.nodeSize;
        continue e;
      }
      r(a, n), l < i && t.child(l).sameMarkup(a) ? pk(t.child(l), a, n + 1, r) : a.nodesBetween(0, a.content.size, r, n + 1), n += a.nodeSize;
    }
  }
  function FM(t, e) {
    let n, r = (i, o) => {
      i.type.spec.tableRole == "table" && (n = _M(t, i, o, n));
    };
    return e ? e.doc != t.doc && pk(e.doc, t.doc, 0, r) : t.doc.descendants(r), n;
  }
  function _M(t, e, n, r) {
    let i = re.get(e);
    if (!i.problems) return r;
    r || (r = t.tr);
    let o = [];
    for (let a = 0; a < i.height; a++) o.push(0);
    for (let a = 0; a < i.problems.length; a++) {
      let u = i.problems[a];
      if (u.type == "collision") {
        let c = e.nodeAt(u.pos);
        if (!c) continue;
        let f = c.attrs;
        for (let h = 0; h < f.rowspan; h++) o[u.row + h] += u.n;
        r.setNodeMarkup(r.mapping.map(n + 1 + u.pos), null, br(f, f.colspan - u.n, u.n));
      } else if (u.type == "missing") o[u.row] += u.n;
      else if (u.type == "overlong_rowspan") {
        let c = e.nodeAt(u.pos);
        if (!c) continue;
        r.setNodeMarkup(r.mapping.map(n + 1 + u.pos), null, {
          ...c.attrs,
          rowspan: c.attrs.rowspan - u.n
        });
      } else if (u.type == "colwidth mismatch") {
        let c = e.nodeAt(u.pos);
        if (!c) continue;
        r.setNodeMarkup(r.mapping.map(n + 1 + u.pos), null, {
          ...c.attrs,
          colwidth: u.colwidth
        });
      } else if (u.type == "zero_sized") {
        let c = r.mapping.map(n);
        r.delete(c, c + e.nodeSize);
      }
    }
    let s, l;
    for (let a = 0; a < o.length; a++) o[a] && (s == null && (s = a), l = a);
    for (let a = 0, u = n + 1; a < i.height; a++) {
      let c = e.child(a), f = u + c.nodeSize, h = o[a];
      if (h > 0) {
        let p = "cell";
        c.firstChild && (p = c.firstChild.type.spec.tableRole);
        let d = [];
        for (let y = 0; y < h; y++) {
          let g = dt(t.schema)[p].createAndFill();
          g && d.push(g);
        }
        let m = (a == 0 || s == a - 1) && l == a ? u + 1 : f - 1;
        r.insert(r.mapping.map(m), d);
      }
      u = f;
    }
    return r.setMeta(BM, { fixTables: !0 });
  }
  function dk(t) {
    let e = re.get(t), n = [], r = e.height, i = e.width;
    for (let o = 0; o < r; o++) {
      let s = [];
      for (let l = 0; l < i; l++) {
        let a = o * i + l, u = e.map[a];
        if (o > 0) {
          let c = a - i;
          if (u === e.map[c]) {
            s.push(null);
            continue;
          }
        }
        if (l > 0) {
          let c = a - 1;
          if (u === e.map[c]) {
            s.push(null);
            continue;
          }
        }
        s.push(t.nodeAt(u));
      }
      n.push(s);
    }
    return n;
  }
  function mk(t, e) {
    let n = [], r = re.get(t), i = r.height, o = r.width;
    for (let s = 0; s < i; s++) {
      let l = t.child(s), a = [];
      for (let c = 0; c < o; c++) {
        let f = e[s][c];
        if (!f) continue;
        let h = r.map[s * r.width + c], p = t.nodeAt(h);
        if (!p) continue;
        let d = p.type.createChecked(f.attrs, f.content, f.marks);
        a.push(d);
      }
      let u = l.type.createChecked(l.attrs, a, l.marks);
      n.push(u);
    }
    return t.type.createChecked(t.attrs, n, t.marks);
  }
  function gk(t, e, n, r) {
    let i = e[0] > n[0] ? -1 : 1, o = t.splice(e[0], e.length), s = o.length % 2 === 0 ? 1 : 0, l;
    return r === -1 && i === 1 ? l = n[0] - 1 : r === 1 && i === -1 ? l = n[n.length - 1] - s + 1 : l = i === -1 ? n[0] : n[n.length - 1] - s, t.splice(l, 0, ...o), t;
  }
  function $i(t) {
    return $M((e) => e.type.spec.tableRole === "table", t);
  }
  function $M(t, e) {
    for (let n = e.depth; n >= 0; n -= 1) {
      let r = e.node(n);
      if (t(r)) return {
        node: r,
        pos: n === 0 ? 0 : e.before(n),
        start: e.start(n),
        depth: n
      };
    }
    return null;
  }
  function Bi(t, e) {
    let n = $i(e.$from);
    if (!n) return;
    let r = re.get(n.node);
    if (!(t < 0 || t > r.width - 1))
      return r.cellsInRect({
        left: t,
        right: t + 1,
        top: 0,
        bottom: r.height
      }).map((i) => {
        let o = n.node.nodeAt(i), s = i + n.start;
        return {
          pos: s,
          start: s + 1,
          node: o,
          depth: n.depth + 2
        };
      });
  }
  function Fi(t, e) {
    let n = $i(e.$from);
    if (!n) return;
    let r = re.get(n.node);
    if (!(t < 0 || t > r.height - 1))
      return r.cellsInRect({
        left: 0,
        right: r.width,
        top: t,
        bottom: t + 1
      }).map((i) => {
        let o = n.node.nodeAt(i), s = i + n.start;
        return {
          pos: s,
          start: s + 1,
          node: o,
          depth: n.depth + 2
        };
      });
  }
  function Zy(t, e, n = e) {
    let r = e, i = n;
    for (let c = e; c >= 0; c--) {
      let f = Bi(c, t.selection);
      f && f.forEach((h) => {
        let p = h.node.attrs.colspan + c - 1;
        p >= r && (r = c), p > i && (i = p);
      });
    }
    for (let c = e; c <= i; c++) {
      let f = Bi(c, t.selection);
      f && f.forEach((h) => {
        let p = h.node.attrs.colspan + c - 1;
        h.node.attrs.colspan > 1 && p > i && (i = p);
      });
    }
    let o = [];
    for (let c = r; c <= i; c++) {
      let f = Bi(c, t.selection);
      f && f.length > 0 && o.push(c);
    }
    r = o[0], i = o[o.length - 1];
    let s = Bi(r, t.selection), l = Fi(0, t.selection);
    if (!s || !l) return;
    let a = t.doc.resolve(s[s.length - 1].pos), u;
    for (let c = i; c >= r; c--) {
      let f = Bi(c, t.selection);
      if (f && f.length > 0) {
        for (let h = l.length - 1; h >= 0; h--) if (l[h].pos === f[0].pos) {
          u = f[0];
          break;
        }
        if (u) break;
      }
    }
    if (u)
      return {
        $anchor: a,
        $head: t.doc.resolve(u.pos),
        indexes: o
      };
  }
  function ek(t, e, n = e) {
    let r = e, i = n;
    for (let c = e; c >= 0; c--) {
      let f = Fi(c, t.selection);
      f && f.forEach((h) => {
        let p = h.node.attrs.rowspan + c - 1;
        p >= r && (r = c), p > i && (i = p);
      });
    }
    for (let c = e; c <= i; c++) {
      let f = Fi(c, t.selection);
      f && f.forEach((h) => {
        let p = h.node.attrs.rowspan + c - 1;
        h.node.attrs.rowspan > 1 && p > i && (i = p);
      });
    }
    let o = [];
    for (let c = r; c <= i; c++) {
      let f = Fi(c, t.selection);
      f && f.length > 0 && o.push(c);
    }
    r = o[0], i = o[o.length - 1];
    let s = Fi(r, t.selection), l = Bi(0, t.selection);
    if (!s || !l) return;
    let a = t.doc.resolve(s[s.length - 1].pos), u;
    for (let c = i; c >= r; c--) {
      let f = Fi(c, t.selection);
      if (f && f.length > 0) {
        for (let h = l.length - 1; h >= 0; h--) if (l[h].pos === f[0].pos) {
          u = f[0];
          break;
        }
        if (u) break;
      }
    }
    if (u)
      return {
        $anchor: a,
        $head: t.doc.resolve(u.pos),
        indexes: o
      };
  }
  function tk(t) {
    return t[0].map((e, n) => t.map((r) => r[n]));
  }
  function VM(t) {
    var e, n;
    let { tr: r, originIndex: i, targetIndex: o, select: s, pos: l } = t, a = $i(r.doc.resolve(l));
    if (!a) return !1;
    let u = (e = Zy(r, i)) === null || e === void 0 ? void 0 : e.indexes, c = (n = Zy(r, o)) === null || n === void 0 ? void 0 : n.indexes;
    if (!u || !c || u.includes(o)) return !1;
    let f = jM(a.node, u, c, 0);
    if (r.replaceWith(a.pos, a.pos + a.node.nodeSize, f), !s) return !0;
    let h = re.get(f), p = a.start, d = o, m = h.positionAt(h.height - 1, d, f), y = r.doc.resolve(p + m), g = h.positionAt(0, d, f), M = r.doc.resolve(p + g);
    return r.setSelection(se.colSelection(y, M)), !0;
  }
  function jM(t, e, n, r) {
    let i = tk(dk(t));
    return i = gk(i, e, n, r), i = tk(i), mk(t, i);
  }
  function HM(t) {
    var e, n;
    let { tr: r, originIndex: i, targetIndex: o, select: s, pos: l } = t, a = $i(r.doc.resolve(l));
    if (!a) return !1;
    let u = (e = ek(r, i)) === null || e === void 0 ? void 0 : e.indexes, c = (n = ek(r, o)) === null || n === void 0 ? void 0 : n.indexes;
    if (!u || !c || u.includes(o)) return !1;
    let f = WM(a.node, u, c, 0);
    if (r.replaceWith(a.pos, a.pos + a.node.nodeSize, f), !s) return !0;
    let h = re.get(f), p = a.start, d = o, m = h.positionAt(d, h.width - 1, f), y = r.doc.resolve(p + m), g = h.positionAt(d, 0, f), M = r.doc.resolve(p + g);
    return r.setSelection(se.rowSelection(y, M)), !0;
  }
  function WM(t, e, n, r) {
    let i = dk(t);
    return i = gk(i, e, n, r), mk(t, i);
  }
  function an(t) {
    let e = t.selection, n = sa(t), r = n.node(-1), i = n.start(-1), o = re.get(r);
    return {
      ...e instanceof se ? o.rectBetween(e.$anchorCell.pos - i, e.$headCell.pos - i) : o.findCell(n.pos - i),
      tableStart: i,
      map: o,
      table: r
    };
  }
  function yk(t, { map: e, tableStart: n, table: r }, i) {
    let o = i > 0 ? -1 : 0;
    OM(e, r, i + o) && (o = i == 0 || i == e.width ? null : 0);
    for (let s = 0; s < e.height; s++) {
      let l = s * e.width + i;
      if (i > 0 && i < e.width && e.map[l - 1] == e.map[l]) {
        let a = e.map[l], u = r.nodeAt(a);
        t.setNodeMarkup(t.mapping.map(n + a), null, EM(u.attrs, i - e.colCount(a))), s += u.attrs.rowspan - 1;
      } else {
        let a = o == null ? dt(r.type.schema).cell : r.nodeAt(e.map[l + o]).type, u = e.positionAt(s, i, r);
        t.insert(t.mapping.map(n + u), a.createAndFill());
      }
    }
    return t;
  }
  function kk(t, e) {
    if (!st(t)) return !1;
    if (e) {
      let n = an(t);
      e(yk(t.tr, n, n.left));
    }
    return !0;
  }
  function xk(t, e) {
    if (!st(t)) return !1;
    if (e) {
      let n = an(t);
      e(yk(t.tr, n, n.right));
    }
    return !0;
  }
  function qM(t, { map: e, table: n, tableStart: r }, i) {
    let o = t.mapping.maps.length;
    for (let s = 0; s < e.height; ) {
      let l = s * e.width + i, a = e.map[l], u = n.nodeAt(a), c = u.attrs;
      if (i > 0 && e.map[l - 1] == a || i < e.width - 1 && e.map[l + 1] == a) t.setNodeMarkup(t.mapping.slice(o).map(r + a), null, br(c, i - e.colCount(a)));
      else {
        let f = t.mapping.slice(o).map(r + a);
        t.delete(f, f + u.nodeSize);
      }
      s += c.rowspan;
    }
  }
  function bk(t, e) {
    if (!st(t)) return !1;
    if (e) {
      let n = an(t), r = t.tr;
      if (n.left == 0 && n.right == n.map.width) return !1;
      for (let i = n.right - 1; qM(r, n, i), i != n.left; i--) {
        let o = n.tableStart ? r.doc.nodeAt(n.tableStart - 1) : r.doc;
        if (!o) throw new RangeError("No table found");
        n.table = o, n.map = re.get(o);
      }
      e(r);
    }
    return !0;
  }
  function KM(t, { map: e, table: n, tableStart: r }, i) {
    let o = 0;
    for (let u = 0; u < i; u++) o += n.child(u).nodeSize;
    let s = o + n.child(i).nodeSize, l = t.mapping.maps.length;
    t.delete(o + r, s + r);
    let a = /* @__PURE__ */ new Set();
    for (let u = 0, c = i * e.width; u < e.width; u++, c++) {
      let f = e.map[c];
      if (!a.has(f)) {
        if (a.add(f), i > 0 && f == e.map[c - e.width]) {
          let h = n.nodeAt(f).attrs;
          t.setNodeMarkup(t.mapping.slice(l).map(f + r), null, {
            ...h,
            rowspan: h.rowspan - 1
          }), u += h.colspan - 1;
        } else if (i < e.height && f == e.map[c + e.width]) {
          let h = n.nodeAt(f), p = h.attrs, d = h.type.create({
            ...p,
            rowspan: h.attrs.rowspan - 1
          }, h.content), m = e.positionAt(i + 1, u, n);
          t.insert(t.mapping.slice(l).map(r + m), d), u += p.colspan - 1;
        }
      }
    }
  }
  function wk(t, e) {
    if (!st(t)) return !1;
    if (e) {
      let n = an(t), r = t.tr;
      if (n.top == 0 && n.bottom == n.map.height) return !1;
      for (let i = n.bottom - 1; KM(r, n, i), i != n.top; i--) {
        let o = n.tableStart ? r.doc.nodeAt(n.tableStart - 1) : r.doc;
        if (!o) throw new RangeError("No table found");
        n.table = o, n.map = re.get(n.table);
      }
      e(r);
    }
    return !0;
  }
  function Ck(t, e) {
    return function(n, r) {
      if (!st(n)) return !1;
      let i = sa(n);
      if (i.nodeAfter.attrs[t] === e) return !1;
      if (r) {
        let o = n.tr;
        n.selection instanceof se ? n.selection.forEachCell((s, l) => {
          s.attrs[t] !== e && o.setNodeMarkup(l, null, {
            ...s.attrs,
            [t]: e
          });
        }) : o.setNodeMarkup(i.pos, null, {
          ...i.nodeAfter.attrs,
          [t]: e
        }), r(o);
      }
      return !0;
    };
  }
  function JM(t) {
    return function(e, n) {
      if (!st(e)) return !1;
      if (n) {
        let r = dt(e.schema), i = an(e), o = e.tr, s = i.map.cellsInRect(t == "column" ? {
          left: i.left,
          top: 0,
          right: i.right,
          bottom: i.map.height
        } : t == "row" ? {
          left: 0,
          top: i.top,
          right: i.map.width,
          bottom: i.bottom
        } : i), l = s.map((a) => i.table.nodeAt(a));
        for (let a = 0; a < s.length; a++) l[a].type == r.header_cell && o.setNodeMarkup(i.tableStart + s[a], r.cell, l[a].attrs);
        if (o.steps.length === 0) for (let a = 0; a < s.length; a++) o.setNodeMarkup(i.tableStart + s[a], r.header_cell, l[a].attrs);
        n(o);
      }
      return !0;
    };
  }
  function nk(t, e, n) {
    let r = e.map.cellsInRect({
      left: 0,
      top: 0,
      right: t == "row" ? e.map.width : 1,
      bottom: t == "column" ? e.map.height : 1
    });
    for (let i = 0; i < r.length; i++) {
      let o = e.table.nodeAt(r[i]);
      if (o && o.type !== n.header_cell) return !1;
    }
    return !0;
  }
  function df(t, e) {
    return e = e || { useDeprecatedLogic: !1 }, e.useDeprecatedLogic ? JM(t) : function(n, r) {
      if (!st(n)) return !1;
      if (r) {
        let i = dt(n.schema), o = an(n), s = n.tr, l = nk("row", o, i), a = nk("column", o, i), u = (t === "column" ? l : t === "row" && a) ? 1 : 0, c = t == "column" ? {
          left: 0,
          top: u,
          right: 1,
          bottom: o.map.height
        } : t == "row" ? {
          left: u,
          top: 0,
          right: o.map.width,
          bottom: 1
        } : o, f = t == "column" ? a ? i.cell : i.header_cell : t == "row" ? l ? i.cell : i.header_cell : i.cell;
        o.map.cellsInRect(c).forEach((h) => {
          let p = h + o.tableStart, d = s.doc.nodeAt(p);
          d && s.setNodeMarkup(p, f, d.attrs);
        }), r(s);
      }
      return !0;
    };
  }
  var Hz = df("row", { useDeprecatedLogic: !0 }), Wz = df("column", { useDeprecatedLogic: !0 }), qz = df("cell", { useDeprecatedLogic: !0 });
  function UM(t, e) {
    if (e < 0) {
      let n = t.nodeBefore;
      if (n) return t.pos - n.nodeSize;
      for (let r = t.index(-1) - 1, i = t.before(); r >= 0; r--) {
        let o = t.node(-1).child(r), s = o.lastChild;
        if (s) return i - 1 - s.nodeSize;
        i -= o.nodeSize;
      }
    } else {
      if (t.index() < t.parent.childCount - 1) return t.pos + t.nodeAfter.nodeSize;
      let n = t.node(-1);
      for (let r = t.indexAfter(-1), i = t.after(); r < n.childCount; r++) {
        let o = n.child(r);
        if (o.childCount) return i + 1;
        i += o.nodeSize;
      }
    }
    return null;
  }
  function mf(t) {
    return function(e, n) {
      if (!st(e)) return !1;
      let r = UM(sa(e), t);
      if (r == null) return !1;
      if (n) {
        let i = e.doc.resolve(r);
        n(e.tr.setSelection(j.between(i, vM(i))).scrollIntoView());
      }
      return !0;
    };
  }
  function Sk(t, e) {
    let n = t.selection.$anchor;
    for (let r = n.depth; r > 0; r--) if (n.node(r).type.spec.tableRole == "table")
      return e && e(t.tr.delete(n.before(r), n.after(r)).scrollIntoView()), !0;
    return !1;
  }
  function ta(t, e) {
    let n = t.selection;
    if (!(n instanceof se)) return !1;
    if (e) {
      let r = t.tr, i = dt(t.schema).cell.createAndFill().content;
      n.forEachCell((o, s) => {
        o.content.eq(i) || r.replace(r.mapping.map(s + 1), r.mapping.map(s + o.nodeSize - 1), new E(i, 0, 0));
      }), r.docChanged && e(r);
    }
    return !0;
  }
  function Mk(t) {
    return (e, n) => {
      let { from: r, to: i, select: o = !0, pos: s = e.selection.from } = t, l = e.tr;
      return HM({
        tr: l,
        originIndex: r,
        targetIndex: i,
        select: o,
        pos: s
      }) ? (n?.(l), !0) : !1;
    };
  }
  function Nk(t) {
    return (e, n) => {
      let { from: r, to: i, select: o = !0, pos: s = e.selection.from } = t, l = e.tr;
      return VM({
        tr: l,
        originIndex: r,
        targetIndex: i,
        select: o,
        pos: s
      }) ? (n?.(l), !0) : !1;
    };
  }
  function GM(t) {
    if (t.size === 0) return null;
    let { content: e, openStart: n, openEnd: r } = t;
    for (; e.childCount == 1 && (n > 0 && r > 0 || e.child(0).type.spec.tableRole == "table"); )
      n--, r--, e = e.child(0).content;
    let i = e.child(0), o = i.type.spec.tableRole, s = i.type.schema, l = [];
    if (o == "row") for (let a = 0; a < e.childCount; a++) {
      let u = e.child(a).content, c = a ? 0 : Math.max(0, n - 1), f = a < e.childCount - 1 ? 0 : Math.max(0, r - 1);
      (c || f) && (u = ff(dt(s).row, new E(u, c, f)).content), l.push(u);
    }
    else if (o == "cell" || o == "header_cell") l.push(n || r ? ff(dt(s).row, new E(e, n, r)).content : e);
    else return null;
    return QM(s, l);
  }
  function QM(t, e) {
    let n = [];
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      for (let s = o.childCount - 1; s >= 0; s--) {
        let { rowspan: l, colspan: a } = o.child(s).attrs;
        for (let u = i; u < i + l; u++) n[u] = (n[u] || 0) + a;
      }
    }
    let r = 0;
    for (let i = 0; i < n.length; i++) r = Math.max(r, n[i]);
    for (let i = 0; i < n.length; i++)
      if (i >= e.length && e.push(A.empty), n[i] < r) {
        let o = dt(t).cell.createAndFill(), s = [];
        for (let l = n[i]; l < r; l++) s.push(o);
        e[i] = e[i].append(A.from(s));
      }
    return {
      height: e.length,
      width: r,
      rows: e
    };
  }
  function ff(t, e) {
    let n = t.createAndFill();
    return new Qr(n).replace(0, n.content.size, e).doc;
  }
  function YM({ width: t, height: e, rows: n }, r, i) {
    if (t != r) {
      let o = [], s = [];
      for (let l = 0; l < n.length; l++) {
        let a = n[l], u = [];
        for (let c = o[l] || 0, f = 0; c < r; f++) {
          let h = a.child(f % a.childCount);
          c + h.attrs.colspan > r && (h = h.type.createChecked(br(h.attrs, h.attrs.colspan, c + h.attrs.colspan - r), h.content)), u.push(h), c += h.attrs.colspan;
          for (let p = 1; p < h.attrs.rowspan; p++) o[l + p] = (o[l + p] || 0) + h.attrs.colspan;
        }
        s.push(A.from(u));
      }
      n = s, t = r;
    }
    if (e != i) {
      let o = [];
      for (let s = 0, l = 0; s < i; s++, l++) {
        let a = [], u = n[l % e];
        for (let c = 0; c < u.childCount; c++) {
          let f = u.child(c);
          s + f.attrs.rowspan > i && (f = f.type.create({
            ...f.attrs,
            rowspan: Math.max(1, i - f.attrs.rowspan)
          }, f.content)), a.push(f);
        }
        o.push(A.from(a));
      }
      n = o, e = i;
    }
    return {
      width: t,
      height: e,
      rows: n
    };
  }
  function XM(t, e, n, r, i, o, s) {
    let l = t.doc.type.schema, a = dt(l), u, c;
    if (i > e.width) for (let f = 0, h = 0; f < e.height; f++) {
      let p = n.child(f);
      h += p.nodeSize;
      let d = [], m;
      p.lastChild == null || p.lastChild.type == a.cell ? m = u || (u = a.cell.createAndFill()) : m = c || (c = a.header_cell.createAndFill());
      for (let y = e.width; y < i; y++) d.push(m);
      t.insert(t.mapping.slice(s).map(h - 1 + r), d);
    }
    if (o > e.height) {
      let f = [];
      for (let d = 0, m = (e.height - 1) * e.width; d < Math.max(e.width, i); d++) {
        let y = d >= e.width ? !1 : n.nodeAt(e.map[m + d]).type == a.header_cell;
        f.push(y ? c || (c = a.header_cell.createAndFill()) : u || (u = a.cell.createAndFill()));
      }
      let h = a.row.create(null, A.from(f)), p = [];
      for (let d = e.height; d < o; d++) p.push(h);
      t.insert(t.mapping.slice(s).map(r + n.nodeSize - 2), p);
    }
    return !!(u || c);
  }
  function rk(t, e, n, r, i, o, s, l) {
    if (s == 0 || s == e.height) return !1;
    let a = !1;
    for (let u = i; u < o; u++) {
      let c = s * e.width + u, f = e.map[c];
      if (e.map[c - e.width] == f) {
        a = !0;
        let h = n.nodeAt(f), { top: p, left: d } = e.findCell(f);
        t.setNodeMarkup(t.mapping.slice(l).map(f + r), null, {
          ...h.attrs,
          rowspan: s - p
        }), t.insert(t.mapping.slice(l).map(e.positionAt(s, d, n)), h.type.createAndFill({
          ...h.attrs,
          rowspan: p + h.attrs.rowspan - s
        })), u += h.attrs.colspan - 1;
      }
    }
    return a;
  }
  function ik(t, e, n, r, i, o, s, l) {
    if (s == 0 || s == e.width) return !1;
    let a = !1;
    for (let u = i; u < o; u++) {
      let c = u * e.width + s, f = e.map[c];
      if (e.map[c - 1] == f) {
        a = !0;
        let h = n.nodeAt(f), p = e.colCount(f), d = t.mapping.slice(l).map(f + r);
        t.setNodeMarkup(d, null, br(h.attrs, s - p, h.attrs.colspan - (s - p))), t.insert(d + h.nodeSize, h.type.createAndFill(br(h.attrs, 0, s - p))), u += h.attrs.rowspan - 1;
      }
    }
    return a;
  }
  function ok(t, e, n, r, i) {
    let o = n ? t.doc.nodeAt(n - 1) : t.doc;
    if (!o) throw new Error("No table found");
    let s = re.get(o), { top: l, left: a } = r, u = a + i.width, c = l + i.height, f = t.tr, h = 0;
    function p() {
      if (o = n ? f.doc.nodeAt(n - 1) : f.doc, !o) throw new Error("No table found");
      s = re.get(o), h = f.mapping.maps.length;
    }
    XM(f, s, o, n, u, c, h) && p(), rk(f, s, o, n, a, u, l, h) && p(), rk(f, s, o, n, a, u, c, h) && p(), ik(f, s, o, n, l, c, a, h) && p(), ik(f, s, o, n, l, c, u, h) && p();
    for (let d = l; d < c; d++) {
      let m = s.positionAt(d, a, o), y = s.positionAt(d, u, o);
      f.replace(f.mapping.slice(h).map(m + n), f.mapping.slice(h).map(y + n), new E(i.rows[d - l], 0, 0));
    }
    p(), f.setSelection(new se(f.doc.resolve(n + s.positionAt(l, a, o)), f.doc.resolve(n + s.positionAt(c - 1, u - 1, o)))), e(f);
  }
  var ZM = Fu({
    ArrowLeft: na("horiz", -1),
    ArrowRight: na("horiz", 1),
    ArrowUp: na("vert", -1),
    ArrowDown: na("vert", 1),
    "Shift-ArrowLeft": ra("horiz", -1),
    "Shift-ArrowRight": ra("horiz", 1),
    "Shift-ArrowUp": ra("vert", -1),
    "Shift-ArrowDown": ra("vert", 1),
    Backspace: ta,
    "Mod-Backspace": ta,
    Delete: ta,
    "Mod-Delete": ta
  });
  function ia(t, e, n) {
    return n.eq(t.selection) ? !1 : (e && e(t.tr.setSelection(n).scrollIntoView()), !0);
  }
  function na(t, e) {
    return (n, r, i) => {
      if (!i) return !1;
      let o = n.selection;
      if (o instanceof se) return ia(n, r, _.near(o.$headCell, e));
      if (t != "horiz" && !o.empty) return !1;
      let s = Ik(i, t, e);
      if (s == null) return !1;
      if (t == "horiz") return ia(n, r, _.near(n.doc.resolve(o.head + e), e));
      {
        let l = n.doc.resolve(s), a = fk(l, t, e), u;
        return a ? u = _.near(a, 1) : e < 0 ? u = _.near(n.doc.resolve(l.before(-1)), -1) : u = _.near(n.doc.resolve(l.after(-1)), 1), ia(n, r, u);
      }
    };
  }
  function ra(t, e) {
    return (n, r, i) => {
      if (!i) return !1;
      let o = n.selection, s;
      if (o instanceof se) s = o;
      else {
        let a = Ik(i, t, e);
        if (a == null) return !1;
        s = new se(n.doc.resolve(a));
      }
      let l = fk(s.$headCell, t, e);
      return l ? ia(n, r, new se(s.$anchorCell, l)) : !1;
    };
  }
  function eN(t, e) {
    let n = t.state.doc, r = _i(n.resolve(e));
    return r ? (t.dispatch(t.state.tr.setSelection(new se(r))), !0) : !1;
  }
  function tN(t, e, n) {
    if (!st(t.state)) return !1;
    let r = GM(n), i = t.state.selection;
    if (i instanceof se) {
      r || (r = {
        width: 1,
        height: 1,
        rows: [A.from(ff(dt(t.state.schema).cell, n))]
      });
      let o = i.$anchorCell.node(-1), s = i.$anchorCell.start(-1), l = re.get(o).rectBetween(i.$anchorCell.pos - s, i.$headCell.pos - s);
      return r = YM(r, l.right - l.left, l.bottom - l.top), ok(t.state, t.dispatch, s, l, r), !0;
    } else if (r) {
      let o = sa(t.state), s = o.start(-1);
      return ok(t.state, t.dispatch, s, re.get(o.node(-1)).findCell(o.pos - s), r), !0;
    } else return !1;
  }
  function nN(t, e) {
    var n;
    if (e.button != 0 || e.ctrlKey || e.metaKey) return;
    let r = sk(t, e.target), i;
    if (e.shiftKey && t.state.selection instanceof se)
      o(t.state.selection.$anchorCell, e), e.preventDefault();
    else if (e.shiftKey && r && (i = _i(t.state.selection.$anchor)) != null && ((n = lf(t, e)) === null || n === void 0 ? void 0 : n.pos) != i.pos)
      o(i, e), e.preventDefault();
    else if (!r) return;
    function o(a, u) {
      let c = lf(t, u), f = zn.getState(t.state) == null;
      if (!c || !pf(a, c)) if (f) c = a;
      else return;
      let h = new se(a, c);
      if (f || !t.state.selection.eq(h)) {
        let p = t.state.tr.setSelection(h);
        f && p.setMeta(zn, a.pos), t.dispatch(p);
      }
    }
    function s() {
      t.root.removeEventListener("mouseup", s), t.root.removeEventListener("dragstart", s), t.root.removeEventListener("mousemove", l), zn.getState(t.state) != null && t.dispatch(t.state.tr.setMeta(zn, -1));
    }
    function l(a) {
      let u = a, c = zn.getState(t.state), f;
      if (c != null) f = t.state.doc.resolve(c);
      else if (sk(t, u.target) != r && (f = lf(t, e), !f))
        return s();
      f && o(f, u);
    }
    t.root.addEventListener("mouseup", s), t.root.addEventListener("dragstart", s), t.root.addEventListener("mousemove", l);
  }
  function Ik(t, e, n) {
    if (!(t.state.selection instanceof j)) return null;
    let { $head: r } = t.state.selection;
    for (let i = r.depth - 1; i >= 0; i--) {
      let o = r.node(i);
      if ((n < 0 ? r.index(i) : r.indexAfter(i)) != (n < 0 ? 0 : o.childCount)) return null;
      if (o.type.spec.tableRole == "cell" || o.type.spec.tableRole == "header_cell") {
        let s = r.before(i), l = e == "vert" ? n > 0 ? "down" : "up" : n > 0 ? "right" : "left";
        return t.endOfTextblock(l) ? s : null;
      }
    }
    return null;
  }
  function sk(t, e) {
    for (; e && e != t.dom; e = e.parentNode) if (e.nodeName == "TD" || e.nodeName == "TH") return e;
    return null;
  }
  function lf(t, e) {
    let n = t.posAtCoords({
      left: e.clientX,
      top: e.clientY
    });
    if (!n) return null;
    let { inside: r, pos: i } = n;
    return r >= 0 && _i(t.state.doc.resolve(r)) || _i(t.state.doc.resolve(i));
  }
  var rN = class {
    constructor(t, e) {
      this.node = t, this.defaultCellMinWidth = e, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")), this.table.style.setProperty("--default-cell-min-width", `${e}px`), this.colgroup = this.table.appendChild(document.createElement("colgroup")), hf(t, this.colgroup, this.table, e), this.contentDOM = this.table.appendChild(document.createElement("tbody"));
    }
    update(t) {
      return t.type != this.node.type ? !1 : (this.node = t, hf(t, this.colgroup, this.table, this.defaultCellMinWidth), !0);
    }
    ignoreMutation(t) {
      return t.type == "attributes" && (t.target == this.table || this.colgroup.contains(t.target));
    }
  };
  function hf(t, e, n, r, i, o) {
    let s = 0, l = !0, a = e.firstChild, u = t.firstChild;
    if (u) {
      for (let f = 0, h = 0; f < u.childCount; f++) {
        let { colspan: p, colwidth: d } = u.child(f).attrs;
        for (let m = 0; m < p; m++, h++) {
          let y = i == h ? o : d && d[m], g = y ? y + "px" : "";
          if (s += y || r, y || (l = !1), a)
            a.style.width != g && (a.style.width = g), a = a.nextSibling;
          else {
            let M = document.createElement("col");
            M.style.width = g, e.appendChild(M);
          }
        }
      }
      for (; a; ) {
        var c;
        let f = a.nextSibling;
        (c = a.parentNode) === null || c === void 0 || c.removeChild(a), a = f;
      }
      l ? (n.style.width = s + "px", n.style.minWidth = "") : (n.style.width = "", n.style.minWidth = s + "px");
    }
  }
  var ot = new ne("tableColumnResizing");
  function Tk({ handleWidth: t = 5, cellMinWidth: e = 25, defaultCellMinWidth: n = 100, View: r = rN, lastColumnResizable: i = !0 } = {}) {
    let o = new te({
      key: ot,
      state: {
        init(s, l) {
          var a;
          let u = (a = o.spec) === null || a === void 0 || (a = a.props) === null || a === void 0 ? void 0 : a.nodeViews, c = dt(l.schema).table.name;
          return r && u && (u[c] = (f, h) => new r(f, n, h)), new iN(-1, !1);
        },
        apply(s, l) {
          return l.apply(s);
        }
      },
      props: {
        attributes: (s) => {
          let l = ot.getState(s);
          return l && l.activeHandle > -1 ? { class: "resize-cursor" } : {};
        },
        handleDOMEvents: {
          mousemove: (s, l) => {
            oN(s, l, t, i);
          },
          mouseleave: (s) => {
            sN(s);
          },
          mousedown: (s, l) => {
            lN(s, l, e, n);
          }
        },
        decorations: (s) => {
          let l = ot.getState(s);
          if (l && l.activeHandle > -1) return hN(s, l.activeHandle);
        },
        nodeViews: {}
      }
    });
    return o;
  }
  var iN = class oa {
    constructor(e, n) {
      this.activeHandle = e, this.dragging = n;
    }
    apply(e) {
      let n = this, r = e.getMeta(ot);
      if (r && r.setHandle != null) return new oa(r.setHandle, !1);
      if (r && r.setDragging !== void 0) return new oa(n.activeHandle, r.setDragging);
      if (n.activeHandle > -1 && e.docChanged) {
        let i = e.mapping.map(n.activeHandle, -1);
        return cf(e.doc.resolve(i)) || (i = -1), new oa(i, n.dragging);
      }
      return n;
    }
  };
  function oN(t, e, n, r) {
    if (!t.editable) return;
    let i = ot.getState(t.state);
    if (i && !i.dragging) {
      let o = uN(e.target), s = -1;
      if (o) {
        let { left: l, right: a } = o.getBoundingClientRect();
        e.clientX - l <= n ? s = lk(t, e, "left", n) : a - e.clientX <= n && (s = lk(t, e, "right", n));
      }
      if (s != i.activeHandle) {
        if (!r && s !== -1) {
          let l = t.state.doc.resolve(s), a = l.node(-1), u = re.get(a), c = l.start(-1);
          if (u.colCount(l.pos - c) + l.nodeAfter.attrs.colspan - 1 == u.width - 1) return;
        }
        Ak(t, s);
      }
    }
  }
  function sN(t) {
    if (!t.editable) return;
    let e = ot.getState(t.state);
    e && e.activeHandle > -1 && !e.dragging && Ak(t, -1);
  }
  function lN(t, e, n, r) {
    var i;
    if (!t.editable) return !1;
    let o = (i = t.dom.ownerDocument.defaultView) !== null && i !== void 0 ? i : window, s = ot.getState(t.state);
    if (!s || s.activeHandle == -1 || s.dragging) return !1;
    let l = t.state.doc.nodeAt(s.activeHandle), a = aN(t, s.activeHandle, l.attrs);
    t.dispatch(t.state.tr.setMeta(ot, { setDragging: {
      startX: e.clientX,
      startWidth: a
    } }));
    function u(f) {
      o.removeEventListener("mouseup", u), o.removeEventListener("mousemove", c);
      let h = ot.getState(t.state);
      h?.dragging && (cN(t, h.activeHandle, ak(h.dragging, f, n)), t.dispatch(t.state.tr.setMeta(ot, { setDragging: null })));
    }
    function c(f) {
      if (!f.which) return u(f);
      let h = ot.getState(t.state);
      if (h && h.dragging) {
        let p = ak(h.dragging, f, n);
        uk(t, h.activeHandle, p, r);
      }
    }
    return uk(t, s.activeHandle, a, r), o.addEventListener("mouseup", u), o.addEventListener("mousemove", c), e.preventDefault(), !0;
  }
  function aN(t, e, { colspan: n, colwidth: r }) {
    let i = r && r[r.length - 1];
    if (i) return i;
    let o = t.domAtPos(e), s = o.node.childNodes[o.offset].offsetWidth, l = n;
    if (r)
      for (let a = 0; a < n; a++) r[a] && (s -= r[a], l--);
    return s / l;
  }
  function uN(t) {
    for (; t && t.nodeName != "TD" && t.nodeName != "TH"; ) t = t.classList && t.classList.contains("ProseMirror") ? null : t.parentNode;
    return t;
  }
  function lk(t, e, n, r) {
    let i = n == "right" ? -r : r, o = t.posAtCoords({
      left: e.clientX + i,
      top: e.clientY
    });
    if (!o) return -1;
    let { pos: s } = o, l = _i(t.state.doc.resolve(s));
    if (!l) return -1;
    if (n == "right") return l.pos;
    let a = re.get(l.node(-1)), u = l.start(-1), c = a.map.indexOf(l.pos - u);
    return c % a.width == 0 ? -1 : u + a.map[c - 1];
  }
  function ak(t, e, n) {
    let r = e.clientX - t.startX;
    return Math.max(n, t.startWidth + r);
  }
  function Ak(t, e) {
    t.dispatch(t.state.tr.setMeta(ot, { setHandle: e }));
  }
  function cN(t, e, n) {
    let r = t.state.doc.resolve(e), i = r.node(-1), o = re.get(i), s = r.start(-1), l = o.colCount(r.pos - s) + r.nodeAfter.attrs.colspan - 1, a = t.state.tr;
    for (let u = 0; u < o.height; u++) {
      let c = u * o.width + l;
      if (u && o.map[c] == o.map[c - o.width]) continue;
      let f = o.map[c], h = i.nodeAt(f).attrs, p = h.colspan == 1 ? 0 : l - o.colCount(f);
      if (h.colwidth && h.colwidth[p] == n) continue;
      let d = h.colwidth ? h.colwidth.slice() : fN(h.colspan);
      d[p] = n, a.setNodeMarkup(s + f, null, {
        ...h,
        colwidth: d
      });
    }
    a.docChanged && t.dispatch(a);
  }
  function uk(t, e, n, r) {
    let i = t.state.doc.resolve(e), o = i.node(-1), s = i.start(-1), l = re.get(o).colCount(i.pos - s) + i.nodeAfter.attrs.colspan - 1, a = t.domAtPos(i.start(-1)).node;
    for (; a && a.nodeName != "TABLE"; ) a = a.parentNode;
    a && hf(o, a.firstChild, a, r, l, n);
  }
  function fN(t) {
    return Array(t).fill(0);
  }
  function hN(t, e) {
    let n = [], r = t.doc.resolve(e), i = r.node(-1);
    if (!i) return ae.empty;
    let o = re.get(i), s = r.start(-1), l = o.colCount(r.pos - s) + r.nodeAfter.attrs.colspan - 1;
    for (let u = 0; u < o.height; u++) {
      let c = l + u * o.width;
      if ((l == o.width - 1 || o.map[c] != o.map[c + 1]) && (u == 0 || o.map[c] != o.map[c - o.width])) {
        var a;
        let f = o.map[c], h = s + f + i.nodeAt(f).nodeSize - 1, p = document.createElement("div");
        p.className = "column-resize-handle", !((a = ot.getState(t)) === null || a === void 0) && a.dragging && n.push(ye.node(s + f, s + f + i.nodeAt(f).nodeSize, { class: "column-resize-dragging" })), n.push(ye.widget(h, p));
      }
    }
    return ae.create(t.doc, n);
  }
  function vk({ allowTableNodeSelection: t = !1 } = {}) {
    return new te({
      key: zn,
      state: {
        init() {
          return null;
        },
        apply(e, n) {
          let r = e.getMeta(zn);
          if (r != null) return r == -1 ? null : r;
          if (n == null || !e.docChanged) return n;
          let { deleted: i, pos: o } = e.mapping.mapResult(n);
          return i ? null : o;
        }
      },
      props: {
        decorations: DM,
        handleDOMEvents: { mousedown: nN },
        createSelectionBetween(e) {
          return zn.getState(e.state) != null ? e.state.selection : null;
        },
        handleTripleClick: eN,
        handleKeyDown: ZM,
        handlePaste: tN
      },
      appendTransaction(e, n, r) {
        return zM(r, FM(r, n), t);
      }
    });
  }

  // node_modules/prosemirror-safari-ime-span/dist/index.js
  var la = typeof navigator < "u" ? navigator : null, yf = la && la.userAgent || "", pN = /Edge\/(\d+)/.exec(yf), dN = /MSIE \d/.exec(yf), mN = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(yf), gN = !!(dN || mN || pN), yN = !gN && !!la && /Apple Computer/.test(la.vendor), Ek = new ne("safari-ime-span"), gf = !1, kN = {
    key: Ek,
    props: {
      decorations: xN,
      handleDOMEvents: {
        compositionstart: () => {
          gf = !0;
        },
        compositionend: () => {
          gf = !1;
        }
      }
    }
  };
  function xN(t) {
    let { $from: e, $to: n, to: r } = t.selection;
    if (gf && e.sameParent(n)) {
      let i = ye.widget(r, bN, {
        ignoreSelection: !0,
        key: "safari-ime-span"
      });
      return ae.create(t.doc, [i]);
    }
  }
  function bN(t) {
    let e = t.dom.ownerDocument.createElement("span");
    return e.className = "ProseMirror-safari-ime-span", e;
  }
  var Ok = new te(yN ? kN : { key: Ek });

  // node_modules/ccount/index.js
  function kf(t, e) {
    let n = String(t);
    if (typeof e != "string")
      throw new TypeError("Expected character");
    let r = 0, i = n.indexOf(e);
    for (; i !== -1; )
      r++, i = n.indexOf(e, i + e.length);
    return r;
  }

  // node_modules/escape-string-regexp/index.js
  function xf(t) {
    if (typeof t != "string")
      throw new TypeError("Expected a string");
    return t.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
  }

  // node_modules/mdast-util-find-and-replace/lib/index.js
  function bf(t, e, n) {
    let i = kn((n || {}).ignore || []), o = wN(e), s = -1;
    for (; ++s < o.length; )
      xn(t, l);
    function l(u, c, f) {
      if (u.type === "text" && typeof f == "number")
        return a(u, c, f);
      if (i(u, f, c[c.length - 1])) return ct;
    }
    function a(u, c, f) {
      let h = c[c.length - 1], p = o[s][0], d = o[s][1], m = 0, y = !1, g = [];
      p.lastIndex = 0;
      let M = p.exec(u.value);
      for (; M; ) {
        let T = M.index, R = {
          index: M.index,
          input: M.input,
          stack: [...c, u]
        }, C = d(...M, R);
        if (typeof C == "string" && (C = C.length > 0 ? { type: "text", value: C } : void 0), C !== !1) {
          if (m !== T && w({ type: "text", value: u.value.slice(m, T) }), Array.isArray(C))
            for (let L of C) w(L);
          else C && w(C);
          m = T + M[0].length, y = !0;
        }
        if (C === !1 || M[0].length === 0) {
          let L = u.value.codePointAt(T) || 0;
          p.lastIndex = T + (/[uv]/.test(p.flags) && L > 65535 ? 2 : 1);
        }
        if (!p.global)
          break;
        M = p.exec(u.value);
      }
      return y ? (m < u.value.length && w({ type: "text", value: u.value.slice(m) }), h.children.splice(f, 1, ...g)) : g = [u], f + g.length;
      function w(T) {
        let R = g[g.length - 1];
        R && R.type === "text" && T.type === "text" ? R.value += T.value : g.push(T);
      }
    }
  }
  function wN(t) {
    if (!Array.isArray(t))
      throw new TypeError("Expected find and replace tuple or list of tuples");
    let e = [], n = !t[0] || Array.isArray(t[0]) ? (
      /** @type {FindAndReplaceList} */
      t
    ) : [
      /** @type {FindAndReplaceTuple} */
      t
    ], r = -1;
    for (; ++r < n.length; ) {
      let i = n[r];
      e.push([CN(i[0]), SN(i[1])]);
    }
    return e;
  }
  function CN(t) {
    return typeof t == "string" ? new RegExp(xf(t), "g") : t;
  }
  function SN(t) {
    return typeof t == "function" ? t : function() {
      return t;
    };
  }

  // node_modules/mdast-util-gfm-autolink-literal/lib/index.js
  var wf = "phrasing", Cf = ["autolink", "link", "image", "label"];
  function Mf() {
    return {
      transforms: [vN],
      enter: {
        literalAutolink: MN,
        literalAutolinkEmail: Sf,
        literalAutolinkHttp: Sf,
        literalAutolinkWww: Sf
      },
      exit: {
        literalAutolink: AN,
        literalAutolinkEmail: TN,
        literalAutolinkHttp: NN,
        literalAutolinkWww: IN
      }
    };
  }
  function Nf() {
    return {
      unsafe: [
        {
          character: "@",
          before: "[+\\-.\\w]",
          after: "[\\-.\\w]",
          inConstruct: wf,
          notInConstruct: Cf
        },
        {
          character: ".",
          before: "[Ww]{3}",
          inConstruct: wf,
          notInConstruct: Cf
        },
        {
          character: ":",
          before: "[PSps]",
          after: "\\/",
          inConstruct: wf,
          notInConstruct: Cf
        }
      ]
    };
  }
  function MN(t) {
    this.enter(
      { type: "link", title: null, url: "", children: [], position: void 0 },
      t
    );
  }
  function Sf(t) {
    this.config.enter.autolinkProtocol.call(this, t);
  }
  function NN(t) {
    this.config.exit.autolinkProtocol.call(this, t);
  }
  function IN(t) {
    this.config.exit.data.call(this, t);
    let e = this.stack[this.stack.length - 1];
    e.type, e.url = "http://" + this.sliceSerialize(t);
  }
  function TN(t) {
    this.config.exit.autolinkEmail.call(this, t);
  }
  function AN(t) {
    this.exit(t);
  }
  function vN(t) {
    bf(
      t,
      [
        [
          /(?<![\da-z])(https?:\/\/|www(?=\.))([\w-]*\.[\w\-.]*)([^\t\n\r ]*)/gi,
          EN
        ],
        [
          /(?<![\w+\-.@])xmpp:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)(\/(?:[\w\-/]|\.(?=[\dA-Za-z]))*)?/g,
          DN
        ],
        [/(?<![\w+\-.@])mailto:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g, RN],
        [
          /(?<![\w+\-.]|(?:^|[^\d@A-Za-z])(?:mailto|xmpp):)([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g,
          ON
        ]
      ],
      { ignore: ["link", "linkReference"] }
    );
  }
  function EN(t, e, n, r, i) {
    if (!zN(i))
      return !1;
    let o = "";
    if (/^w/i.test(e) && (n = e + n, e = "", o = "http://"), pn(n.charCodeAt(0)) || !PN(n))
      return !1;
    let s = LN(n + r), l = {
      type: "link",
      title: null,
      url: o + e + s[0],
      children: [{ type: "text", value: e + s[0], position: void 0 }],
      position: void 0
    };
    return s[1] ? [l, { type: "text", value: s[1], position: void 0 }] : l;
  }
  function ON(t, e, n) {
    return /[\d\-_]$/.test(n) ? !1 : {
      type: "link",
      title: null,
      url: "mailto:" + e + "@" + n,
      children: [{ type: "text", value: e + "@" + n, position: void 0 }],
      position: void 0
    };
  }
  function RN(t, e, n) {
    if (/[\d\-_]$/.test(n))
      return !1;
    let r = "mailto:" + e + "@" + n;
    return {
      type: "link",
      title: null,
      url: r,
      children: [{ type: "text", value: r, position: void 0 }],
      position: void 0
    };
  }
  function DN(t, e, n, r, i) {
    if (/[\d\-_]$/.test(n) || r && (!/[A-Za-z]$/.test(r) || i.input.charAt(i.index + t.length) === "@"))
      return !1;
    let o = "xmpp:" + e + "@" + n + (r || "");
    return {
      type: "link",
      title: null,
      url: o,
      children: [{ type: "text", value: o, position: void 0 }],
      position: void 0
    };
  }
  function PN(t) {
    let e = t.split(".");
    return !(e.length < 2 || e[e.length - 1] && (/_/.test(e[e.length - 1]) || !/[\dA-Za-z]/.test(e[e.length - 1])) || e[e.length - 2] && (/_/.test(e[e.length - 2]) || !/[\dA-Za-z]/.test(e[e.length - 2])));
  }
  function LN(t) {
    let e = t.length;
    for (; e > 0; ) {
      let s = t.charCodeAt(e - 1);
      if (s === 33 || s === 34 || s === 38 || s === 39 || s === 41 || s === 44 || s === 46 || s === 58 || s === 59 || s === 60 || s === 62 || s === 63 || s === 93 || s === 125)
        e--;
      else
        break;
    }
    if (e === t.length)
      return [t, void 0];
    let n = t.slice(e);
    t = t.slice(0, e);
    let r = n.indexOf(")"), i = kf(t, "("), o = kf(t, ")");
    for (; r !== -1 && i > o; )
      t += n.slice(0, r + 1), n = n.slice(r + 1), r = n.indexOf(")"), o++;
    return [t, n];
  }
  function zN(t) {
    let e = t.input.charCodeAt(t.index - 1);
    return t.index === 0 || At(e) || pn(e);
  }

  // node_modules/mdast-util-gfm-footnote/lib/index.js
  Rk.peek = qN;
  function BN() {
    this.buffer();
  }
  function FN(t) {
    this.enter({ type: "footnoteReference", identifier: "", label: "" }, t);
  }
  function _N() {
    this.buffer();
  }
  function $N(t) {
    this.enter(
      { type: "footnoteDefinition", identifier: "", label: "", children: [] },
      t
    );
  }
  function VN(t) {
    let e = this.resume(), n = this.stack[this.stack.length - 1];
    n.type, n.identifier = Ae(
      this.sliceSerialize(t)
    ).toLowerCase(), n.label = e;
  }
  function jN(t) {
    this.exit(t);
  }
  function HN(t) {
    let e = this.resume(), n = this.stack[this.stack.length - 1];
    n.type, n.identifier = Ae(
      this.sliceSerialize(t)
    ).toLowerCase(), n.label = e;
  }
  function WN(t) {
    this.exit(t);
  }
  function qN() {
    return "[";
  }
  function Rk(t, e, n, r) {
    let i = n.createTracker(r), o = i.move("[^"), s = n.enter("footnoteReference"), l = n.enter("reference");
    return o += i.move(
      n.safe(n.associationId(t), { after: "]", before: o })
    ), l(), s(), o += i.move("]"), o;
  }
  function If() {
    return {
      enter: {
        gfmFootnoteCallString: BN,
        gfmFootnoteCall: FN,
        gfmFootnoteDefinitionLabelString: _N,
        gfmFootnoteDefinition: $N
      },
      exit: {
        gfmFootnoteCallString: VN,
        gfmFootnoteCall: jN,
        gfmFootnoteDefinitionLabelString: HN,
        gfmFootnoteDefinition: WN
      }
    };
  }
  function Tf(t) {
    let e = !1;
    return t && t.firstLineBlank && (e = !0), {
      handlers: { footnoteDefinition: n, footnoteReference: Rk },
      // This is on by default already.
      unsafe: [{ character: "[", inConstruct: ["label", "phrasing", "reference"] }]
    };
    function n(r, i, o, s) {
      let l = o.createTracker(s), a = l.move("[^"), u = o.enter("footnoteDefinition"), c = o.enter("label");
      return a += l.move(
        o.safe(o.associationId(r), { before: a, after: "]" })
      ), c(), a += l.move("]:"), r.children && r.children.length > 0 && (l.shift(4), a += l.move(
        (e ? `
` : " ") + o.indentLines(
          o.containerFlow(r, l.current()),
          e ? Dk : KN
        )
      )), u(), a;
    }
  }
  function KN(t, e, n) {
    return e === 0 ? t : Dk(t, e, n);
  }
  function Dk(t, e, n) {
    return (n ? "" : "    ") + t;
  }

  // node_modules/mdast-util-gfm-strikethrough/lib/index.js
  var JN = [
    "autolink",
    "destinationLiteral",
    "destinationRaw",
    "reference",
    "titleQuote",
    "titleApostrophe"
  ];
  Ef.attention = QN;
  Ef.peek = YN;
  function Af() {
    return {
      canContainEols: ["delete"],
      enter: { strikethrough: UN },
      exit: { strikethrough: GN }
    };
  }
  function vf() {
    return {
      handlers: { delete: Ef },
      unsafe: [
        {
          character: "~",
          inConstruct: "phrasing",
          notInConstruct: JN
        }
      ]
    };
  }
  function UN(t) {
    this.enter({ type: "delete", children: [], position: void 0 }, t);
  }
  function GN(t) {
    this.exit(t);
  }
  function Ef(t, e, n, r) {
    let i = n.createTracker(r), o = n.stack.includes("strikethrough") ? "~" : "~~", s = n.enter("strikethrough"), l = i.move(o);
    return l += n.containerPhrasing(t, {
      ...i.current(),
      before: l,
      after: "~"
    }), l += i.move(o), s(), l;
  }
  function QN() {
    return { construct: "strikethrough", markers: ["~"], sizes: [2, 1] };
  }
  function YN() {
    return "~";
  }

  // node_modules/markdown-table/index.js
  function XN(t) {
    return t.length;
  }
  function Lk(t, e) {
    let n = e || {}, r = (n.align || []).concat(), i = n.stringLength || XN, o = [], s = [], l = [], a = [], u = 0, c = -1;
    for (; ++c < t.length; ) {
      let m = [], y = [], g = -1;
      for (t[c].length > u && (u = t[c].length); ++g < t[c].length; ) {
        let M = ZN(t[c][g]);
        if (n.alignDelimiters !== !1) {
          let w = i(M);
          y[g] = w, (a[g] === void 0 || w > a[g]) && (a[g] = w);
        }
        m.push(M);
      }
      s[c] = m, l[c] = y;
    }
    let f = -1;
    if (typeof r == "object" && "length" in r)
      for (; ++f < u; )
        o[f] = Pk(r[f]);
    else {
      let m = Pk(r);
      for (; ++f < u; )
        o[f] = m;
    }
    f = -1;
    let h = [], p = [];
    for (; ++f < u; ) {
      let m = o[f], y = "", g = "";
      m === 99 ? (y = ":", g = ":") : m === 108 ? y = ":" : m === 114 && (g = ":");
      let M = n.alignDelimiters === !1 ? 1 : Math.max(
        1,
        a[f] - y.length - g.length
      ), w = y + "-".repeat(M) + g;
      n.alignDelimiters !== !1 && (M = y.length + M + g.length, M > a[f] && (a[f] = M), p[f] = M), h[f] = w;
    }
    s.splice(1, 0, h), l.splice(1, 0, p), c = -1;
    let d = [];
    for (; ++c < s.length; ) {
      let m = s[c], y = l[c], g = n.fillRows === !1 ? Math.max(1, s[c === 1 ? 0 : c].length) : u;
      f = -1;
      let M = [];
      for (; ++f < g; ) {
        let w = m[f] || "", T = "", R = "";
        if (n.alignDelimiters !== !1) {
          let C = a[f] - (y[f] || 0), L = o[f];
          if (L === 114)
            T = " ".repeat(C);
          else if (L === 99) {
            let P = C / 2;
            C % 2 ? (T = " ".repeat(P + 0.5), R = " ".repeat(P - 0.5)) : (T = " ".repeat(P), R = T);
          } else
            R = " ".repeat(C);
        }
        n.delimiterStart !== !1 && !f && M.push("|"), n.padding !== !1 && // Don\u2019t add the opening space if we\u2019re not aligning and the cell is
        // empty: there will be a closing space.
        !(n.alignDelimiters === !1 && w === "") && (n.delimiterStart !== !1 || f) && M.push(" "), n.alignDelimiters !== !1 && M.push(T), M.push(w), n.alignDelimiters !== !1 && M.push(R), n.padding !== !1 && M.push(" "), (n.delimiterEnd !== !1 || f !== g - 1) && M.push("|");
      }
      d.push(
        n.delimiterEnd === !1 ? M.join("").replace(/ +$/, "") : M.join("")
      );
    }
    return d.join(`
`);
  }
  function ZN(t) {
    return t == null ? "" : String(t);
  }
  function Pk(t) {
    let e = typeof t == "string" ? t.codePointAt(0) : 0;
    return e === 67 || e === 99 ? 99 : e === 76 || e === 108 ? 108 : e === 82 || e === 114 ? 114 : 0;
  }

  // node_modules/mdast-util-gfm-table/lib/index.js
  function Rf() {
    return {
      enter: {
        table: eI,
        tableData: zk,
        tableHeader: zk,
        tableRow: nI
      },
      exit: {
        codeText: rI,
        table: tI,
        tableData: Of,
        tableHeader: Of,
        tableRow: Of
      }
    };
  }
  function eI(t) {
    let e = t._align;
    this.enter(
      {
        type: "table",
        align: e.map(function(n) {
          return n === "none" ? null : n;
        }),
        children: [],
        position: void 0
      },
      t
    ), this.data.inTable = !0;
  }
  function tI(t) {
    this.exit(t), this.data.inTable = void 0;
  }
  function nI(t) {
    this.enter({ type: "tableRow", children: [], position: void 0 }, t);
  }
  function Of(t) {
    this.exit(t);
  }
  function zk(t) {
    this.enter({ type: "tableCell", children: [], position: void 0 }, t);
  }
  function rI(t) {
    let e = this.resume();
    this.data.inTable && (e = e.replace(/\\([\\|])/g, iI));
    let n = this.stack[this.stack.length - 1];
    n.type, n.value = e, this.exit(t);
  }
  function iI(t, e) {
    return e === "|" ? e : t;
  }
  function Df(t) {
    let e = t || {}, {
      tableCellPadding: n,
      tablePipeAlign: r,
      stringLength: i
    } = e, o = n ? " " : "|";
    return {
      handlers: {
        inlineCode: h,
        table: s,
        tableCell: a,
        tableRow: l
      },
      join: [oI],
      unsafe: [
        { character: "\r", inConstruct: "tableCell" },
        { character: `
`, inConstruct: "tableCell" },
        // A pipe, when followed by a tab or space (padding), or a dash or colon
        // (unpadded delimiter row), could result in a table.
        { atBreak: !0, character: "|", after: "[	 :-]" },
        // A pipe in a cell must be encoded.
        { character: "|", inConstruct: "tableCell" },
        // A colon must be followed by a dash, in which case it could start a
        // delimiter row.
        { atBreak: !0, character: ":", after: "-" },
        // A delimiter row can also start with a dash, when followed by more
        // dashes, a colon, or a pipe.
        // This is a stricter version than the built in check for lists, thematic
        // breaks, and setex heading underlines though:
        // <https://github.com/syntax-tree/mdast-util-to-markdown/blob/51a2038/lib/unsafe.js#L57>
        { atBreak: !0, character: "-", after: "[:|-]" }
      ]
    };
    function s(p, d, m, y) {
      let g = c(p, m, y), M = g[0];
      if (M) {
        let w = p.align ? p.align.length : 0, T = -1;
        if (!w)
          for (; ++T < g.length; )
            g[T].length > w && (w = g[T].length);
        for (; M.length < w; ) M.push("");
      }
      return u(g, p.align);
    }
    function l(p, d, m, y) {
      let g = f(p, m, y), M = u([g]);
      return M.slice(0, M.indexOf(`
`));
    }
    function a(p, d, m, y) {
      let g = m.enter("tableCell"), M = m.enter("phrasing"), w = m.containerPhrasing(p, {
        ...y,
        before: o,
        after: o
      });
      return M(), g(), w;
    }
    function u(p, d) {
      return Lk(p, {
        align: d,
        alignDelimiters: r,
        fillRows: !1,
        padding: n,
        stringLength: i
      });
    }
    function c(p, d, m) {
      let { children: y } = p, g = -1, M = [], w = d.enter("table");
      for (; ++g < y.length; )
        M[g] = f(y[g], d, m);
      return w(), M;
    }
    function f(p, d, m) {
      let { children: y } = p, g = -1, M = [], w = d.enter("tableRow");
      for (; ++g < y.length; )
        M[g] = a(y[g], p, d, m);
      return w(), M;
    }
    function h(p, d, m) {
      let y = bn.inlineCode(p, d, m);
      if (!m.stack.includes("tableCell")) return y;
      let g = [], M = 0, w = y.indexOf("|");
      for (; w !== -1; ) {
        let T = w;
        for (; T > M && y.charCodeAt(T - 1) === 92; )
          T--;
        g.push(y.slice(M, w)), (w - T) % 2 === 0 && g.push("\\"), M = w, w = y.indexOf("|", w + 1);
      }
      return g.push(y.slice(M)), g.join("");
    }
  }
  function oI(t, e, n, r) {
    if (t.type === "table" && n.type === "listItem" && n.spread === !1 && (e.type === "definition" || e.type === "heading" && sI(e, r) || e.type === "paragraph" || e.type === "table"))
      return 1;
  }
  function sI(t, e) {
    let n = !1;
    return tt(t, function(r) {
      if (r.type === "break" || "value" in r && /\r?\n|\r/.test(r.value))
        return n = !0, Et;
    }), !!((!t.depth || t.depth < 3) && Kt(t) && (e.options.setext || n));
  }

  // node_modules/mdast-util-gfm-task-list-item/lib/index.js
  function Pf() {
    return {
      exit: {
        taskListCheckValueChecked: Bk,
        taskListCheckValueUnchecked: Bk,
        paragraph: lI
      }
    };
  }
  function Lf() {
    return {
      handlers: { paragraph: aI },
      join: [uI]
    };
  }
  function Bk(t) {
    let e = this.stack[this.stack.length - 2];
    e.type, e.checked = t.type === "taskListCheckValueChecked";
  }
  function lI(t) {
    let e = this.stack[this.stack.length - 2];
    if (e && e.type === "listItem" && typeof e.checked == "boolean") {
      let n = this.stack[this.stack.length - 1];
      n.type;
      let r = n.children[0];
      if (r && r.type === "text") {
        let i = e.children, o = -1, s;
        for (; ++o < i.length; ) {
          let l = i[o];
          if (l.type === "paragraph") {
            s = l;
            break;
          }
        }
        s === n && (r.value = r.value.slice(1), r.value.length === 0 ? n.children.shift() : n.position && r.position && typeof r.position.start.offset == "number" && (r.position.start.column++, r.position.start.offset++, n.position.start = { ...r.position.start }));
      }
    }
    this.exit(t);
  }
  function aI(t, e, n, r) {
    if (!e || e.type !== "listItem" || Fk(e) !== t)
      return bn.paragraph(t, e, n, r);
    let i = "[" + (e.checked ? "x" : " ") + "] ", o = n.createTracker(r);
    o.move(i);
    let s = bn.paragraph(
      t.children.length > 0 ? t : { type: "paragraph", children: [{ type: "text", value: " " }] },
      e,
      n,
      { ...r, ...o.current() }
    );
    return i + s;
  }
  function uI(t, e, n) {
    if (!(t.type === "definition" && n.type === "listItem"))
      return;
    let r = Fk(n);
    if (r && n.children.indexOf(t) < n.children.indexOf(r))
      return 0;
  }
  function Fk(t) {
    if (typeof t.checked == "boolean")
      for (let e of t.children) {
        if (e.type === "paragraph")
          return e;
        if (e.type !== "definition")
          return;
      }
  }

  // node_modules/mdast-util-gfm/lib/index.js
  function zf() {
    return [
      Mf(),
      If(),
      Af(),
      Rf(),
      Pf()
    ];
  }
  function Bf(t) {
    return {
      extensions: [
        Nf(),
        Tf(t),
        vf(),
        Df(t),
        Lf()
      ]
    };
  }

  // node_modules/micromark-extension-gfm-autolink-literal/lib/syntax.js
  var cI = {
    tokenize: mI,
    partial: !0
  }, _k = {
    tokenize: gI,
    partial: !0
  }, $k = {
    tokenize: yI,
    partial: !0
  }, Vk = {
    tokenize: kI,
    partial: !0
  }, fI = {
    tokenize: xI,
    partial: !0
  }, jk = {
    name: "wwwAutolink",
    tokenize: pI,
    previous: Wk
  }, Hk = {
    name: "protocolAutolink",
    tokenize: dI,
    previous: qk
  }, un = {
    name: "emailAutolink",
    tokenize: hI,
    previous: Kk
  }, Lt = {};
  function _f() {
    return {
      text: Lt
    };
  }
  var wr = 48;
  for (; wr < 123; )
    Lt[wr] = un, wr++, wr === 58 ? wr = 65 : wr === 91 && (wr = 97);
  Lt[43] = un;
  Lt[45] = un;
  Lt[46] = un;
  Lt[95] = un;
  Lt[72] = [un, Hk];
  Lt[104] = [un, Hk];
  Lt[87] = [un, jk];
  Lt[119] = [un, jk];
  function hI(t, e, n) {
    let r = this, i, o;
    return s;
    function s(f) {
      return !Ff(f) || !Kk.call(r, r.previous) || $f(r.events) ? n(f) : (t.enter("literalAutolink"), t.enter("literalAutolinkEmail"), l(f));
    }
    function l(f) {
      return Ff(f) ? (t.consume(f), l) : f === 64 ? (t.consume(f), a) : n(f);
    }
    function a(f) {
      return f === 46 ? t.check(fI, c, u)(f) : f === 45 || f === 95 || fe(f) ? (o = !0, t.consume(f), a) : c(f);
    }
    function u(f) {
      return t.consume(f), i = !0, a;
    }
    function c(f) {
      return o && i && ce(r.previous) ? (t.exit("literalAutolinkEmail"), t.exit("literalAutolink"), e(f)) : n(f);
    }
  }
  function pI(t, e, n) {
    let r = this;
    return i;
    function i(s) {
      return s !== 87 && s !== 119 || !Wk.call(r, r.previous) || $f(r.events) ? n(s) : (t.enter("literalAutolink"), t.enter("literalAutolinkWww"), t.check(cI, t.attempt(_k, t.attempt($k, o), n), n)(s));
    }
    function o(s) {
      return t.exit("literalAutolinkWww"), t.exit("literalAutolink"), e(s);
    }
  }
  function dI(t, e, n) {
    let r = this, i = "", o = !1;
    return s;
    function s(f) {
      return (f === 72 || f === 104) && qk.call(r, r.previous) && !$f(r.events) ? (t.enter("literalAutolink"), t.enter("literalAutolinkHttp"), i += String.fromCodePoint(f), t.consume(f), l) : n(f);
    }
    function l(f) {
      if (ce(f) && i.length < 5)
        return i += String.fromCodePoint(f), t.consume(f), l;
      if (f === 58) {
        let h = i.toLowerCase();
        if (h === "http" || h === "https")
          return t.consume(f), a;
      }
      return n(f);
    }
    function a(f) {
      return f === 47 ? (t.consume(f), o ? u : (o = !0, a)) : n(f);
    }
    function u(f) {
      return f === null || _n(f) || Y(f) || At(f) || pn(f) ? n(f) : t.attempt(_k, t.attempt($k, c), n)(f);
    }
    function c(f) {
      return t.exit("literalAutolinkHttp"), t.exit("literalAutolink"), e(f);
    }
  }
  function mI(t, e, n) {
    let r = 0;
    return i;
    function i(s) {
      return (s === 87 || s === 119) && r < 3 ? (r++, t.consume(s), i) : s === 46 && r === 3 ? (t.consume(s), o) : n(s);
    }
    function o(s) {
      return s === null ? n(s) : e(s);
    }
  }
  function gI(t, e, n) {
    let r, i, o;
    return s;
    function s(u) {
      return u === 46 || u === 95 ? t.check(Vk, a, l)(u) : u === null || Y(u) || At(u) || u !== 45 && pn(u) ? a(u) : (o = !0, t.consume(u), s);
    }
    function l(u) {
      return u === 95 ? r = !0 : (i = r, r = void 0), t.consume(u), s;
    }
    function a(u) {
      return i || r || !o ? n(u) : e(u);
    }
  }
  function yI(t, e) {
    let n = 0, r = 0;
    return i;
    function i(s) {
      return s === 40 ? (n++, t.consume(s), i) : s === 41 && r < n ? o(s) : s === 33 || s === 34 || s === 38 || s === 39 || s === 41 || s === 42 || s === 44 || s === 46 || s === 58 || s === 59 || s === 60 || s === 63 || s === 93 || s === 95 || s === 126 ? t.check(Vk, e, o)(s) : s === null || Y(s) || At(s) ? e(s) : (t.consume(s), i);
    }
    function o(s) {
      return s === 41 && r++, t.consume(s), i;
    }
  }
  function kI(t, e, n) {
    return r;
    function r(l) {
      return l === 33 || l === 34 || l === 39 || l === 41 || l === 42 || l === 44 || l === 46 || l === 58 || l === 59 || l === 63 || l === 95 || l === 126 ? (t.consume(l), r) : l === 38 ? (t.consume(l), o) : l === 93 ? (t.consume(l), i) : (
        // `<` is an end.
        l === 60 || // So is whitespace.
        l === null || Y(l) || At(l) ? e(l) : n(l)
      );
    }
    function i(l) {
      return l === null || l === 40 || l === 91 || Y(l) || At(l) ? e(l) : r(l);
    }
    function o(l) {
      return ce(l) ? s(l) : n(l);
    }
    function s(l) {
      return l === 59 ? (t.consume(l), r) : ce(l) ? (t.consume(l), s) : n(l);
    }
  }
  function xI(t, e, n) {
    return r;
    function r(o) {
      return t.consume(o), i;
    }
    function i(o) {
      return fe(o) ? n(o) : e(o);
    }
  }
  function Wk(t) {
    return t === null || t === 40 || t === 42 || t === 95 || t === 91 || t === 93 || t === 126 || Y(t);
  }
  function qk(t) {
    return !ce(t);
  }
  function Kk(t) {
    return !(t === 47 || Ff(t));
  }
  function Ff(t) {
    return t === 43 || t === 45 || t === 46 || t === 95 || fe(t);
  }
  function $f(t) {
    let e = t.length, n = !1;
    for (; e--; ) {
      let r = t[e][1];
      if ((r.type === "labelLink" || r.type === "labelImage") && !r._balanced) {
        n = !0;
        break;
      }
      if (r._gfmAutolinkLiteralWalkedInto) {
        n = !1;
        break;
      }
    }
    return t.length > 0 && !n && (t[t.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), n;
  }

  // node_modules/micromark-extension-gfm-footnote/lib/syntax.js
  var bI = {
    tokenize: TI,
    partial: !0
  };
  function Vf() {
    return {
      document: {
        91: {
          name: "gfmFootnoteDefinition",
          tokenize: MI,
          continuation: {
            tokenize: NI
          },
          exit: II
        }
      },
      text: {
        91: {
          name: "gfmFootnoteCall",
          tokenize: SI
        },
        93: {
          name: "gfmPotentialFootnoteCall",
          add: "after",
          tokenize: wI,
          resolveTo: CI
        }
      }
    };
  }
  function wI(t, e, n) {
    let r = this, i = r.events.length, o = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), s;
    for (; i--; ) {
      let a = r.events[i][1];
      if (a.type === "labelImage") {
        s = a;
        break;
      }
      if (a.type === "gfmFootnoteCall" || a.type === "labelLink" || a.type === "label" || a.type === "image" || a.type === "link")
        break;
    }
    return l;
    function l(a) {
      if (!s || !s._balanced)
        return n(a);
      let u = Ae(r.sliceSerialize({
        start: s.end,
        end: r.now()
      }));
      return u.codePointAt(0) !== 94 || !o.includes(u.slice(1)) ? n(a) : (t.enter("gfmFootnoteCallLabelMarker"), t.consume(a), t.exit("gfmFootnoteCallLabelMarker"), e(a));
    }
  }
  function CI(t, e) {
    let n = t.length, r;
    for (; n--; )
      if (t[n][1].type === "labelImage" && t[n][0] === "enter") {
        r = t[n][1];
        break;
      }
    t[n + 1][1].type = "data", t[n + 3][1].type = "gfmFootnoteCallLabelMarker";
    let i = {
      type: "gfmFootnoteCall",
      start: Object.assign({}, t[n + 3][1].start),
      end: Object.assign({}, t[t.length - 1][1].end)
    }, o = {
      type: "gfmFootnoteCallMarker",
      start: Object.assign({}, t[n + 3][1].end),
      end: Object.assign({}, t[n + 3][1].end)
    };
    o.end.column++, o.end.offset++, o.end._bufferIndex++;
    let s = {
      type: "gfmFootnoteCallString",
      start: Object.assign({}, o.end),
      end: Object.assign({}, t[t.length - 1][1].start)
    }, l = {
      type: "chunkString",
      contentType: "string",
      start: Object.assign({}, s.start),
      end: Object.assign({}, s.end)
    }, a = [
      // Take the `labelImageMarker` (now `data`, the `!`)
      t[n + 1],
      t[n + 2],
      ["enter", i, e],
      // The `[`
      t[n + 3],
      t[n + 4],
      // The `^`.
      ["enter", o, e],
      ["exit", o, e],
      // Everything in between.
      ["enter", s, e],
      ["enter", l, e],
      ["exit", l, e],
      ["exit", s, e],
      // The ending (`]`, properly parsed and labelled).
      t[t.length - 2],
      t[t.length - 1],
      ["exit", i, e]
    ];
    return t.splice(n, t.length - n + 1, ...a), t;
  }
  function SI(t, e, n) {
    let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), o = 0, s;
    return l;
    function l(f) {
      return t.enter("gfmFootnoteCall"), t.enter("gfmFootnoteCallLabelMarker"), t.consume(f), t.exit("gfmFootnoteCallLabelMarker"), a;
    }
    function a(f) {
      return f !== 94 ? n(f) : (t.enter("gfmFootnoteCallMarker"), t.consume(f), t.exit("gfmFootnoteCallMarker"), t.enter("gfmFootnoteCallString"), t.enter("chunkString").contentType = "string", u);
    }
    function u(f) {
      if (
        // Too long.
        o > 999 || // Closing brace with nothing.
        f === 93 && !s || // Space or tab is not supported by GFM for some reason.
        // `\n` and `[` not being supported makes sense.
        f === null || f === 91 || Y(f)
      )
        return n(f);
      if (f === 93) {
        t.exit("chunkString");
        let h = t.exit("gfmFootnoteCallString");
        return i.includes(Ae(r.sliceSerialize(h))) ? (t.enter("gfmFootnoteCallLabelMarker"), t.consume(f), t.exit("gfmFootnoteCallLabelMarker"), t.exit("gfmFootnoteCall"), e) : n(f);
      }
      return Y(f) || (s = !0), o++, t.consume(f), f === 92 ? c : u;
    }
    function c(f) {
      return f === 91 || f === 92 || f === 93 ? (t.consume(f), o++, u) : u(f);
    }
  }
  function MI(t, e, n) {
    let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), o, s = 0, l;
    return a;
    function a(d) {
      return t.enter("gfmFootnoteDefinition")._container = !0, t.enter("gfmFootnoteDefinitionLabel"), t.enter("gfmFootnoteDefinitionLabelMarker"), t.consume(d), t.exit("gfmFootnoteDefinitionLabelMarker"), u;
    }
    function u(d) {
      return d === 94 ? (t.enter("gfmFootnoteDefinitionMarker"), t.consume(d), t.exit("gfmFootnoteDefinitionMarker"), t.enter("gfmFootnoteDefinitionLabelString"), t.enter("chunkString").contentType = "string", c) : n(d);
    }
    function c(d) {
      if (
        // Too long.
        s > 999 || // Closing brace with nothing.
        d === 93 && !l || // Space or tab is not supported by GFM for some reason.
        // `\n` and `[` not being supported makes sense.
        d === null || d === 91 || Y(d)
      )
        return n(d);
      if (d === 93) {
        t.exit("chunkString");
        let m = t.exit("gfmFootnoteDefinitionLabelString");
        return o = Ae(r.sliceSerialize(m)), t.enter("gfmFootnoteDefinitionLabelMarker"), t.consume(d), t.exit("gfmFootnoteDefinitionLabelMarker"), t.exit("gfmFootnoteDefinitionLabel"), h;
      }
      return Y(d) || (l = !0), s++, t.consume(d), d === 92 ? f : c;
    }
    function f(d) {
      return d === 91 || d === 92 || d === 93 ? (t.consume(d), s++, c) : c(d);
    }
    function h(d) {
      return d === 58 ? (t.enter("definitionMarker"), t.consume(d), t.exit("definitionMarker"), i.includes(o) || i.push(o), V(t, p, "gfmFootnoteDefinitionWhitespace")) : n(d);
    }
    function p(d) {
      return e(d);
    }
  }
  function NI(t, e, n) {
    return t.check(vt, e, t.attempt(bI, e, n));
  }
  function II(t) {
    t.exit("gfmFootnoteDefinition");
  }
  function TI(t, e, n) {
    let r = this;
    return V(t, i, "gfmFootnoteDefinitionIndent", 5);
    function i(o) {
      let s = r.events[r.events.length - 1];
      return s && s[1].type === "gfmFootnoteDefinitionIndent" && s[2].sliceSerialize(s[1], !0).length === 4 ? e(o) : n(o);
    }
  }

  // node_modules/micromark-extension-gfm-strikethrough/lib/syntax.js
  function jf(t) {
    let n = (t || {}).singleTilde, r = {
      name: "strikethrough",
      tokenize: o,
      resolveAll: i
    };
    return n == null && (n = !0), {
      text: {
        126: r
      },
      insideSpan: {
        null: [r]
      },
      attentionMarkers: {
        null: [126]
      }
    };
    function i(s, l) {
      let a = -1;
      for (; ++a < s.length; )
        if (s[a][0] === "enter" && s[a][1].type === "strikethroughSequenceTemporary" && s[a][1]._close) {
          let u = a;
          for (; u--; )
            if (s[u][0] === "exit" && s[u][1].type === "strikethroughSequenceTemporary" && s[u][1]._open && // If the sizes are the same:
            s[a][1].end.offset - s[a][1].start.offset === s[u][1].end.offset - s[u][1].start.offset) {
              s[a][1].type = "strikethroughSequence", s[u][1].type = "strikethroughSequence";
              let c = {
                type: "strikethrough",
                start: Object.assign({}, s[u][1].start),
                end: Object.assign({}, s[a][1].end)
              }, f = {
                type: "strikethroughText",
                start: Object.assign({}, s[u][1].end),
                end: Object.assign({}, s[a][1].start)
              }, h = [["enter", c, l], ["enter", s[u][1], l], ["exit", s[u][1], l], ["enter", f, l]], p = l.parser.constructs.insideSpan.null;
              p && xe(h, h.length, 0, mn(p, s.slice(u + 1, a), l)), xe(h, h.length, 0, [["exit", f, l], ["enter", s[a][1], l], ["exit", s[a][1], l], ["exit", c, l]]), xe(s, u - 1, a - u + 3, h), a = u + h.length - 2;
              break;
            }
        }
      for (a = -1; ++a < s.length; )
        s[a][1].type === "strikethroughSequenceTemporary" && (s[a][1].type = "data");
      return s;
    }
    function o(s, l, a) {
      let u = this.previous, c = this.events, f = 0;
      return h;
      function h(d) {
        return u === 126 && c[c.length - 1][1].type !== "characterEscape" ? a(d) : (s.enter("strikethroughSequenceTemporary"), p(d));
      }
      function p(d) {
        let m = Le(u);
        if (d === 126)
          return f > 1 ? a(d) : (s.consume(d), f++, p);
        if (f < 2 && !n) return a(d);
        let y = s.exit("strikethroughSequenceTemporary"), g = Le(d);
        return y._open = !g || g === 2 && !!m, y._close = !m || m === 2 && !!g, l(d);
      }
    }
  }

  // node_modules/micromark-extension-gfm-table/lib/edit-map.js
  var aa = class {
    /**
     * Create a new edit map.
     */
    constructor() {
      this.map = [], this.index = /* @__PURE__ */ new Map();
    }
    /**
     * Create an edit: a remove and/or add at a certain place.
     *
     * @param {number} index
     *   Index at which to apply the edit.
     * @param {number} remove
     *   Count of items to remove at the index.
     * @param {Array<Event>} add
     *   Items to add at the index.
     * @returns {undefined}
     *   Nothing.
     */
    add(e, n, r) {
      AI(this, e, n, r);
    }
    // To do: add this when moving to `micromark`.
    // /**
    //  * Create an edit: but insert `add` before existing additions.
    //  *
    //  * @param {number} index
    //  * @param {number} remove
    //  * @param {Array<Event>} add
    //  * @returns {undefined}
    //  */
    // addBefore(index, remove, add) {
    //   addImplementation(this, index, remove, add, true)
    // }
    /**
     * Done, change the events.
     *
     * @param {Array<Event>} events
     *   List of events to apply the edits to.
     * @returns {undefined}
     *   Nothing.
     */
    consume(e) {
      if (this.map.sort(function(o, s) {
        return o[0] - s[0];
      }), this.map.length === 0)
        return;
      let n = this.map.length, r = [];
      for (; n > 0; )
        n -= 1, r.push(e.slice(this.map[n][0] + this.map[n][1]), this.map[n][2]), e.length = this.map[n][0];
      r.push(e.slice()), e.length = 0;
      let i = r.pop();
      for (; i; ) {
        for (let o of i)
          e.push(o);
        i = r.pop();
      }
      this.map.length = 0, this.index.clear();
    }
  };
  function AI(t, e, n, r) {
    if (n === 0 && r.length === 0)
      return;
    let i = t.index.get(e);
    if (i) {
      i[1] += n, i[2].push(...r);
      return;
    }
    let o = [e, n, r];
    t.map.push(o), t.index.set(e, o);
  }

  // node_modules/micromark-extension-gfm-table/lib/infer.js
  function Jk(t, e) {
    let n = !1, r = [];
    for (; e < t.length; ) {
      let i = t[e];
      if (n) {
        if (i[0] === "enter")
          i[1].type === "tableContent" && r.push(t[e + 1][1].type === "tableDelimiterMarker" ? "left" : "none");
        else if (i[1].type === "tableContent") {
          if (t[e - 1][1].type === "tableDelimiterMarker") {
            let o = r.length - 1;
            r[o] = r[o] === "left" ? "center" : "right";
          }
        } else if (i[1].type === "tableDelimiterRow")
          break;
      } else i[0] === "enter" && i[1].type === "tableDelimiterRow" && (n = !0);
      e += 1;
    }
    return r;
  }

  // node_modules/micromark-extension-gfm-table/lib/syntax.js
  function Hf() {
    return {
      flow: {
        null: {
          name: "table",
          tokenize: vI,
          resolveAll: EI
        }
      }
    };
  }
  function vI(t, e, n) {
    let r = this, i = 0, o = 0, s;
    return l;
    function l(S) {
      let ie = r.events.length - 1;
      for (; ie > -1; ) {
        let {
          type: X
        } = r.events[ie][1];
        if (X === "lineEnding" || // Note: markdown-rs uses `whitespace` instead of `linePrefix`
        X === "linePrefix")
          ie--;
        else
          break;
      }
      let oe = ie > -1 ? r.events[ie][1].type : null, B = oe === "tableHead" || oe === "tableRow" ? C : a;
      return B === C && r.parser.lazy[r.now().line] ? n(S) : B(S);
    }
    function a(S) {
      return t.enter("tableHead"), t.enter("tableRow"), u(S);
    }
    function u(S) {
      return S === 124 || (s = !0, o += 1), c(S);
    }
    function c(S) {
      return S === null ? n(S) : D(S) ? o > 1 ? (o = 0, r.interrupt = !0, t.exit("tableRow"), t.enter("lineEnding"), t.consume(S), t.exit("lineEnding"), p) : n(S) : F(S) ? V(t, c, "whitespace")(S) : (o += 1, s && (s = !1, i += 1), S === 124 ? (t.enter("tableCellDivider"), t.consume(S), t.exit("tableCellDivider"), s = !0, c) : (t.enter("data"), f(S)));
    }
    function f(S) {
      return S === null || S === 124 || Y(S) ? (t.exit("data"), c(S)) : (t.consume(S), S === 92 ? h : f);
    }
    function h(S) {
      return S === 92 || S === 124 ? (t.consume(S), f) : f(S);
    }
    function p(S) {
      return r.interrupt = !1, r.parser.lazy[r.now().line] ? n(S) : (t.enter("tableDelimiterRow"), s = !1, F(S) ? V(t, d, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(S) : d(S));
    }
    function d(S) {
      return S === 45 || S === 58 ? y(S) : S === 124 ? (s = !0, t.enter("tableCellDivider"), t.consume(S), t.exit("tableCellDivider"), m) : R(S);
    }
    function m(S) {
      return F(S) ? V(t, y, "whitespace")(S) : y(S);
    }
    function y(S) {
      return S === 58 ? (o += 1, s = !0, t.enter("tableDelimiterMarker"), t.consume(S), t.exit("tableDelimiterMarker"), g) : S === 45 ? (o += 1, g(S)) : S === null || D(S) ? T(S) : R(S);
    }
    function g(S) {
      return S === 45 ? (t.enter("tableDelimiterFiller"), M(S)) : R(S);
    }
    function M(S) {
      return S === 45 ? (t.consume(S), M) : S === 58 ? (s = !0, t.exit("tableDelimiterFiller"), t.enter("tableDelimiterMarker"), t.consume(S), t.exit("tableDelimiterMarker"), w) : (t.exit("tableDelimiterFiller"), w(S));
    }
    function w(S) {
      return F(S) ? V(t, T, "whitespace")(S) : T(S);
    }
    function T(S) {
      return S === 124 ? d(S) : S === null || D(S) ? !s || i !== o ? R(S) : (t.exit("tableDelimiterRow"), t.exit("tableHead"), e(S)) : R(S);
    }
    function R(S) {
      return n(S);
    }
    function C(S) {
      return t.enter("tableRow"), L(S);
    }
    function L(S) {
      return S === 124 ? (t.enter("tableCellDivider"), t.consume(S), t.exit("tableCellDivider"), L) : S === null || D(S) ? (t.exit("tableRow"), e(S)) : F(S) ? V(t, L, "whitespace")(S) : (t.enter("data"), P(S));
    }
    function P(S) {
      return S === null || S === 124 || Y(S) ? (t.exit("data"), L(S)) : (t.consume(S), S === 92 ? K : P);
    }
    function K(S) {
      return S === 92 || S === 124 ? (t.consume(S), P) : P(S);
    }
  }
  function EI(t, e) {
    let n = -1, r = !0, i = 0, o = [0, 0, 0, 0], s = [0, 0, 0, 0], l = !1, a = 0, u, c, f, h = new aa();
    for (; ++n < t.length; ) {
      let p = t[n], d = p[1];
      p[0] === "enter" ? d.type === "tableHead" ? (l = !1, a !== 0 && (Uk(h, e, a, u, c), c = void 0, a = 0), u = {
        type: "table",
        start: Object.assign({}, d.start),
        // Note: correct end is set later.
        end: Object.assign({}, d.end)
      }, h.add(n, 0, [["enter", u, e]])) : d.type === "tableRow" || d.type === "tableDelimiterRow" ? (r = !0, f = void 0, o = [0, 0, 0, 0], s = [0, n + 1, 0, 0], l && (l = !1, c = {
        type: "tableBody",
        start: Object.assign({}, d.start),
        // Note: correct end is set later.
        end: Object.assign({}, d.end)
      }, h.add(n, 0, [["enter", c, e]])), i = d.type === "tableDelimiterRow" ? 2 : c ? 3 : 1) : i && (d.type === "data" || d.type === "tableDelimiterMarker" || d.type === "tableDelimiterFiller") ? (r = !1, s[2] === 0 && (o[1] !== 0 && (s[0] = s[1], f = ua(h, e, o, i, void 0, f), o = [0, 0, 0, 0]), s[2] = n)) : d.type === "tableCellDivider" && (r ? r = !1 : (o[1] !== 0 && (s[0] = s[1], f = ua(h, e, o, i, void 0, f)), o = s, s = [o[1], n, 0, 0])) : d.type === "tableHead" ? (l = !0, a = n) : d.type === "tableRow" || d.type === "tableDelimiterRow" ? (a = n, o[1] !== 0 ? (s[0] = s[1], f = ua(h, e, o, i, n, f)) : s[1] !== 0 && (f = ua(h, e, s, i, n, f)), i = 0) : i && (d.type === "data" || d.type === "tableDelimiterMarker" || d.type === "tableDelimiterFiller") && (s[3] = n);
    }
    for (a !== 0 && Uk(h, e, a, u, c), h.consume(e.events), n = -1; ++n < e.events.length; ) {
      let p = e.events[n];
      p[0] === "enter" && p[1].type === "table" && (p[1]._align = Jk(e.events, n));
    }
    return t;
  }
  function ua(t, e, n, r, i, o) {
    let s = r === 1 ? "tableHeader" : r === 2 ? "tableDelimiter" : "tableData", l = "tableContent";
    n[0] !== 0 && (o.end = Object.assign({}, Vi(e.events, n[0])), t.add(n[0], 0, [["exit", o, e]]));
    let a = Vi(e.events, n[1]);
    if (o = {
      type: s,
      start: Object.assign({}, a),
      // Note: correct end is set later.
      end: Object.assign({}, a)
    }, t.add(n[1], 0, [["enter", o, e]]), n[2] !== 0) {
      let u = Vi(e.events, n[2]), c = Vi(e.events, n[3]), f = {
        type: l,
        start: Object.assign({}, u),
        end: Object.assign({}, c)
      };
      if (t.add(n[2], 0, [["enter", f, e]]), r !== 2) {
        let h = e.events[n[2]], p = e.events[n[3]];
        if (h[1].end = Object.assign({}, p[1].end), h[1].type = "chunkText", h[1].contentType = "text", n[3] > n[2] + 1) {
          let d = n[2] + 1, m = n[3] - n[2] - 1;
          t.add(d, m, []);
        }
      }
      t.add(n[3] + 1, 0, [["exit", f, e]]);
    }
    return i !== void 0 && (o.end = Object.assign({}, Vi(e.events, i)), t.add(i, 0, [["exit", o, e]]), o = void 0), o;
  }
  function Uk(t, e, n, r, i) {
    let o = [], s = Vi(e.events, n);
    i && (i.end = Object.assign({}, s), o.push(["exit", i, e])), r.end = Object.assign({}, s), o.push(["exit", r, e]), t.add(n + 1, 0, o);
  }
  function Vi(t, e) {
    let n = t[e], r = n[0] === "enter" ? "start" : "end";
    return n[1][r];
  }

  // node_modules/micromark-extension-gfm-task-list-item/lib/syntax.js
  var OI = {
    name: "tasklistCheck",
    tokenize: RI
  };
  function Wf() {
    return {
      text: {
        91: OI
      }
    };
  }
  function RI(t, e, n) {
    let r = this;
    return i;
    function i(a) {
      return (
        // Exit if there\u2019s stuff before.
        r.previous !== null || // Exit if not in the first content that is the first child of a list
        // item.
        !r._gfmTasklistFirstContentOfListItem ? n(a) : (t.enter("taskListCheck"), t.enter("taskListCheckMarker"), t.consume(a), t.exit("taskListCheckMarker"), o)
      );
    }
    function o(a) {
      return Y(a) ? (t.enter("taskListCheckValueUnchecked"), t.consume(a), t.exit("taskListCheckValueUnchecked"), s) : a === 88 || a === 120 ? (t.enter("taskListCheckValueChecked"), t.consume(a), t.exit("taskListCheckValueChecked"), s) : n(a);
    }
    function s(a) {
      return a === 93 ? (t.enter("taskListCheckMarker"), t.consume(a), t.exit("taskListCheckMarker"), t.exit("taskListCheck"), l) : n(a);
    }
    function l(a) {
      return D(a) ? e(a) : F(a) ? t.check({
        tokenize: DI
      }, e, n)(a) : n(a);
    }
  }
  function DI(t, e, n) {
    return V(t, r, "whitespace");
    function r(i) {
      return i === null ? n(i) : e(i);
    }
  }

  // node_modules/micromark-extension-gfm/index.js
  function Gk(t) {
    return Rs([
      _f(),
      Vf(),
      jf(t),
      Hf(),
      Wf()
    ]);
  }

  // node_modules/remark-gfm/lib/index.js
  var PI = {};
  function ca(t) {
    let e = (
      /** @type {Processor<Root>} */
      this
    ), n = t || PI, r = e.data(), i = r.micromarkExtensions || (r.micromarkExtensions = []), o = r.fromMarkdownExtensions || (r.fromMarkdownExtensions = []), s = r.toMarkdownExtensions || (r.toMarkdownExtensions = []);
    i.push(Gk(n)), o.push(zf()), s.push(Bf(n));
  }

  // node_modules/@milkdown/preset-gfm/lib/index.js
  function q(t, e) {
    return Object.assign(t, { meta: {
      package: "@milkdown/preset-gfm",
      ...e
    } }), t;
  }
  var Jf = kr("strike_through");
  q(Jf, {
    displayName: "Attr<strikethrough>",
    group: "Strikethrough"
  });
  var bs = Pn("strike_through", (t) => ({
    parseDOM: [{ tag: "del" }, {
      style: "text-decoration",
      getAttrs: (e) => e === "line-through"
    }],
    toDOM: (e) => ["del", t.get(Jf.key)(e)],
    parseMarkdown: {
      match: (e) => e.type === "delete",
      runner: (e, n, r) => {
        e.openMark(r), e.next(n.children), e.closeMark(r);
      }
    },
    toMarkdown: {
      match: (e) => e.type.name === "strike_through",
      runner: (e, n) => {
        e.withMark(n, "delete");
      }
    }
  }));
  q(bs.mark, {
    displayName: "MarkSchema<strikethrough>",
    group: "Strikethrough"
  });
  q(bs.ctx, {
    displayName: "MarkSchemaCtx<strikethrough>",
    group: "Strikethrough"
  });
  var ws = W("ToggleStrikeThrough", (t) => () => ni(bs.type(t)));
  q(ws, {
    displayName: "Command<ToggleStrikethrough>",
    group: "Strikethrough"
  });
  var Yk = De((t) => er(/(?<![\w:/])(~{1,2})(.+?)\1(?!\w|\/)$/, bs.type(t)));
  q(Yk, {
    displayName: "InputRule<strikethrough>",
    group: "Strikethrough"
  });
  var Uf = Ie("strikeThroughKeymap", { ToggleStrikethrough: {
    shortcuts: "Mod-Alt-x",
    command: (t) => {
      let e = t.get(ee);
      return () => e.call(ws.key);
    }
  } });
  q(Uf.ctx, {
    displayName: "KeymapCtx<strikethrough>",
    group: "Strikethrough"
  });
  q(Uf.shortcuts, {
    displayName: "Keymap<strikethrough>",
    group: "Strikethrough"
  });
  function Xk(t, e) {
    let n = e.content.firstChild;
    if (e.childCount !== 1 || n?.type.name !== "paragraph") {
      t.next(e.content);
      return;
    }
    let r = n.lastChild, i = r?.type.name === "hardbreak" ? n.content.cut(0, n.content.size - r.nodeSize) : n.content;
    t.next(i);
  }
  var Cs = ck({
    tableGroup: "block",
    cellContent: "paragraph",
    cellAttributes: { alignment: {
      default: "left",
      getFromDOM: (t) => t.style.textAlign || "left",
      setDOMAttr: (t, e) => {
        e.style = `text-align: ${t || "left"}`;
      }
    } }
  }), cn = pe("table", () => ({
    ...Cs.table,
    content: "table_header_row table_row+",
    disableDropCursor: !0,
    parseMarkdown: {
      match: (t) => t.type === "table",
      runner: (t, e, n) => {
        let r = e.align, i = e.children.map((o, s) => ({
          ...o,
          align: r,
          isHeader: s === 0
        }));
        t.openNode(n), t.next(i), t.closeNode();
      }
    },
    toMarkdown: {
      match: (t) => t.type.name === "table",
      runner: (t, e) => {
        let n = e.content.firstChild?.content;
        if (!n) return;
        let r = [];
        n.forEach((i) => {
          r.push(i.attrs.alignment);
        }), t.openNode("table", void 0, { align: r }), t.next(e.content), t.closeNode();
      }
    }
  }));
  q(cn.node, {
    displayName: "NodeSchema<table>",
    group: "Table"
  });
  q(cn.ctx, {
    displayName: "NodeSchemaCtx<table>",
    group: "Table"
  });
  var Ss = pe("table_header_row", () => ({
    ...Cs.table_row,
    disableDropCursor: !0,
    content: "(table_header)*",
    parseDOM: [{ tag: "tr[data-is-header]" }, {
      tag: "tr",
      getAttrs: (t) => t instanceof HTMLElement && t.querySelector("th") ? {} : !1
    }],
    toDOM() {
      return [
        "tr",
        { "data-is-header": !0 },
        0
      ];
    },
    parseMarkdown: {
      match: (t) => !!(t.type === "tableRow" && t.isHeader),
      runner: (t, e, n) => {
        let r = e.align, i = e.children.map((o, s) => ({
          ...o,
          align: r[s],
          isHeader: e.isHeader
        }));
        t.openNode(n), t.next(i), t.closeNode();
      }
    },
    toMarkdown: {
      match: (t) => t.type.name === "table_header_row",
      runner: (t, e) => {
        e.content.size !== 0 && (t.openNode("tableRow", void 0, { isHeader: !0 }), t.next(e.content), t.closeNode());
      }
    }
  }));
  q(Ss.node, {
    displayName: "NodeSchema<tableHeaderRow>",
    group: "Table"
  });
  q(Ss.ctx, {
    displayName: "NodeSchemaCtx<tableHeaderRow>",
    group: "Table"
  });
  var Hi = pe("table_row", () => ({
    ...Cs.table_row,
    disableDropCursor: !0,
    content: "(table_cell)*",
    parseMarkdown: {
      match: (t) => t.type === "tableRow",
      runner: (t, e, n) => {
        let r = e.align, i = e.children.map((o, s) => ({
          ...o,
          align: r[s]
        }));
        t.openNode(n), t.next(i), t.closeNode();
      }
    },
    toMarkdown: {
      match: (t) => t.type.name === "table_row",
      runner: (t, e) => {
        e.content.size !== 0 && (t.openNode("tableRow"), t.next(e.content), t.closeNode());
      }
    }
  }));
  q(Hi.node, {
    displayName: "NodeSchema<tableRow>",
    group: "Table"
  });
  q(Hi.ctx, {
    displayName: "NodeSchemaCtx<tableRow>",
    group: "Table"
  });
  var Ms = pe("table_cell", () => ({
    ...Cs.table_cell,
    disableDropCursor: !0,
    parseMarkdown: {
      match: (t) => t.type === "tableCell" && !t.isHeader,
      runner: (t, e, n) => {
        let r = e.align;
        t.openNode(n, { alignment: r }).openNode(t.schema.nodes.paragraph).next(e.children).closeNode().closeNode();
      }
    },
    toMarkdown: {
      match: (t) => t.type.name === "table_cell",
      runner: (t, e) => {
        t.openNode("tableCell"), Xk(t, e), t.closeNode();
      }
    }
  }));
  q(Ms.node, {
    displayName: "NodeSchema<tableCell>",
    group: "Table"
  });
  q(Ms.ctx, {
    displayName: "NodeSchemaCtx<tableCell>",
    group: "Table"
  });
  var ji = pe("table_header", () => ({
    ...Cs.table_header,
    disableDropCursor: !0,
    parseMarkdown: {
      match: (t) => t.type === "tableCell" && !!t.isHeader,
      runner: (t, e, n) => {
        let r = e.align;
        t.openNode(n, { alignment: r }), t.openNode(t.schema.nodes.paragraph), t.next(e.children), t.closeNode(), t.closeNode();
      }
    },
    toMarkdown: {
      match: (t) => t.type.name === "table_header",
      runner: (t, e) => {
        t.openNode("tableCell"), Xk(t, e), t.closeNode();
      }
    }
  }));
  q(ji.node, {
    displayName: "NodeSchema<tableHeader>",
    group: "Table"
  });
  q(ji.ctx, {
    displayName: "NodeSchemaCtx<tableHeader>",
    group: "Table"
  });
  function Zk(t, e = 3, n = 3) {
    let r = Array(n).fill(0).map(() => Ms.type(t).createAndFill()), i = Array(n).fill(0).map(() => ji.type(t).createAndFill()), o = Array(e).fill(0).map((s, l) => l === 0 ? Ss.type(t).create(null, i) : Hi.type(t).create(null, r));
    return cn.type(t).create(null, o);
  }
  function ex(t) {
    return (e, n) => (r) => {
      n = n ?? r.selection.from;
      let i = r.doc.resolve(n), o = Em((a) => a.type.name === "table")(i), s = o ? {
        node: o.node,
        from: o.start
      } : void 0, l = t === "row";
      if (s) {
        let a = re.get(s.node);
        if (e >= 0 && e < (l ? a.height : a.width)) {
          let u = a.positionAt(l ? e : a.height - 1, l ? a.width - 1 : e, s.node), c = r.doc.resolve(s.from + u), f = l ? se.rowSelection : se.colSelection, h = a.positionAt(l ? e : 0, l ? 0 : e, s.node), p = r.doc.resolve(s.from + h);
          return zu(r.setSelection(f(c, p)));
        }
      }
      return r;
    };
  }
  var LI = ex("row"), zI = ex("col");
  function tx(t, e, { map: n, tableStart: r, table: i }, o) {
    let s = Array(o).fill(0).reduce((a, u, c) => a + i.child(c).nodeSize, r), l = Array(n.width).fill(0).map((a, u) => {
      let c = i.nodeAt(n.map[u]);
      return Ms.type(t).createAndFill({ alignment: c?.attrs.alignment });
    });
    return e.insert(s, Hi.type(t).create(null, l)), e;
  }
  function BI(t) {
    let e = $i(t.$from);
    if (!e) return;
    let n = re.get(e.node);
    return n.cellsInRect({
      left: 0,
      right: n.width,
      top: 0,
      bottom: n.height
    }).map((r) => {
      let i = e.node.nodeAt(r), o = r + e.start;
      return {
        pos: o,
        start: o + 1,
        node: i
      };
    });
  }
  function FI(t) {
    let e = BI(t.selection);
    if (e && e[0]) {
      let n = t.doc.resolve(e[0].pos), r = e[e.length - 1];
      if (r) {
        let i = t.doc.resolve(r.pos);
        return zu(t.setSelection(new se(i, n)));
      }
    }
    return t;
  }
  var Gf = W("GoToPrevTableCell", () => () => mf(-1));
  q(Gf, {
    displayName: "Command<goToPrevTableCellCommand>",
    group: "Table"
  });
  var Qf = W("GoToNextTableCell", () => () => mf(1));
  q(Qf, {
    displayName: "Command<goToNextTableCellCommand>",
    group: "Table"
  });
  var Yf = W("ExitTable", (t) => () => (e, n) => {
    if (!st(e)) return !1;
    let { $head: r } = e.selection, i = Am(r, cn.type(t));
    if (!i) return !1;
    let { to: o } = i, s = e.tr.replaceWith(o, o, Nt.type(t).createAndFill());
    return s.setSelection(_.near(s.doc.resolve(o), 1)).scrollIntoView(), n?.(s), !0;
  });
  q(Yf, {
    displayName: "Command<breakTableCommand>",
    group: "Table"
  });
  var nx = W("InsertTable", (t) => ({ row: e, col: n } = {}) => (r, i) => {
    let { selection: o, tr: s } = r, { from: l } = o, a = Zk(t, e, n), u = s.replaceSelectionWith(a), c = _.findFrom(u.doc.resolve(l), 1, !0);
    return c && u.setSelection(c), i?.(u), !0;
  });
  q(nx, {
    displayName: "Command<insertTableCommand>",
    group: "Table"
  });
  var rx = W("MoveRow", () => ({ from: t, to: e, pos: n } = {}) => Mk({
    from: t ?? 0,
    to: e ?? 0,
    pos: n
  }));
  q(rx, {
    displayName: "Command<moveRowCommand>",
    group: "Table"
  });
  var ix = W("MoveCol", () => ({ from: t, to: e, pos: n } = {}) => Nk({
    from: t ?? 0,
    to: e ?? 0,
    pos: n
  }));
  q(ix, {
    displayName: "Command<moveColCommand>",
    group: "Table"
  });
  var ox = W("SelectRow", () => (t = { index: 0 }) => (e, n) => {
    let { tr: r } = e;
    return !!n?.(LI(t.index, t.pos)(r));
  });
  q(ox, {
    displayName: "Command<selectRowCommand>",
    group: "Table"
  });
  var sx = W("SelectCol", () => (t = { index: 0 }) => (e, n) => {
    let { tr: r } = e;
    return !!n?.(zI(t.index, t.pos)(r));
  });
  q(sx, {
    displayName: "Command<selectColCommand>",
    group: "Table"
  });
  var lx = W("SelectTable", () => () => (t, e) => {
    let { tr: n } = t;
    return !!e?.(FI(n));
  });
  q(lx, {
    displayName: "Command<selectTableCommand>",
    group: "Table"
  });
  var ax = W("DeleteSelectedCells", () => () => (t, e) => {
    let { selection: n } = t;
    if (!(n instanceof se)) return !1;
    let r = n.isRowSelection(), i = n.isColSelection();
    return r && i ? Sk(t, e) : i ? bk(t, e) : wk(t, e);
  });
  q(ax, {
    displayName: "Command<deleteSelectedCellsCommand>",
    group: "Table"
  });
  var ux = W("AddColBefore", () => () => kk);
  q(ux, {
    displayName: "Command<addColBeforeCommand>",
    group: "Table"
  });
  var cx = W("AddColAfter", () => () => xk);
  q(cx, {
    displayName: "Command<addColAfterCommand>",
    group: "Table"
  });
  var fx = W("AddRowBefore", (t) => () => (e, n) => {
    if (!st(e)) return !1;
    if (n) {
      let r = an(e);
      n(tx(t, e.tr, r, r.top));
    }
    return !0;
  });
  q(fx, {
    displayName: "Command<addRowBeforeCommand>",
    group: "Table"
  });
  var hx = W("AddRowAfter", (t) => () => (e, n) => {
    if (!st(e)) return !1;
    if (n) {
      let r = an(e);
      n(tx(t, e.tr, r, r.bottom));
    }
    return !0;
  });
  q(hx, {
    displayName: "Command<addRowAfterCommand>",
    group: "Table"
  });
  var px = W("SetAlign", () => (t = "left") => Ck("alignment", t));
  q(px, {
    displayName: "Command<setAlignCommand>",
    group: "Table"
  });
  var dx = De((t) => new we(/^\|(?<col>\d+)[xX](?<row>\d+)\|\s$/, (e, n, r, i) => {
    let o = e.doc.resolve(r);
    if (!o.node(-1).canReplaceWith(o.index(-1), o.indexAfter(-1), cn.type(t))) return null;
    let s = Zk(t, Math.max(Number(n.groups?.row ?? 0), 2), Number(n.groups?.col)), l = e.tr.replaceRangeWith(r, i, s);
    return l.setSelection(j.create(l.doc, r + 3)).scrollIntoView();
  }));
  q(dx, {
    displayName: "InputRule<insertTableInputRule>",
    group: "Table"
  });
  var mx = ky((t) => ({ run: (e, n, r) => {
    if (r) return e;
    function i(u) {
      let c = u.childCount, f = u.lastChild?.childCount ?? 0;
      if (c === 0 || f === 0) return Nt.type(t).create();
      let h = u.firstChild;
      if (!(f > 0 && h && h.childCount === 0)) return u;
      if (c >= 3) {
        let y = u.child(1), g = [];
        for (let T = 0; T < y.childCount; T++) {
          let R = y.child(T);
          g.push(ji.type(t).create(R.attrs, R.content, R.marks));
        }
        let M = h.type.create(h.attrs, g), w = [];
        for (let T = 2; T < c; T++) w.push(u.child(T));
        return u.type.create(u.attrs, [M, ...w]);
      }
      let p = Array(f).fill(0).map(() => ji.type(t).createAndFill()), d = new E(A.from(p), 0, 0), m = h.replace(0, 0, d);
      return u.replace(0, h.nodeSize, new E(A.from(m), 0, 0));
    }
    function o(u) {
      let c = Hi.type(t), f = [], h = [], p = !1;
      function d() {
        if (h.length === 0) return;
        let m = Ss.type(t).createAndFill(), y = cn.type(t).create(null, [m, ...h]);
        f.push(i(y)), h = [];
      }
      return u.forEach((m) => {
        m.type === c ? (p = !0, h.push(m)) : (d(), f.push(m));
      }), d(), p ? A.from(f) : u;
    }
    function s(u) {
      let c = o(u), f = c !== u, h = [];
      return c.forEach((p) => {
        if (p.type === cn.type(t)) {
          let d = i(p);
          d !== p && (f = !0), h.push(d);
        } else if (p.childCount > 0) {
          let d = s(p.content);
          d !== p.content ? (f = !0, h.push(p.copy(d))) : h.push(p);
        } else h.push(p);
      }), f ? A.from(h) : u;
    }
    function l(u) {
      let c = [], f = [];
      u.forEach((h) => f.push(h));
      for (let h = 0; h < f.length; h++) {
        let p = f[h], d = f[h + 1];
        p.type === Nt.type(t) && p.content.size === 0 && d && d.type === cn.type(t) || c.push(p);
      }
      return c.length < f.length ? A.from(c) : u;
    }
    let a = s(e.content);
    return a = l(a), new E(A.from(a), e.openStart, e.openEnd);
  } }));
  q(mx, {
    displayName: "PasteRule<table>",
    group: "Table"
  });
  var Xf = Ie("tableKeymap", {
    NextCell: {
      priority: 100,
      shortcuts: ["Mod-]", "Tab"],
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Qf.key);
      }
    },
    PrevCell: {
      shortcuts: ["Mod-[", "Shift-Tab"],
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Gf.key);
      }
    },
    ExitTable: {
      shortcuts: ["Mod-Enter", "Enter"],
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(Yf.key);
      }
    }
  });
  q(Xf.ctx, {
    displayName: "KeymapCtx<table>",
    group: "Table"
  });
  q(Xf.shortcuts, {
    displayName: "Keymap<table>",
    group: "Table"
  });
  var qf = "footnote_definition", Qk = "footnoteDefinition", Zf = pe("footnote_definition", () => ({
    group: "block",
    content: "block+",
    defining: !0,
    attrs: { label: {
      default: "",
      validate: "string"
    } },
    parseDOM: [{
      tag: `dl[data-type="${qf}"]`,
      getAttrs: (t) => {
        if (!(t instanceof HTMLElement)) throw et(t);
        return { label: t.dataset.label };
      },
      contentElement: "dd"
    }],
    toDOM: (t) => {
      let e = t.attrs.label;
      return [
        "dl",
        {
          "data-label": e,
          "data-type": qf
        },
        ["dt", e],
        ["dd", 0]
      ];
    },
    parseMarkdown: {
      match: ({ type: t }) => t === Qk,
      runner: (t, e, n) => {
        t.openNode(n, { label: e.label }).next(e.children).closeNode();
      }
    },
    toMarkdown: {
      match: (t) => t.type.name === qf,
      runner: (t, e) => {
        t.openNode(Qk, void 0, {
          label: e.attrs.label,
          identifier: e.attrs.label
        }).next(e.content).closeNode();
      }
    }
  }));
  q(Zf.ctx, {
    displayName: "NodeSchemaCtx<footnodeDef>",
    group: "footnote"
  });
  q(Zf.node, {
    displayName: "NodeSchema<footnodeDef>",
    group: "footnote"
  });
  var Kf = "footnote_reference", eh = pe("footnote_reference", () => ({
    group: "inline",
    inline: !0,
    atom: !0,
    attrs: { label: {
      default: "",
      validate: "string"
    } },
    parseDOM: [{
      tag: `sup[data-type="${Kf}"]`,
      getAttrs: (t) => {
        if (!(t instanceof HTMLElement)) throw et(t);
        return { label: t.dataset.label };
      }
    }],
    toDOM: (t) => {
      let e = t.attrs.label;
      return [
        "sup",
        {
          "data-label": e,
          "data-type": Kf
        },
        e
      ];
    },
    parseMarkdown: {
      match: ({ type: t }) => t === "footnoteReference",
      runner: (t, e, n) => {
        t.addNode(n, { label: e.label });
      }
    },
    toMarkdown: {
      match: (t) => t.type.name === Kf,
      runner: (t, e) => {
        t.addNode("footnoteReference", void 0, void 0, {
          label: e.attrs.label,
          identifier: e.attrs.label
        });
      }
    }
  }));
  q(eh.ctx, {
    displayName: "NodeSchemaCtx<footnodeRef>",
    group: "footnote"
  });
  q(eh.node, {
    displayName: "NodeSchema<footnodeRef>",
    group: "footnote"
  });
  var th = Pt.extendSchema((t) => (e) => {
    let n = t(e);
    return {
      ...n,
      attrs: {
        ...n.attrs,
        checked: {
          default: null,
          validate: "boolean|null"
        }
      },
      parseDOM: [{
        tag: 'li[data-item-type="task"]',
        getAttrs: (r) => {
          if (!(r instanceof HTMLElement)) throw et(r);
          return {
            label: r.dataset.label,
            listType: r.dataset.listType,
            spread: r.dataset.spread === "true",
            checked: r.dataset.checked ? r.dataset.checked === "true" : null
          };
        }
      }, ...n?.parseDOM || []],
      toDOM: (r) => n.toDOM && r.attrs.checked == null ? n.toDOM(r) : [
        "li",
        {
          "data-item-type": "task",
          "data-label": r.attrs.label,
          "data-list-type": r.attrs.listType,
          "data-spread": r.attrs.spread,
          "data-checked": r.attrs.checked
        },
        0
      ],
      parseMarkdown: {
        match: ({ type: r }) => r === "listItem",
        runner: (r, i, o) => {
          if (i.checked == null) {
            n.parseMarkdown.runner(r, i, o);
            return;
          }
          let s = i.label != null ? `${i.label}.` : "\u2022", l = i.checked != null ? !!i.checked : null, a = i.label != null ? "ordered" : "bullet", u = i.spread ?? !0;
          r.openNode(o, {
            label: s,
            listType: a,
            spread: u,
            checked: l
          }), r.next(i.children), r.closeNode();
        }
      },
      toMarkdown: {
        match: (r) => r.type.name === "list_item",
        runner: (r, i) => {
          if (i.attrs.checked == null) {
            n.toMarkdown.runner(r, i);
            return;
          }
          let o = i.attrs.label, s = i.attrs.listType, l = i.attrs.spread, a = i.attrs.checked;
          r.openNode("listItem", void 0, {
            label: o,
            listType: s,
            spread: l,
            checked: a
          }), r.next(i.content), r.closeNode();
        }
      }
    };
  });
  q(th.node, {
    displayName: "NodeSchema<taskListItem>",
    group: "ListItem"
  });
  q(th.ctx, {
    displayName: "NodeSchemaCtx<taskListItem>",
    group: "ListItem"
  });
  var gx = De(() => new we(/^\[(?<checked>\s|x)\]\s$/, (t, e, n, r) => {
    let i = t.doc.resolve(n), o = 0, s = i.node(o);
    for (; s && s.type.name !== "list_item"; )
      o--, s = i.node(o);
    if (!s || s.attrs.checked != null) return null;
    let l = e.groups?.checked === "x", a = i.before(o), u = t.tr;
    return u.deleteRange(n, r).setNodeMarkup(a, void 0, {
      ...s.attrs,
      checked: l
    }), u;
  }));
  q(gx, {
    displayName: "InputRule<wrapInTaskListInputRule>",
    group: "ListItem"
  });
  var _I = [Uf, Xf].flat(), $I = [dx, gx], VI = [Yk], jI = [mx], yx = ke(() => Ok);
  q(yx, {
    displayName: "Prose<autoInsertSpanPlugin>",
    group: "Prose"
  });
  var HI = ke(() => Tk({}));
  q(HI, {
    displayName: "Prose<columnResizingPlugin>",
    group: "Prose"
  });
  var kx = ke(() => vk({ allowTableNodeSelection: !0 }));
  q(kx, {
    displayName: "Prose<tableEditingPlugin>",
    group: "Prose"
  });
  var nh = sn("remarkGFM", () => ca);
  q(nh.plugin, {
    displayName: "Remark<remarkGFMPlugin>",
    group: "Remark"
  });
  q(nh.options, {
    displayName: "RemarkConfig<remarkGFMPlugin>",
    group: "Remark"
  });
  var WI = new ne("MILKDOWN_KEEP_TABLE_ALIGN_PLUGIN");
  function qI(t, e) {
    let n = 0;
    return e.forEach((r, i, o) => {
      r === t && (n = o);
    }), n;
  }
  function KI(t, e) {
    let n = t.content.findDiffStart(e.content);
    if (n == null) return null;
    let r = t.content.findDiffEnd(e.content);
    return r ? {
      from: n,
      to: Math.max(r.b, n)
    } : null;
  }
  var xx = ke(() => new te({
    key: WI,
    appendTransaction: (t, e, n) => {
      if (e.doc === n.doc) return;
      let r = KI(e.doc, n.doc);
      if (!r) return;
      let i, o = (s, l) => {
        if (s.type.name !== "table_cell") return;
        let a = n.doc.resolve(l), u = a.node(a.depth), c = a.node(a.depth - 1).firstChild;
        if (!c) return;
        let f = qI(s, u), h = c.maybeChild(f);
        if (!h) return;
        let p = h.attrs.alignment;
        p !== s.attrs.alignment && (i || (i = n.tr), i.setNodeMarkup(l, void 0, {
          ...s.attrs,
          alignment: p
        }));
      };
      return n.doc.nodesBetween(r.from, r.to, (s, l) => s.type.name !== "table" ? !0 : (n.doc.nodesBetween(l, l + s.nodeSize, o), !1)), i;
    }
  }));
  q(xx, {
    displayName: "Prose<keepTableAlignPlugin>",
    group: "Prose"
  });
  var JI = [
    xx,
    yx,
    nh,
    kx
  ].flat(), UI = [
    th,
    cn,
    Ss,
    Hi,
    ji,
    Ms,
    Zf,
    eh,
    Jf,
    bs
  ].flat(), GI = [
    Qf,
    Gf,
    Yf,
    nx,
    rx,
    ix,
    ox,
    sx,
    lx,
    ax,
    fx,
    hx,
    ux,
    cx,
    px,
    ws
  ], bx = [
    UI,
    $I,
    jI,
    VI,
    _I,
    GI,
    JI
  ].flat();

  // node_modules/rope-sequence/dist/index.js
  var fa = 200, Te = function() {
  };
  Te.prototype.append = function(e) {
    return e.length ? (e = Te.from(e), !this.length && e || e.length < fa && this.leafAppend(e) || this.length < fa && e.leafPrepend(this) || this.appendInner(e)) : this;
  };
  Te.prototype.prepend = function(e) {
    return e.length ? Te.from(e).append(this) : this;
  };
  Te.prototype.appendInner = function(e) {
    return new QI(this, e);
  };
  Te.prototype.slice = function(e, n) {
    return e === void 0 && (e = 0), n === void 0 && (n = this.length), e >= n ? Te.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, n));
  };
  Te.prototype.get = function(e) {
    if (!(e < 0 || e >= this.length))
      return this.getInner(e);
  };
  Te.prototype.forEach = function(e, n, r) {
    n === void 0 && (n = 0), r === void 0 && (r = this.length), n <= r ? this.forEachInner(e, n, r, 0) : this.forEachInvertedInner(e, n, r, 0);
  };
  Te.prototype.map = function(e, n, r) {
    n === void 0 && (n = 0), r === void 0 && (r = this.length);
    var i = [];
    return this.forEach(function(o, s) {
      return i.push(e(o, s));
    }, n, r), i;
  };
  Te.from = function(e) {
    return e instanceof Te ? e : e && e.length ? new wx(e) : Te.empty;
  };
  var wx = /* @__PURE__ */ (function(t) {
    function e(r) {
      t.call(this), this.values = r;
    }
    t && (e.__proto__ = t), e.prototype = Object.create(t && t.prototype), e.prototype.constructor = e;
    var n = { length: { configurable: !0 }, depth: { configurable: !0 } };
    return e.prototype.flatten = function() {
      return this.values;
    }, e.prototype.sliceInner = function(i, o) {
      return i == 0 && o == this.length ? this : new e(this.values.slice(i, o));
    }, e.prototype.getInner = function(i) {
      return this.values[i];
    }, e.prototype.forEachInner = function(i, o, s, l) {
      for (var a = o; a < s; a++)
        if (i(this.values[a], l + a) === !1)
          return !1;
    }, e.prototype.forEachInvertedInner = function(i, o, s, l) {
      for (var a = o - 1; a >= s; a--)
        if (i(this.values[a], l + a) === !1)
          return !1;
    }, e.prototype.leafAppend = function(i) {
      if (this.length + i.length <= fa)
        return new e(this.values.concat(i.flatten()));
    }, e.prototype.leafPrepend = function(i) {
      if (this.length + i.length <= fa)
        return new e(i.flatten().concat(this.values));
    }, n.length.get = function() {
      return this.values.length;
    }, n.depth.get = function() {
      return 0;
    }, Object.defineProperties(e.prototype, n), e;
  })(Te);
  Te.empty = new wx([]);
  var QI = /* @__PURE__ */ (function(t) {
    function e(n, r) {
      t.call(this), this.left = n, this.right = r, this.length = n.length + r.length, this.depth = Math.max(n.depth, r.depth) + 1;
    }
    return t && (e.__proto__ = t), e.prototype = Object.create(t && t.prototype), e.prototype.constructor = e, e.prototype.flatten = function() {
      return this.left.flatten().concat(this.right.flatten());
    }, e.prototype.getInner = function(r) {
      return r < this.left.length ? this.left.get(r) : this.right.get(r - this.left.length);
    }, e.prototype.forEachInner = function(r, i, o, s) {
      var l = this.left.length;
      if (i < l && this.left.forEachInner(r, i, Math.min(o, l), s) === !1 || o > l && this.right.forEachInner(r, Math.max(i - l, 0), Math.min(this.length, o) - l, s + l) === !1)
        return !1;
    }, e.prototype.forEachInvertedInner = function(r, i, o, s) {
      var l = this.left.length;
      if (i > l && this.right.forEachInvertedInner(r, i - l, Math.max(o, l) - l, s + l) === !1 || o < l && this.left.forEachInvertedInner(r, Math.min(i, l), o, s) === !1)
        return !1;
    }, e.prototype.sliceInner = function(r, i) {
      if (r == 0 && i == this.length)
        return this;
      var o = this.left.length;
      return i <= o ? this.left.slice(r, i) : r >= o ? this.right.slice(r - o, i - o) : this.left.slice(r, o).append(this.right.slice(0, i - o));
    }, e.prototype.leafAppend = function(r) {
      var i = this.right.leafAppend(r);
      if (i)
        return new e(this.left, i);
    }, e.prototype.leafPrepend = function(r) {
      var i = this.left.leafPrepend(r);
      if (i)
        return new e(i, this.right);
    }, e.prototype.appendInner = function(r) {
      return this.left.depth >= Math.max(this.right.depth, r.depth) + 1 ? new e(this.left, new e(this.right, r)) : new e(this, r);
    }, e;
  })(Te), rh = Te;

  // node_modules/prosemirror-history/dist/index.js
  var YI = 500, Sr = class t {
    constructor(e, n) {
      this.items = e, this.eventCount = n;
    }
    // Pop the latest event off the branch's history and apply it
    // to a document transform.
    popEvent(e, n) {
      if (this.eventCount == 0)
        return null;
      let r = this.items.length;
      for (; ; r--)
        if (this.items.get(r - 1).selection) {
          --r;
          break;
        }
      let i, o;
      n && (i = this.remapping(r, this.items.length), o = i.maps.length);
      let s = e.tr, l, a, u = [], c = [];
      return this.items.forEach((f, h) => {
        if (!f.step) {
          i || (i = this.remapping(r, h + 1), o = i.maps.length), o--, c.push(f);
          return;
        }
        if (i) {
          c.push(new zt(f.map));
          let p = f.step.map(i.slice(o)), d;
          p && s.maybeStep(p).doc && (d = s.mapping.maps[s.mapping.maps.length - 1], u.push(new zt(d, void 0, void 0, u.length + c.length))), o--, d && i.appendMap(d, o);
        } else
          s.maybeStep(f.step);
        if (f.selection)
          return l = i ? f.selection.map(i.slice(o)) : f.selection, a = new t(this.items.slice(0, r).append(c.reverse().concat(u)), this.eventCount - 1), !1;
      }, this.items.length, 0), { remaining: a, transform: s, selection: l };
    }
    // Create a new branch with the given transform added.
    addTransform(e, n, r, i) {
      let o = [], s = this.eventCount, l = this.items, a = !i && l.length ? l.get(l.length - 1) : null;
      for (let c = 0; c < e.steps.length; c++) {
        let f = e.steps[c].invert(e.docs[c]), h = new zt(e.mapping.maps[c], f, n), p;
        (p = a && a.merge(h)) && (h = p, c ? o.pop() : l = l.slice(0, l.length - 1)), o.push(h), n && (s++, n = void 0), i || (a = h);
      }
      let u = s - r.depth;
      return u > ZI && (l = XI(l, u), s -= u), new t(l.append(o), s);
    }
    remapping(e, n) {
      let r = new No();
      return this.items.forEach((i, o) => {
        let s = i.mirrorOffset != null && o - i.mirrorOffset >= e ? r.maps.length - i.mirrorOffset : void 0;
        r.appendMap(i.map, s);
      }, e, n), r;
    }
    addMaps(e) {
      return this.eventCount == 0 ? this : new t(this.items.append(e.map((n) => new zt(n))), this.eventCount);
    }
    // When the collab module receives remote changes, the history has
    // to know about those, so that it can adjust the steps that were
    // rebased on top of the remote changes, and include the position
    // maps for the remote changes in its array of items.
    rebased(e, n) {
      if (!this.eventCount)
        return this;
      n = Math.min(this.items.length, n);
      let r = [], i = this.items.length - n, o = e.mapping, s = e.steps.length, l = this.eventCount;
      this.items.forEach((h) => {
        h.selection && l--;
      }, i);
      let a = n;
      this.items.forEach((h) => {
        let p = o.getMirror(--a);
        if (p == null)
          return;
        s = Math.min(s, p);
        let d = o.maps[p];
        if (h.step) {
          let m = e.steps[p].invert(e.docs[p]), y = h.selection && h.selection.map(o.slice(a + 1, p));
          y && l++, r.push(new zt(d, m, y));
        } else
          r.push(new zt(d));
      }, i);
      let u = [];
      for (let h = n; h < s; h++)
        u.push(new zt(o.maps[h]));
      let c = this.items.slice(0, i).append(u).append(r), f = new t(c, l);
      return f.emptyItemCount() > YI && (f = f.compress(this.items.length - r.length)), f;
    }
    emptyItemCount() {
      let e = 0;
      return this.items.forEach((n) => {
        n.step || e++;
      }), e;
    }
    // Compressing a branch means rewriting it to push the air (map-only
    // items) out. During collaboration, these naturally accumulate
    // because each remote change adds one. The `upto` argument is used
    // to ensure that only the items below a given level are compressed,
    // because `rebased` relies on a clean, untouched set of items in
    // order to associate old items with rebased steps.
    compress(e = this.items.length) {
      let n = this.remapping(0, e), r = n.maps.length, i = [], o = 0;
      return this.items.forEach((s, l) => {
        if (l >= e)
          i.push(s), s.selection && o++;
        else if (s.step) {
          let a = s.step.map(n.slice(r)), u = a && a.getMap();
          if (r--, u && n.appendMap(u, r), a) {
            let c = s.selection && s.selection.map(n.slice(r));
            c && o++;
            let f = new zt(u.invert(), a, c), h, p = i.length - 1;
            (h = i.length && i[p].merge(f)) ? i[p] = h : i.push(f);
          }
        } else s.map && r--;
      }, this.items.length, 0), new t(rh.from(i.reverse()), o);
    }
  };
  Sr.empty = new Sr(rh.empty, 0);
  function XI(t, e) {
    let n;
    return t.forEach((r, i) => {
      if (r.selection && e-- == 0)
        return n = i, !1;
    }), t.slice(n);
  }
  var zt = class t {
    constructor(e, n, r, i) {
      this.map = e, this.step = n, this.selection = r, this.mirrorOffset = i;
    }
    merge(e) {
      if (this.step && e.step && !e.selection) {
        let n = e.step.merge(this.step);
        if (n)
          return new t(n.getMap().invert(), n, this.selection);
      }
    }
  }, Bt = class {
    constructor(e, n, r, i, o) {
      this.done = e, this.undone = n, this.prevRanges = r, this.prevTime = i, this.prevComposition = o;
    }
  }, ZI = 20;
  function eT(t, e, n, r) {
    let i = n.getMeta(Cr), o;
    if (i)
      return i.historyState;
    n.getMeta(iT) && (t = new Bt(t.done, t.undone, null, 0, -1));
    let s = n.getMeta("appendedTransaction");
    if (n.steps.length == 0)
      return t;
    if (s && s.getMeta(Cr))
      return s.getMeta(Cr).redo ? new Bt(t.done.addTransform(n, void 0, r, ha(e)), t.undone, Cx(n.mapping.maps), t.prevTime, t.prevComposition) : new Bt(t.done, t.undone.addTransform(n, void 0, r, ha(e)), null, t.prevTime, t.prevComposition);
    if (n.getMeta("addToHistory") !== !1 && !(s && s.getMeta("addToHistory") === !1)) {
      let l = n.getMeta("composition"), a = t.prevTime == 0 || !s && t.prevComposition != l && (t.prevTime < (n.time || 0) - r.newGroupDelay || !tT(n, t.prevRanges)), u = s ? ih(t.prevRanges, n.mapping) : Cx(n.mapping.maps);
      return new Bt(t.done.addTransform(n, a ? e.selection.getBookmark() : void 0, r, ha(e)), Sr.empty, u, n.time, l ?? t.prevComposition);
    } else return (o = n.getMeta("rebased")) ? new Bt(t.done.rebased(n, o), t.undone.rebased(n, o), ih(t.prevRanges, n.mapping), t.prevTime, t.prevComposition) : new Bt(t.done.addMaps(n.mapping.maps), t.undone.addMaps(n.mapping.maps), ih(t.prevRanges, n.mapping), t.prevTime, t.prevComposition);
  }
  function tT(t, e) {
    if (!e)
      return !1;
    if (!t.docChanged)
      return !0;
    let n = !1;
    return t.mapping.maps[0].forEach((r, i) => {
      for (let o = 0; o < e.length; o += 2)
        r <= e[o + 1] && i >= e[o] && (n = !0);
    }), n;
  }
  function Cx(t) {
    let e = [];
    for (let n = t.length - 1; n >= 0 && e.length == 0; n--)
      t[n].forEach((r, i, o, s) => e.push(o, s));
    return e;
  }
  function ih(t, e) {
    if (!t)
      return null;
    let n = [];
    for (let r = 0; r < t.length; r += 2) {
      let i = e.map(t[r], 1), o = e.map(t[r + 1], -1);
      i <= o && n.push(i, o);
    }
    return n;
  }
  function nT(t, e) {
    for (let n = 0; n < e.steps.length; n++) {
      let r = e.mapping.maps[n], i = -1;
      if (r.forEach((o, s) => i = s), i < 0) {
        let o = e.steps[n];
        (o instanceof Gt || o instanceof Cn) && (i = o.to);
      }
      if (i > -1)
        return _.near(t.doc.resolve(i));
    }
    return t.selection;
  }
  function rT(t, e, n) {
    let r = ha(e), i = Cr.get(e).spec.config, o = (n ? t.undone : t.done).popEvent(e, r);
    if (!o)
      return null;
    let s = o.selection.resolve(o.transform.doc), l = (n ? t.done : t.undone).addTransform(o.transform, nT(e, o.transform).getBookmark(), i, r), a = new Bt(n ? l : o.remaining, n ? o.remaining : l, null, 0, -1);
    return o.transform.setSelection(s).setMeta(Cr, { redo: n, historyState: a });
  }
  var oh = !1, Sx = null;
  function ha(t) {
    let e = t.plugins;
    if (Sx != e) {
      oh = !1, Sx = e;
      for (let n = 0; n < e.length; n++)
        if (e[n].spec.historyPreserveItems) {
          oh = !0;
          break;
        }
    }
    return oh;
  }
  var Cr = new ne("history"), iT = new ne("closeHistory");
  function Mx(t = {}) {
    return t = {
      depth: t.depth || 100,
      newGroupDelay: t.newGroupDelay || 500
    }, new te({
      key: Cr,
      state: {
        init() {
          return new Bt(Sr.empty, Sr.empty, null, 0, -1);
        },
        apply(e, n, r) {
          return eT(n, r, e, t);
        }
      },
      config: t,
      props: {
        handleDOMEvents: {
          beforeinput(e, n) {
            let r = n.inputType, i = r == "historyUndo" ? sh : r == "historyRedo" ? lh : null;
            return !i || !e.editable ? !1 : (n.preventDefault(), i(e.state, e.dispatch));
          }
        }
      }
    });
  }
  function pa(t, e) {
    return (n, r) => {
      let i = Cr.getState(n);
      if (!i || (t ? i.undone : i.done).eventCount == 0)
        return !1;
      if (r) {
        let o = rT(i, n, t);
        o && r(e ? o.scrollIntoView() : o);
      }
      return !0;
    };
  }
  var sh = pa(!1, !0), lh = pa(!0, !0), YF = pa(!1, !1), XF = pa(!0, !1);

  // node_modules/@milkdown/plugin-history/lib/index.js
  function Wi(t, e) {
    return Object.assign(t, { meta: {
      package: "@milkdown/plugin-history",
      ...e
    } }), t;
  }
  var ah = W("Undo", () => () => sh);
  Wi(ah, { displayName: "Command<undo>" });
  var uh = W("Redo", () => () => lh);
  Wi(uh, { displayName: "Command<redo>" });
  var ch = Ge({}, "historyProviderConfig");
  Wi(ch, { displayName: "Ctx<historyProviderConfig>" });
  var Nx = ke((t) => Mx(t.get(ch.key)));
  Wi(Nx, { displayName: "Ctx<historyProviderPlugin>" });
  var fh = Ie("historyKeymap", {
    Undo: {
      shortcuts: "Mod-z",
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(ah.key);
      }
    },
    Redo: {
      shortcuts: ["Mod-y", "Shift-Mod-z"],
      command: (t) => {
        let e = t.get(ee);
        return () => e.call(uh.key);
      }
    }
  });
  Wi(fh.ctx, { displayName: "KeymapCtx<history>" });
  Wi(fh.shortcuts, { displayName: "Keymap<history>" });
  var Ix = [
    ch,
    Nx,
    fh,
    ah,
    uh
  ].flat();

  // node_modules/lodash-es/_freeGlobal.js
  var oT = typeof global == "object" && global && global.Object === Object && global, Tx = oT;

  // node_modules/lodash-es/_root.js
  var sT = typeof self == "object" && self && self.Object === Object && self, lT = Tx || sT || Function("return this")(), da = lT;

  // node_modules/lodash-es/_Symbol.js
  var aT = da.Symbol, qi = aT;

  // node_modules/lodash-es/_getRawTag.js
  var Ax = Object.prototype, uT = Ax.hasOwnProperty, cT = Ax.toString, Ns = qi ? qi.toStringTag : void 0;
  function fT(t) {
    var e = uT.call(t, Ns), n = t[Ns];
    try {
      t[Ns] = void 0;
      var r = !0;
    } catch {
    }
    var i = cT.call(t);
    return r && (e ? t[Ns] = n : delete t[Ns]), i;
  }
  var vx = fT;

  // node_modules/lodash-es/_objectToString.js
  var hT = Object.prototype, pT = hT.toString;
  function dT(t) {
    return pT.call(t);
  }
  var Ex = dT;

  // node_modules/lodash-es/_baseGetTag.js
  var mT = "[object Null]", gT = "[object Undefined]", Ox = qi ? qi.toStringTag : void 0;
  function yT(t) {
    return t == null ? t === void 0 ? gT : mT : Ox && Ox in Object(t) ? vx(t) : Ex(t);
  }
  var Rx = yT;

  // node_modules/lodash-es/isObjectLike.js
  function kT(t) {
    return t != null && typeof t == "object";
  }
  var Dx = kT;

  // node_modules/lodash-es/isSymbol.js
  var xT = "[object Symbol]";
  function bT(t) {
    return typeof t == "symbol" || Dx(t) && Rx(t) == xT;
  }
  var Px = bT;

  // node_modules/lodash-es/_trimmedEndIndex.js
  var wT = /\s/;
  function CT(t) {
    for (var e = t.length; e-- && wT.test(t.charAt(e)); )
      ;
    return e;
  }
  var Lx = CT;

  // node_modules/lodash-es/_baseTrim.js
  var ST = /^\s+/;
  function MT(t) {
    return t && t.slice(0, Lx(t) + 1).replace(ST, "");
  }
  var zx = MT;

  // node_modules/lodash-es/isObject.js
  function NT(t) {
    var e = typeof t;
    return t != null && (e == "object" || e == "function");
  }
  var Is = NT;

  // node_modules/lodash-es/toNumber.js
  var Bx = NaN, IT = /^[-+]0x[0-9a-f]+$/i, TT = /^0b[01]+$/i, AT = /^0o[0-7]+$/i, vT = parseInt;
  function ET(t) {
    if (typeof t == "number")
      return t;
    if (Px(t))
      return Bx;
    if (Is(t)) {
      var e = typeof t.valueOf == "function" ? t.valueOf() : t;
      t = Is(e) ? e + "" : e;
    }
    if (typeof t != "string")
      return t === 0 ? t : +t;
    t = zx(t);
    var n = TT.test(t);
    return n || AT.test(t) ? vT(t.slice(2), n ? 2 : 8) : IT.test(t) ? Bx : +t;
  }
  var hh = ET;

  // node_modules/lodash-es/now.js
  var OT = function() {
    return da.Date.now();
  }, ma = OT;

  // node_modules/lodash-es/debounce.js
  var RT = "Expected a function", DT = Math.max, PT = Math.min;
  function LT(t, e, n) {
    var r, i, o, s, l, a, u = 0, c = !1, f = !1, h = !0;
    if (typeof t != "function")
      throw new TypeError(RT);
    e = hh(e) || 0, Is(n) && (c = !!n.leading, f = "maxWait" in n, o = f ? DT(hh(n.maxWait) || 0, e) : o, h = "trailing" in n ? !!n.trailing : h);
    function p(C) {
      var L = r, P = i;
      return r = i = void 0, u = C, s = t.apply(P, L), s;
    }
    function d(C) {
      return u = C, l = setTimeout(g, e), c ? p(C) : s;
    }
    function m(C) {
      var L = C - a, P = C - u, K = e - L;
      return f ? PT(K, o - P) : K;
    }
    function y(C) {
      var L = C - a, P = C - u;
      return a === void 0 || L >= e || L < 0 || f && P >= o;
    }
    function g() {
      var C = ma();
      if (y(C))
        return M(C);
      l = setTimeout(g, m(C));
    }
    function M(C) {
      return l = void 0, h && r ? p(C) : (r = i = void 0, s);
    }
    function w() {
      l !== void 0 && clearTimeout(l), u = 0, r = a = i = l = void 0;
    }
    function T() {
      return l === void 0 ? s : M(ma());
    }
    function R() {
      var C = ma(), L = y(C);
      if (r = arguments, i = this, a = C, L) {
        if (l === void 0)
          return d(a);
        if (f)
          return clearTimeout(l), l = setTimeout(g, e), p(a);
      }
      return l === void 0 && (l = setTimeout(g, e)), s;
    }
    return R.cancel = w, R.flush = T, R;
  }
  var ph = LT;

  // node_modules/lodash-es/lodash.js
  /**
   * @license
   * Lodash (Custom Build) <https://lodash.com/>
   * Build: `lodash modularize exports="es" --repo lodash/lodash#4.18.1 -o ./`
   * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
   * Released under MIT license <https://lodash.com/license>
   * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
   * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
   */

  // node_modules/@milkdown/plugin-listener/lib/index.js
  var Fx = class {
    constructor() {
      this.beforeMountedListeners = [], this.mountedListeners = [], this.updatedListeners = [], this.selectionUpdatedListeners = [], this.markdownUpdatedListeners = [], this.blurListeners = [], this.focusListeners = [], this.destroyListeners = [], this.beforeMount = (t) => (this.beforeMountedListeners.push(t), this), this.mounted = (t) => (this.mountedListeners.push(t), this), this.updated = (t) => (this.updatedListeners.push(t), this);
    }
    get listeners() {
      return {
        beforeMount: this.beforeMountedListeners,
        mounted: this.mountedListeners,
        updated: this.updatedListeners,
        markdownUpdated: this.markdownUpdatedListeners,
        blur: this.blurListeners,
        focus: this.focusListeners,
        destroy: this.destroyListeners,
        selectionUpdated: this.selectionUpdatedListeners
      };
    }
    markdownUpdated(t) {
      return this.markdownUpdatedListeners.push(t), this;
    }
    blur(t) {
      return this.blurListeners.push(t), this;
    }
    focus(t) {
      return this.focusListeners.push(t), this;
    }
    destroy(t) {
      return this.destroyListeners.push(t), this;
    }
    selectionUpdated(t) {
      return this.selectionUpdatedListeners.push(t), this;
    }
  }, ga = Q(new Fx(), "listener"), zT = new ne("MILKDOWN_LISTENER"), dh = (t) => (t.inject(ga, new Fx()), async () => {
    await t.wait(rn);
    let { listeners: e } = t.get(ga);
    e.beforeMount.forEach((u) => u(t)), await t.wait(Ci);
    let n = t.get(St), r = null, i = null, o = null, s = null, l = ph(() => {
      if (!s) return;
      let { doc: u } = s;
      if (e.updated.length > 0 && r && !r.eq(u) && e.updated.forEach((c) => {
        c(t, u, r);
      }), e.markdownUpdated.length > 0 && r && !r.eq(u)) {
        let c = n(u);
        e.markdownUpdated.forEach((f) => {
          f(t, c, i);
        }), i = c;
      }
      r = u, s = null;
    }, 200), a = new te({
      key: zT,
      view: () => ({ destroy: () => {
        l.cancel(), e.destroy.forEach((u) => u(t));
      } }),
      props: { handleDOMEvents: {
        focus: () => (e.focus.forEach((u) => u(t)), !1),
        blur: () => (e.blur.forEach((u) => u(t)), !1)
      } },
      state: {
        init: (u, c) => {
          r = c.doc, i = n(c.doc);
        },
        apply: (u) => {
          let c = u.selection;
          (!o && c || o && !c.eq(o)) && (e.selectionUpdated.forEach((f) => {
            f(t, c, o);
          }), o = c), !(!(u.docChanged || u.storedMarksSet) || u.getMeta("addToHistory") === !1) && (s = u, l());
        }
      }
    });
    t.update(Mt, (u) => u.concat(a)), await t.wait(ns), e.mounted.forEach((u) => u(t));
  });
  dh.meta = {
    package: "@milkdown/plugin-listener",
    displayName: "Listener"
  };

  // node_modules/@milkdown/plugin-clipboard/lib/index.js
  function mh(t) {
    if (!t) return !1;
    if (Array.isArray(t))
      return t.length > 1 ? !1 : mh(t[0]);
    let e = t.content;
    return e ? mh(e) : t.type === "text";
  }
  function BT(t, e) {
    return Object.assign(t, { meta: {
      package: "@milkdown/plugin-clipboard",
      ...e
    } }), t;
  }
  function _x(t, e) {
    let n = wl(e);
    if (n)
      return t.dispatch(t.state.tr.replaceSelectionWith(n, !0)), !0;
    try {
      return t.dispatch(t.state.tr.replaceSelection(e)), !0;
    } catch {
      return !1;
    }
  }
  var gh = ke((t) => {
    let e = t.get(Ue);
    t.update(yr, (r) => ({
      ...r,
      editable: r.editable ?? (() => !0),
      transformPastedHTML: (i, o) => {
        let s = r.transformPastedHTML;
        return s && (i = s(i, o)), i.includes("docs-internal-guid") && (i = i.replace(/<b[^>]*id="docs-internal-guid[^"]*"[^>]*>([\s\S]*)<\/b>/, "$1"), i = i.replace(/<div[^>]*>(<table[\s\S]*?<\/table>)<\/div>/g, "$1")), i;
      }
    }));
    let n = new ne("MILKDOWN_CLIPBOARD");
    return new te({
      key: n,
      props: {
        handlePaste: (r, i, o) => {
          let s = t.get(Ct), l = r.props.editable?.(r.state), { clipboardData: a } = i;
          if (!l || !a || r.state.selection.$from.node().type.spec.code) return !1;
          let u = a.getData("text/plain"), c = a.getData("vscode-editor-data");
          if (c) {
            let d = JSON.parse(c)?.mode;
            if (u && d) {
              let { tr: m } = r.state, y = vm("code_block", e);
              return m.replaceSelectionWith(y.create({ language: d })).setSelection(j.near(m.doc.resolve(Math.max(0, m.selection.from - 2)))).insertText(u.replace(/\r\n?/g, `
`)), r.dispatch(m), !0;
            }
          }
          let f = a.getData("text/html");
          if (f.length === 0 && u.length === 0) return !1;
          if (f.length > 0 && o) return _x(r, o);
          let h = kt.fromSchema(e), p;
          if (f.length === 0) {
            let d = s(u);
            if (!d || typeof d == "string") return !1;
            p = xt.fromSchema(e).serializeFragment(d.content);
          } else {
            let d = document.createElement("template");
            d.innerHTML = f, p = d.content.cloneNode(!0), d.remove();
          }
          return _x(r, h.parseSlice(p));
        },
        clipboardTextSerializer: (r) => {
          let i = t.get(St);
          if (mh(r.content.toJSON())) return r.content.textBetween(0, r.content.size, `

`);
          let o = e.topNodeType.createAndFill(void 0, r.content);
          return o ? i(o) : "";
        }
      }
    });
  });
  BT(gh, { displayName: "Prose<clipboard>" });

  // node_modules/@milkdown/plugin-trailing/lib/index.js
  var yh = Ge({
    shouldAppend: (t) => !(!t || ["heading", "paragraph"].includes(t.type.name)),
    getNode: (t) => t.schema.nodes.paragraph.create()
  }, "trailingConfig");
  yh.meta = {
    package: "@milkdown/plugin-trailing",
    displayName: "Ctx<trailingConfig>"
  };
  var $x = ke((t) => {
    let e = new ne("MILKDOWN_TRAILING"), { shouldAppend: n, getNode: r } = t.get(yh.key), i = new te({
      key: e,
      state: {
        init: (o, s) => {
          let l = s.tr.doc.lastChild;
          return n(l, s);
        },
        apply: (o, s, l, a) => {
          if (!o.docChanged) return s;
          let u = o.doc.lastChild;
          return n(u, a);
        }
      },
      appendTransaction: (o, s, l) => {
        let { doc: a, tr: u } = l, c = r?.(l), f = i.getState(l), h = a.content.size;
        if (!(!f || !c))
          return u.insert(h, c);
      }
    });
    return i;
  });
  $x.meta = {
    package: "@milkdown/plugin-trailing",
    displayName: "Prose<trailing>"
  };
  var Vx = [yh, $x];
  return rb(FT);
})();
return MK;
};
