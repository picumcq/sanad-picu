"use strict";
/* Shows a figure inside every chapter it helps, opened on the pattern that belongs to the chapter.
   One line per chapter: "figure" is the whole figure, "figure:pattern,pattern" only those patterns.
   Rule: the text and the treatment on the pattern must be right for the chapter. The VT pattern names amiodarone and procainamide, so it stays out of sodium channel blocker poisoning. */
var FIGLINK = (function () {
  var MAP = {
    // respiratory
    "bronchiolitis": "ox-deliver:oxbar,oxlit", "status-asthmaticus": "vent-exp:trap,exhold vent-fv:scoop,bd art-resp:paradox", "pards": "vent-mech:comp,si vent-pv:beak,window",
    "aspiration-pneumonitis": "nw-lung:lus2", "pulmonary-hemorrhage": "vent-mech:secr,comp", "vent-weaning": "vent-modes:psv", "vap": "nw-lung:lus2",
    // cardiovascular
    "undifferentiated-shock": "art-circ:dilate,constrict,empty,weak", "septic-shock": "art-circ:dilate,constrict", "cardiogenic-shock": "art-circ:weak ecg-heart:myo,alca", "svt": "ecg-narrow:sinus,svt,wpw,flutter,aet",
    "bradycardia-block": "ecg-slow:brady,wenck,mob2,chb", "cardiac-arrest": "ecg-wide:vf,asys art-heart:cpr", "post-rosc": "art-circ:weak,dilate", "duct-dependent": "art-heart:coarc", "kawasaki": "ecg-heart:myo art-circ:weak",
    "cardiac-tamponade": "ecg-heart:alt art-resp:paradox", "pulmonary-embolism": "nw-tamp:ivct", "hypertensive-emergency": "art-line:under,level art-heart:coarc", "wide-complex": "ecg-wide:vt,tdp,paf ecg-met:lqt", "endocarditis": "ecg-slow:av1 art-heart:runoff",
    // neurology, sedation
    "encephalopathy-coma": "icp", "meningitis": "icp kw-lp:lpt", "cerebral-salt-wasting": "kw-na:nav,nau", "hypernatremia": "kw-na:nad,nav", "pres": "art-line:under,level", "pocus": "nw-dia", "gbs-weakness": "px-how:pxn nw-dia", "myasthenic-crisis": "px-how:pxn", "analgesia": "sed-capno:capslow,capapn", "sedation-delirium": "sed-capno:caplow,capslow",
    // toxicology
    "tca-poisoning": "ecg-met:tca", "cardiac-drug-poisoning": "ecg-met:dig ecg-slow:brady,chb", "opioid-sedative-poisoning": "nw-tox sed-capno:capslow,capapn", "organophosphate-poisoning": "nw-tox", "agitated-toxidrome": "nw-tox", "serotonin-nms": "nw-tox", "malignant-hyperthermia": "kecg",
    // renal, endocrine, metabolic
    "aki-crrt": "kecg", "rhabdomyolysis": "kecg", "adrenal-crisis": "kecg", "tumor-lysis": "ecg-met:hypoca", "severe-dehydration": "art-circ:empty art-resp:ppv", "hypokalemia": "ecg-met:hypok", "metabolic-alkalosis": "ecg-met:hypok", "hypocalcemia": "ecg-met:hypoca",
    "magnesium-disorders": "ecg-wide:tdp ecg-met:lqt", "refeeding-syndrome": "ecg-met:hypok ecg-wide:pvc", "tma": "px-how:pxn", "hyperammonemia": "ck-how:khd,khdf", "dka-cerebral-edema": "nw-dka", "thyroid-storm": "ecg-narrow:sinus art-circ:hyper",
    // infection
    "toxic-shock": "shock art-circ:dilate", "meningococcal": "shock art-circ:constrict,dilate", "misc-pathway": "ecg-heart:myo art-circ:weak,dilate", "dengue-malaria": "art-circ:constrict,empty nw-lung:lus2", "sjs-ten-dress": "nw-burn",
    // trauma, environment
    "trauma-survey": "needle nw-lung:lus1 art-circ:empty", "drowning": "ecg-met:cold vent-mech:comp", "non-accidental-trauma": "icp", "scorpion-envenomation": "art-circ:weak", "electrical-injury": "ecg-wide:vf kecg", "spinal-cord-injury": "art-circ:dilate ecg-slow:brady",
    // abdomen, hematology, support
    "upper-gi-bleed": "art-circ:empty", "severe-pancreatitis": "ac-what:acgrade ac-measure", "surgical-abdomen": "ac-what:acgrade ac-measure", "sickle-cell": "nw-lung:lus2", "febrile-neutropenia": "art-circ:dilate,constrict", "cart-crs-icans": "art-circ:dilate", "splenic-sequestration": "art-circ:empty", "transfusion-reactions": "nw-lung:lus2",
    "central-line": "ecg-wide:pvc", "organ-donor": "art-circ:dilate",
    // cardiac surgery
    "postop-approach": "art-line:normal,over,under,flush", "postop-bleeding": "nw-tamp:tamp art-resp:paradox", "postop-arrest": "art-heart:cpr", "postop-lcos": "art-circ:weak,constrict art-heart:altern", "postop-jet": "ecg-narrow:jet,ajr", "postop-pacing": "ecg-slow:chb pace-fix:nocap,noout,under", "chylothorax": "nw-lung:lus2",
    "op-vsd": "ecg-slow:chb", "op-avsd": "ecg-slow:chb", "op-cctga": "ecg-slow:chb", "op-tof": "ecg-narrow:jet", "op-ebstein": "ecg-narrow:wpw", "op-alcapa": "ecg-heart:alca", "op-lvoto": "art-heart:as", "op-coarctation": "art-heart:coarc", "op-btt": "art-heart:runoff", "op-truncus": "art-heart:runoff", "op-rings": "vent-fv:capped",
    // other post-operative care
    "postop-general": "art-circ:empty", "postop-neurosurgery": "icp kw-na:nav", "postop-airway": "vent-fv:capped", "postop-thoracic": "nw-lung", "postop-abdominal": "ac-what:acgrade ac-measure", "postop-spine": "art-line:level", "postop-liver": "art-circ:empty nw-lung:lus2", "postop-kidney": "kecg"
  };
  // The name in front of a single pattern.
  var PRE = { "ecg": "ECG", "art": "Arterial waveform", "vent": "Ventilator waveform", "vent-modes": "Ventilator mode", "vent-pv": "Pressure–volume loop", "vent-fv": "Flow–volume loop", "sed-capno": "Capnography", "nw-lung": "Lung ultrasound", "nw-tamp": "Ultrasound", "ac-what": "Intra-abdominal pressure", "ck-how": "CKRT", "px-how": "Plasma exchange", "kw-na": "Sodium", "kw-lp": "Lumbar puncture" };
  function fig(id) { return FIGURES.find(function (f) { return f.id === id; }); }
  function list(id) { return (MAP[id] || "").split(" ").filter(Boolean).map(function (x) { var p = x.split(":"); return { f: fig(p[0]), keys: p[1] ? p[1].split(",") : null }; }); }
  // The same figure with only the chosen patterns, the first one open.
  function cut(f, keys) {
    if (!keys) return { id: f.id, title: f.title, svg: f.svg, note: f.note, credit: f.credit };
    var s = f.svg, at = s.indexOf('<div class="vgc"'), P = s.slice(at).replace(/<\/div>$/, "").split(/(?=<div class="vgc" data-k=")/), names = {};
    s.slice(0, at).replace(/data-vg="([^"]+)"[^>]*>([\s\S]*?)<\/button>/g, function (m, k, n) { names[k] = n; });
    var B = keys.map(function (k, i) { return '<button type="button" data-vg="' + k + '" aria-pressed="' + !i + '">' + names[k] + "</button>"; }).join("");
    var C = keys.map(function (k, i) { var p = P.find(function (x) { return x.indexOf('<div class="vgc" data-k="' + k + '"') === 0; }); return p.replace(/^<div class="vgc" data-k="[^"]+"(?: hidden)?>/, '<div class="vgc" data-k="' + k + '"' + (i ? " hidden" : "") + ">"); }).join("");
    return { id: f.id, key: keys[0], title: keys.length > 1 ? f.title : (PRE[f.id] || PRE[f.id.split("-")[0]]) + ": " + names[keys[0]], svg: '<div class="vg">' + (keys.length > 1 ? '<div class="vgp" role="group" aria-label="Pick a pattern">' + B + "</div>" : "") + C + "</div>", note: f.note, credit: f.credit };
  }
  return {
    MAP: MAP, list: list, cut: cut,
    of: function (id) { return FIGURES.filter(function (f) { return f.ids.indexOf(id) > -1; }).concat(list(id).map(function (x) { return cut(x.f, x.keys); })); },
    chapters: function (f) { return f.ids.concat(Object.keys(MAP).filter(function (id) { return f.ids.indexOf(id) < 0 && list(id).some(function (x) { return x.f === f; }); })); }
  };
})();
