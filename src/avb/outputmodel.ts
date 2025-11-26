import {  ModelResult, realMapAttributeGetKey, modelResultSuccess } from "darwinium";
export function modelMain() : ModelResult {
  let payment_amount_present : bool = (realMapAttributeContainsKey (21530671054849, "payment.amount"));
  let payment_amount : f64 = payment_amount_present ? realMapAttributeGetKey (21530671054849, "payment.amount") : 0;
  let score_1_target : f64 = 0.0;
  if ( payment_amount_present && payment_amount < 100.0 ) {
    score_1_target = score_1_target + -33.0;
  } else if ( payment_amount_present && payment_amount > 10000.0 ) {
    score_1_target = score_1_target + -33.0;
  } else {
    score_1_target = score_1_target + 0.0;
  }
  return modelResultSuccess (score_1_target, [])
}
