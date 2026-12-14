type WebApi = Pick<ComponentFramework.WebApi, "retrieveMultipleRecords">;

interface EnvironmentVariable {
    defaultvalue?: string | null;
    environmentvariabledefinition_environmentvariablevalue?: { value?: string | null }[];
}

/**
 * The Mapbox key: the current value of the environment variable named by `variable`, else its default value, else `fallback`
 * (the key typed on the form). Users need read access to environment variable definitions and values.
 */
export async function mapboxKey(webAPI: WebApi, variable: string | null | undefined, fallback: string): Promise<string> {
    if (!variable) {
        return fallback;
    }
    try {
        const result = await webAPI.retrieveMultipleRecords("environmentvariabledefinition",
            `?$select=defaultvalue&$filter=schemaname eq '${variable.replace(/'/g, "''")}'` +
            "&$expand=environmentvariabledefinition_environmentvariablevalue($select=value)");
        const definition = result.entities[0] as EnvironmentVariable | undefined;
        if (!definition) {
            console.error(`Mapbox address control: no environment variable ${variable}`);
        }
        return definition?.environmentvariabledefinition_environmentvariablevalue?.[0]?.value || definition?.defaultvalue || fallback;
    } catch (error) {
        console.error(`Mapbox address control: cannot read environment variable ${variable}`, error);
        return fallback;
    }
}
