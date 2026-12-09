import { expect, test } from "bun:test";
import { readSoundPreference } from "./sound-preference";

test("sons de acerto e erro começam ativados quando não há escolha salva", () => {
  expect(readSoundPreference(null)).toBe(true);
});

test("a escolha explícita de desativar os sons é preservada", () => {
  expect(readSoundPreference("off")).toBe(false);
  expect(readSoundPreference("on")).toBe(true);
});
