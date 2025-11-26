import {  ModelResult, realMapAttributeGetKey, modelResultSuccess } from "darwinium";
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
  // Convert score → probability(1)
  // PMML option: -p "probability(1)"
  // -------------------------------------------------------------------
  let probability = sigmoid(s);

  return probability;
}

export function modelMain() : ModelResult {
  let payment_amount_present : bool = (realMapAttributeContainsKey (21530671054849, "payment.amount"));
  let payment_amount : f64 = payment_amount_present ? realMapAttributeGetKey (21530671054849, "payment.amount") : 0;
  let probabilities_1_present : bool = false;
  let probabilities_1 : f64 = 0;
  if ( payment_amount_present && payment_amount < 100.0 ) {
    probabilities_1_present = true;
    probabilities_1 = 1.0;
  } else if ( payment_amount_present && payment_amount > 10000.0 ) {
    probabilities_1_present = true;
    probabilities_1 = 1.0;
  }
  return modelResultSuccess ((probabilities_1_present ? probabilities_1 : 0.0), [])
}

// ---------------------------------------------------------------------
// END OF FILE
// ---------------------------------------------------------------------

