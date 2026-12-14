// node --test (Node 22.18+ runs TypeScript): npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { mapboxKey } from "../AutoCompleteAddressControl/mapboxKey.ts";

function webAPI(entities: object[] | Error, queries: string[] = []) {
    return {
        retrieveMultipleRecords: async (entity: string, options?: string) => {
            queries.push(`${entity}${options}`);
            if (entities instanceof Error) throw entities;
            return { entities, nextLink: "" };
        }
    } as never;
}

test("no variable: the key typed on the form", async () => {
    assert.equal(await mapboxKey(webAPI([]), "", "pk.form"), "pk.form");
});

test("the environment's value before the default value", async () => {
    const queries: string[] = [];
    const key = await mapboxKey(webAPI([{ defaultvalue: "pk.default", environmentvariabledefinition_environmentvariablevalue: [{ value: "pk.env" }] }], queries),
        "nl_MapboxApiKey", "pk.form");
    assert.equal(key, "pk.env");
    assert.match(queries[0], /^environmentvariabledefinition\?.*schemaname eq 'nl_MapboxApiKey'/);
});

test("no value in this environment: the default value", async () => {
    assert.equal(await mapboxKey(webAPI([{ defaultvalue: "pk.default", environmentvariabledefinition_environmentvariablevalue: [] }]), "nl_MapboxApiKey", "pk.form"), "pk.default");
});

test("missing variable or a failed read: the key typed on the form", async () => {
    assert.equal(await mapboxKey(webAPI([]), "nl_Missing", "pk.form"), "pk.form");
    assert.equal(await mapboxKey(webAPI(new Error("403")), "nl_MapboxApiKey", "pk.form"), "pk.form");
});

test("a quote in the name cannot break the filter", async () => {
    const queries: string[] = [];
    await mapboxKey(webAPI([], queries), "a'b", "");
    assert.match(queries[0], /schemaname eq 'a''b'/);
});
