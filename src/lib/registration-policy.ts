/** Registration is free; subscription and trial authorization remain separate. */
export const REGISTRATION_FEE_CENTS = 0;

export function requiresRegistrationPayment(): boolean {
  return REGISTRATION_FEE_CENTS > 0;
}