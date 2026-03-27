/**
 * Validate that the Open API specification is version 3.
 * This generator only supports version 3 of the specification,
 * so we will alert the user if we encounter an incompatible type.
 * @param openApi The loaded spec (can be any object)
 */
export const assertOpenApiV3 = (openApi: any): void => {
    const info: any = openApi.openapi;
    if (typeof info === 'string' && info.charAt(0) === '3') {
        return;
    }
    throw new Error(`Unsupported Open API version: "${String(info)}". Only OpenAPI v3 is supported.`);
};
