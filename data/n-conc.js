"use strict";
/* Strengths offered on the dose cards. Products listed in the Harriet Lane Handbook 2026 formulary, plus usual dilutions, marked as such.
   Each entry: [amount per mL in the dose unit, label]. The first is preselected only when the regimen already had a strength. */
(function () {
  var C = {
    adenosine: [[3, "3 mg/mL"]],
    fentanyl: [[50, "50 mcg/mL"], [10, "10 mcg/mL, diluted"]],
    midazolam: [[1, "1 mg/mL"], [5, "5 mg/mL"]],
    morphine: [[1, "1 mg/mL"], [2, "2 mg/mL"], [5, "5 mg/mL"], [10, "10 mg/mL"]],
    ketamine: [[10, "10 mg/mL"], [50, "50 mg/mL"], [100, "100 mg/mL"]],
    rocuronium: [[10, "10 mg/mL"]],
    levetiracetam: [[100, "100 mg/mL, then dilute"], [5, "500 mg in 100 mL"], [10, "1 g in 100 mL"], [15, "1.5 g in 100 mL"]],
    fosphenytoin: [[50, "50 mg PE/mL, then dilute"]],
    mannitol: [[0.2, "20% (0.2 g/mL)"], [0.1, "10% (0.1 g/mL)"], [0.25, "25% (0.25 g/mL)"]],
    "calcium-gluconate": [[100, "10% (100 mg/mL)"], [20, "20 mg/mL, ready to use"]],
    "sodium-bicarbonate": [[1, "8.4% (1 mEq/mL)"], [0.5, "4.2% (0.5 mEq/mL)"], [0.89, "7.5% (0.89 mEq/mL)"]],
    hydrocortisone: [[50, "50 mg/mL (check vial)"]],
    magnesium: [[60, "60 mg/mL, after dilution"], [40, "40 mg/mL, ready to use"], [10, "10 mg/mL, ready to use"], [500, "50% vial, must be diluted"]],
    ibuprofen: [[20, "100 mg in 5 mL"], [40, "Drops, 40 mg/mL"]], ondansetron: [[2, "2 mg/mL"]],
    diphenhydramine: [[50, "50 mg/mL, IV"], [2.5, "12.5 mg in 5 mL, oral"]], flumazenil: [[0.1, "0.1 mg/mL"]],
    ceftriaxone: [[20, "1 g in 50 mL"], [40, "2 g in 50 mL"]], cefepime: [[20, "20 mg/mL"]], cefazolin: [[20, "1 g in 50 mL"]], ceftazidime: [[20, "1 g in 50 mL"], [40, "2 g in 50 mL"]],
    oxacillin: [[40, "2 g in 50 mL"]], vancomycin: [[5, "5 mg/mL"]], "pip-tazo": [[40, "2 g in 50 mL"]], imipenem: [[5, "5 mg/mL"]], gentamicin: [[40, "40 mg/mL"], [10, "10 mg/mL"]], amikacin: [[250, "250 mg/mL, then dilute"]],
    clindamycin: [[150, "150 mg/mL, then dilute"], [6, "300 mg in 50 mL"], [12, "600 mg in 50 mL"], [18, "900 mg in 50 mL"]], metronidazole: [[5, "5 mg/mL"]], linezolid: [[2, "2 mg/mL"]], ciprofloxacin: [[2, "2 mg/mL"]],
    levofloxacin: [[5, "5 mg/mL"], [25, "25 mg/mL, then dilute"]], "co-trimoxazole": [[16, "16 mg/mL trimethoprim"]], aciclovir: [[50, "50 mg/mL, then dilute"]], fluconazole: [[2, "2 mg/mL"]], ambisome: [[1, "1 mg/mL"], [2, "2 mg/mL"]]
  };
  var ONE = {
    amiodarone: [[[50, "50 mg/mL"]], [[50, "50 mg/mL, then dilute"], [1.5, "1.5 mg/mL, premixed"], [1.8, "1.8 mg/mL, premixed"]]],
    paracetamol: [[[32, "160 mg in 5 mL"], [24, "120 mg in 5 mL"], [50, "250 mg in 5 mL"]], [[10, "10 mg/mL"]]],
    naloxone: [[[0.4, "0.4 mg/mL"], [1, "2 mg in 2 mL"]], [[400, "400 mcg/mL (0.4 mg/mL)"], [40, "40 mcg/mL, diluted"]]],
    salbutamol: [[[5, "0.5% (5 mg/mL)"], [2.5 / 3, "2.5 mg in 3 mL"]], []]
  };
  Object.keys(DOSING).forEach(function (id) { (DOSING[id].bolus || []).forEach(function (b, i) { if (id === "epinephrine-bolus" || id === "insulin" || b.unit === "mL") return; b.concs = ONE[id] ? ONE[id][i] : C[id] || []; }); });
  DOSING.mannitol.bolus[0].steps = [0.25, 0.5, 1];
})();
