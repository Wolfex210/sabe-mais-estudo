import { expect, test } from "bun:test";
import { REGISTRATION_FEE_CENTS, requiresRegistrationPayment } from "./registration-policy";

test("o cadastro não cobra R$ 1,00 e não exige pagamento", () => {
  expect(REGISTRATION_FEE_CENTS).toBe(0);
  expect(requiresRegistrationPayment()).toBe(false);
});