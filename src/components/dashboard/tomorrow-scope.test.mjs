import test from "node:test";
import assert from "node:assert/strict";
import { planUrl, selectedProject } from "./tomorrow-scope.ts";

const irish = { id: "irish", name: "Irish Pearls" };
const crc = { id: "crc", name: "CRC 5GF1" };
test("Irish Pearls in planning cannot fall back to CRC", () => {
  assert.equal(selectedProject([crc], irish.id, crc.id), undefined);
  assert.equal(selectedProject([], irish.id, crc.id), undefined);
  assert.equal(selectedProject(undefined, irish.id, crc.id), undefined);
});
test("Active Irish Pearls stays selected irrespective of order or previous choice", () => {
  assert.equal(selectedProject([crc, irish], irish.id, crc.id), irish);
  assert.equal(selectedProject([irish, crc], crc.id, irish.id), crc);
});
test("Today requires an explicit choice and never substitutes a removed flat", () => {
  assert.equal(selectedProject([crc, irish], undefined, ""), undefined);
  assert.equal(selectedProject([crc, irish], undefined, irish.id), irish);
  assert.equal(selectedProject([crc], undefined, irish.id), undefined);
});
test("Only project pages scope their request", () => {
  assert.equal(planUrl(), "/api/tomorrow");
  assert.equal(planUrl("irish"), "/api/tomorrow?projectId=irish");
  assert.equal(planUrl("a&b"), "/api/tomorrow?projectId=a%26b");
});
