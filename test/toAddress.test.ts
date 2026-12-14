import { test } from "node:test";
import assert from "node:assert/strict";
import { toAddress } from "../AutoCompleteAddressControl/toAddress.ts";

function answer(context: object, name = "R. Exemplo 1") {
    return { features: [{ properties: { name, context } }] } as never;
}

test("the place is the city and the region the state", () => {
    assert.deepEqual(toAddress(answer({
        address: { name: "R. Exemplo 1" }, place: { name: "Gondomar" }, region: { name: "Porto" },
        postcode: { name: "4420-000" }, country: { name: "Portugal" }
    })), { street: "R. Exemplo 1", city: "Gondomar", state: "Porto", zipcode: "4420-000", country: "Portugal" });
});

test("no place: the locality is the city; no region: no state", () => {
    const address = toAddress(answer({ locality: { name: "Fânzeres" } }));
    assert.equal(address.city, "Fânzeres");
    assert.equal(address.state, "");
});

test("no address in the context: the feature's name is the street", () => {
    assert.equal(toAddress(answer({}, "Praça Exemplo")).street, "Praça Exemplo");
});
