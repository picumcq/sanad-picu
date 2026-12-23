"use strict";
/* Small helpers for chapters, drugs and calculators added in version 1.2. */
// c: {presentation, differentials, investigations, treatment, escalation, pitfalls, sources, extra:[[id,title,text]]}; d: {n,m,w,a}
function addPath(id, system, title, limits, c, d, more) {
  PATHWAYS.push(Object.assign({ id: id, system: system, star: false, title: title }, more || {}));
  PATHWAY_CONTENT[id] = c; PATH_LIMITS[id] = limits; DEPTH[id] = d;
}
function addCalc(c) { LIB_CALCS.push(c); }
function field(id, label, o) { return Object.assign({ id: id, label: label, step: "any" }, o || {}); }
function pick(id, label, options, def) { return { id: id, label: label, type: "select", options: options, def: def == null ? options[0][0] : def }; }
function r1(x, d) { var k = Math.pow(10, d == null ? 1 : d); return Math.round(x * k) / k; }
