"use strict";
/* Renaming the app: change `name` and `tagline` here, then the matching lines in index.html and manifest.webmanifest. */
var APP = {
  name: "Sanad",
  tagline: "PICU bedside reference",
  version: "1.38.0",
  updated: "December 2026",
  email: "sajjad.alkadhem@gmail.com",   // developer contact, shown at the foot of the home page
  store: "sanad.v1",
  patientHours: 0.5,   // 30 minutes: after this long the weight is set aside until a clinician confirms it is the same patient
  deleteHours: 12    // and it is deleted after this long
};
