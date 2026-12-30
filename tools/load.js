/* Loads the browser data files in Node for tests. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const html = fs.existsSync(root + "/index.html") ? fs.readFileSync(root + "/index.html", "utf8") : "";
let files = [...html.matchAll(/<script src="((?:data|js)\/[^"]+)"/g)].map(m => m[1]).filter(f => !/app\.js|codeblue|boards\.js|handover/.test(f));
if (!files.length) files = ["data/index.js", ...fs.readdirSync(root + "/data").filter(f => /^[pdsc].?-/.test(f) || f === "revisions.js").map(f => "data/" + f), "js/calc.js", "js/dose.js"];
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
const src = files.map(f => fs.readFileSync(path.join(root, f), "utf8").replace(/^\s*"use strict";/m, "")).join("\n;\n") +
  "\n;__out={" + ["PATHWAYS", "SYSTEMS", "PATHWAY_CONTENT", "DRUGS", "DRUG_CONTENT", "SCORES", "SCORE_DEFS", "CALCULATORS", "CALC_GROUPS", "LIB_CALCS", "REVISIONS", "Dose", "BP", "BILI", "RESP", "EQUIP", "CORE_CALCS", "PICUCalc", "DOSING", "RESUS", "FIGURES", "LIMITS", "PATH_LIMITS", "DEPTH", "QTC", "GUIDE", "FLUIDS", "VENTWAVE", "ECGWAVE", "ARTWAVE", "HFWAVE", "CIRCWAVE", "PLEXWAVE", "CKRTWAVE", "PDWAVE", "ACSWAVE", "CAREWAVE", "SEDWAVE", "PNDWAVE", "NEWWAVE", "KEYWAVE", "PACEWAVE", "O2K", "PDK", "CKRTK", "PLEXK", "ECGN", "ARREST", "DRUGX", "DRUGX_SRC", "EVID", "CASES", "BRANDS", "BOARDK", "ATLAS", "FIGLINK", "RANGE", "VOL", "ABBR", "SYNO"].map(k => k + ":typeof " + k + "!=='undefined'?" + k + ":null").join(",") + "};";
vm.runInContext(src, ctx); module.exports = ctx.__out;
