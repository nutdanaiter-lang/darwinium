// ---------------------------------------------------------------------
// Auto-generated AssemblyScript model
// Converted from PMML using pamplemousse -C -a -p "probability(1)"
// ---------------------------------------------------------------------

// Sigmoid logistic function for probability(1)
function sigmoid(z) {
  return 1.0 / (1.0 + Math.exp(-z));
}

// Main scoring function executed by Darwinium
export function score(input) {

  // Retrieve feature safely with default 0
  function getFeature(name: string) {
    if (input.has(name)) {
      return input.get(name);
    }
    return 0.0;
  }

  // -------------------------------------------------------------------
  // Extract Darwinium feature inputs
  // -------------------------------------------------------------------
  let ip_risk            = getFeature("AVB_RISK");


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

// ---------------------------------------------------------------------
// END OF FILE
// ---------------------------------------------------------------------
