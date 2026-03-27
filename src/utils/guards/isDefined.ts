/**
 * Check if a value is defined
 * @param value
 */
export const isDefined = <T>(value: T | undefined | null | ''): value is Exclude<T, undefined | null | ''> =>
    value !== undefined && value !== null && value !== '';
