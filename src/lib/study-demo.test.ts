import { expect, test } from "bun:test";
import { demoAnswerIsCorrect } from "./study-demo";
import { trialDaysRemaining, TRIAL_DAYS } from "./plan-rules";

test("a amostra corrige concordância, concessão e causa", () => {
  expect(demoAnswerIsCorrect(0, 1)).toBe(true);
  expect(demoAnswerIsCorrect(0, 0)).toBe(false);
  expect(demoAnswerIsCorrect(1, 2)).toBe(true);
  expect(demoAnswerIsCorrect(1, 1)).toBe(false);
  expect(demoAnswerIsCorrect(2, 0)).toBe(true);
  expect(demoAnswerIsCorrect(2, 2)).toBe(false);
  expect(demoAnswerIsCorrect(3, 0)).toBe(false);
  expect(demoAnswerIsCorrect(0, -1)).toBe(false);
});

test("o prazo mostrado usa a criação da conta e expira após quatro dias", () => {
  const created = "2027-01-01T00:00:00.000Z";
  const start = Date.parse(created);
  expect(TRIAL_DAYS).toBe(4);
  expect(trialDaysRemaining(created, start)).toBe(4);
  expect(trialDaysRemaining(created, start + 86400000)).toBe(3);
  expect(trialDaysRemaining(created, start + 4 * 86400000 - 1)).toBe(1);
  expect(trialDaysRemaining(created, start + 4 * 86400000)).toBe(0);
  expect(trialDaysRemaining(created, start + 90 * 86400000)).toBe(0);
  expect(trialDaysRemaining(undefined, start)).toBe(0);
  expect(trialDaysRemaining("inválida", start)).toBe(0);
});