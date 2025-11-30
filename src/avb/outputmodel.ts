import {  ModelResult, realMapAttributeGetKey, modelResultSuccess } from "darwinium";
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

//test change in pr
