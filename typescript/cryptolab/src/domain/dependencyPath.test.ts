import { expect, it } from "vitest";
import fixture from "../../fixtures/learning/dependency-paths.json";
import { findDependencyPath } from "./dependencyPath";

const graph = new Map(Object.entries(fixture.dependencies));

it("finds transitive and direct provider paths in the fixture", () => {
  expect(
    findDependencyPath(graph, "casework.example.test", fixture.provider),
  ).toEqual([
    "casework.example.test",
    "example-record-client@4.1.0",
    "example-envelope-sdk@1.8.0",
    fixture.provider,
  ]);
  expect(
    findDependencyPath(graph, "gateway.example.test", fixture.provider),
  ).toEqual(["gateway.example.test", fixture.provider]);
});

it("returns no path when the fixture lacks a route or a package entry", () => {
  expect(
    findDependencyPath(graph, "support.example.test", fixture.provider),
  ).toBeUndefined();
  expect(findDependencyPath(graph, "missing", "missing")).toBeUndefined();
  expect(
    findDependencyPath(new Map([["root", ["missing"]]]), "root", "missing"),
  ).toBeUndefined();
});

it("finds a shortest path and terminates when dependencies contain cycles", () => {
  const cyclic = new Map([
    ["root", ["first", "second"]],
    ["first", ["root", "third"]],
    ["second", ["provider"]],
    ["third", ["provider"]],
    ["provider", []],
  ]);
  expect(findDependencyPath(cyclic, "root", "provider")).toEqual([
    "root",
    "second",
    "provider",
  ]);
  expect(findDependencyPath(cyclic, "first", "absent")).toBeUndefined();
});
