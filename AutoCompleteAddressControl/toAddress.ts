import type { OutputAddress } from "./interfaces/address";
import type { MapboxResponse } from "./interfaces/mapbox";

/** The form's address from Mapbox's answer: the city is Mapbox's place (or locality), the state its region. */
export function toAddress(response: MapboxResponse): OutputAddress {
    const properties = response.features[0]?.properties;
    const context = properties?.context;
    return {
        street: context?.address?.name ?? properties?.name ?? "",
        city: context?.place?.name ?? context?.locality?.name ?? "",
        state: context?.region?.name ?? "",
        zipcode: context?.postcode?.name ?? "",
        country: context?.country?.name ?? ""
    };
}
