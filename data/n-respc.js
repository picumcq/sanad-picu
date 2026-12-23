"use strict";
/* Dose cards for the respiratory pages: same doses and limits as data/n-resp.js, in the shape the card can work out.
   fix = set amounts (more than one: the range shows until one is tapped). d = per kg. lo and hi without d = a per-kg range.
   Strengths: Harriet Lane 2026 formulary. */
RESP.card = function (name, w, a) {
  var no = a == null, SAL = [[5, "0.5% (5 mg/mL)"], [2.5 / 3, "2.5 mg in 3 mL"]], DEX = [[4, "4 mg/mL, injection"], [10, "10 mg/mL, injection"], [1, "1 mg/mL, oral"], [0.1, "0.5 mg in 5 mL, oral"]];
  switch (name) {
    case "Salbutamol nebuliser": return { unit: "mg", d: 0.15, min: 2.5, max: 5, conc: 5, concs: SAL, mix: "Make up to at least 3 mL with 0.9% saline. Drive with oxygen." };
    case "Salbutamol, continuous": return { unit: "mg", per: "h", d: 0.5, max: 30, conc: 5, concs: SAL.slice(0, 1), mix: "Top up with 0.9% saline to the hourly output of your nebuliser." };
    case "Ipratropium nebuliser": return { unit: "mcg", fix: no || a < 12 ? [250, 500] : [500], conc: 200, concs: [[200, "500 mcg in 2.5 mL"]] };
    case "Levalbuterol nebuliser": return no ? null : { unit: "mg", fix: a < 5 ? [0.31, 0.63, 1.25] : a < 12 ? [0.31, 0.63] : [0.63, 1.25], vol: "3 mL", volBy: "one ready-made vial", mix: "Each ready-made strength comes as a 3 mL vial. The 1.25 mg in 0.5 mL concentrate must be diluted." };
    case "Magnesium sulfate IV": return { unit: "mg", lo: 25, hi: 75, steps: [25, 50, 75], max: 2000, conc: 500, concs: [[500, "50% vial, must be diluted"], [60, "60 mg/mL, after dilution"], [40, "40 mg/mL, ready to use"], [10, "10 mg/mL, ready to use"]], mix: "Give at 60 mg/mL or weaker." };
    case "Terbutaline SC": return { unit: "mg", d: 0.01, max: 0.25, conc: 1, concs: [[1, "1 mg/mL"]], mix: "Undiluted." };
    case "Terbutaline IV": return { unit: "mcg", lo: 4, hi: 10, max: 1000, conc: 1000, concs: [[1000, "1 mg/mL (1,000 mcg/mL)"]], mix: "This is the loading dose only." };
    case "Aminophylline IV": return { unit: "mg", d: 6, max: 500, conc: 25, concs: [[25, "25 mg/mL, then dilute"]] };
    case "Acetylcysteine (NAC) nebuliser": return no ? null : a >= 12 ? { unit: "mL", fix: [5, 10], mix: "Of 10% or 20%, used as supplied." } : { unit: "mg", fix: a < 1 ? [200, 400] : [600, 1000], conc: 200, concs: [[200, "20% (200 mg/mL)"], [100, "10% (100 mg/mL)"]], mix: "20%: add an equal volume of 0.9% saline or sterile water. 10%: use as it is." };
    case "Dornase alfa (Pulmozyme)": return !no && a < 0.25 ? null : { unit: "mg", fix: [2.5], conc: 1, concName: "1 mg/mL", mix: "Undiluted. Never mix with another nebuliser drug. Keep cold and dark." };
    case "3% saline nebuliser": return !no && a >= 1.5 ? null : { unit: "mL", fix: [4] };
    case "7% saline nebuliser": return !no && a < 2 ? null : { unit: "mL", fix: [4] };
    case "Glycopyrrolate IV or IM": return { unit: "mg", lo: 0.004, hi: 0.01, max: 0.2, conc: 0.2, concs: [[0.2, "0.2 mg/mL"]], mix: "" };
    case "Epinephrine nebuliser, 1 mg/mL": return w > 5 && !no && a <= 4 ? { unit: "mL", fix: [2.5, Math.min(5, 0.5 * w)], sum: "<b>2.5 mL</b> up to 4 years, or <b>0.5 mL/kg × " + Dose.num(w) + " kg</b>" + (w > 10 ? ", held at 5 mL" : "") } : { unit: "mL", d: 0.5, max: 5 };
    case "Racemic epinephrine 2.25%": return no || a < 4 ? { unit: "mL", lo: 0.05, hi: 0.1, max: 0.5 } : { unit: "mL", fix: [0.5] };
    case "Dexamethasone, croup or asthma": return { unit: "mg", d: 0.6, max: 16, concs: DEX };
    case "Dexamethasone, around extubation": return { unit: "mg", d: 0.5, max: 10, concs: DEX.slice(0, 2) };
    case "Budesonide nebuliser, croup": return { unit: "mg", fix: [2], conc: 0.5, concs: [[0.5, "1 mg in 2 mL"], [0.25, "0.5 mg in 2 mL"]], mix: "Two 1 mg vials or four 0.5 mg vials. Shake. Do not use an ultrasonic nebuliser." };
    case "Methylprednisolone IV": return { unit: "mg", d: 2, max: 80, concs: [] };
    case "Prednisolone PO": return { unit: "mg", per: "day", d: 2, max: 60, concs: [[1, "5 mg in 5 mL"], [2, "10 mg in 5 mL"], [3, "15 mg in 5 mL"], [4, "20 mg in 5 mL"], [5, "25 mg in 5 mL"]], mix: "The amount is for the whole day: one dose or two." };
    case "Tobramycin nebuliser": return !no && a < 6 ? null : { unit: "mg", fix: [300], concs: [[60, "300 mg in 5 mL"], [75, "300 mg in 4 mL"]] };
    case "Aztreonam nebuliser": return !no && a < 7 ? null : { unit: "mg", fix: [75], vol: "1 mL", volBy: "of the supplied diluent" };
    case "Sildenafil PO": return no || a < 1 / 12 ? null : a < 1 || !w || w < 8 ? { unit: "mg", d: 0.25, concs: [[2.5, "2.5 mg/mL"], [10, "10 mg/mL"]], mix: "" } : { unit: "mg", fix: [w <= 20 ? 10 : 20], sum: "Set by weight band: <b>" + (w <= 20 ? "8–20 kg" : "over 20 kg") + "</b>", concs: [[2.5, "2.5 mg/mL"], [10, "10 mg/mL"]], mix: "" };
    case "Caffeine citrate, preterm apnoea": return { unit: "mg", d: 20, conc: 20, concName: "20 mg/mL citrate" };
  }
  return null; // puffs, gas mixes, ppm and "not at this age" are words, not sums
};
