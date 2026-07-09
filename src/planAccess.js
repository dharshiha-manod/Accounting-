// --- Plan-based feature access config -----------------------------------
// Standalone Accounting build — subscription/plan gating removed.

export const FEATURES = {
  ACCOUNTING: "accounting",
};

export function hasFeature(featureKey) {
  return true; // always allowed in standalone build
}

export function getPlanLabel() {
  return "Pro";
}
