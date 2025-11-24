// ---------------------------------------------------------------------
// Auto-generated AssemblyScript model
// Converted from PMML using pamplemousse -C -a -p "probability(1)"
// ---------------------------------------------------------------------

// Sigmoid logistic function for probability(1)
function sigmoid(z: number): number {
  return 1.0 / (1.0 + Math.exp(-z));
}

// Main scoring function executed by Darwinium
export function score(input: Map<string, number>): number {

  // Retrieve feature safely with default 0
  function getFeature(input: Map<string, number>, name: string): number {
    const val = input.get(name);
    return val != null ? val : 0.0;
  }

  // -------------------------------------------------------------------
  // Extract Darwinium feature inputs
  // -------------------------------------------------------------------
  let ip_risk            = getFeature(input, "AVB_RISK");
  let device_reputation  = getFeature(input, "device_reputation");
  let email_age_days     = getFeature(input, "email_age_days");
  let txn_velocity       = getFeature(input, "txn_velocity");
  let user_tenure_days   = getFeature(input, "user_tenure_days");

  // -------------------------------------------------------------------
  // Score Accumulator (initialScore = 0.0 from PMML)
  // -------------------------------------------------------------------
  let s = 0.0;

  // -------------------------------------------------------------------
  // Characteristic: ip_risk
  // PMML:
  //   partialScore = 0.3 when ip_risk > 0.7
  //   partialScore = 0.1 when ip_risk > 0.4
  // -------------------------------------------------------------------
  if (ip_risk > 0.7) {
    s += 0.3;
  } else if (ip_risk > 0.4) {
    s += 0.1;
  }

  // -------------------------------------------------------------------
  // Characteristic: device_reputation
  //   partialScore = 0.25 when device_reputation < 0.5
  // -------------------------------------------------------------------
  if (device_reputation < 0.5) {
    s += 0.25;
  }

  // -------------------------------------------------------------------
  // Characteristic: email_age_days
  //   partialScore = 0.20 when email_age_days < 30
  //   partialScore = 0.05 when email_age_days < 90
  // -------------------------------------------------------------------
  if (email_age_days < 30) {
    s += 0.20;
  } else if (email_age_days < 90) {
    s += 0.05;
  }

  // -------------------------------------------------------------------
  // Characteristic: txn_velocity
  //   partialScore = 0.35 when txn_velocity > 10
  // -------------------------------------------------------------------
  if (txn_velocity > 10) {
    s += 0.35;
  }

  // -------------------------------------------------------------------
  // Characteristic: user_tenure_days
  //   partialScore = 0.30 when user_tenure_days < 14
  // -------------------------------------------------------------------
  if (user_tenure_days < 14) {
    s += 0.30;
  }

  // -------------------------------------------------------------------
  // Convert score → probability(1)
  // PMML option: -p "probability(1)"
  // -------------------------------------------------------------------
  let probability = sigmoid(s);

  return probability;
}

// **Entry point expected by loader**
export function modelMain(input: Map<string, number>): number {
  return score(input);
}

// ---------------------------------------------------------------------
// END OF FILE
// ---------------------------------------------------------------------
