/**
 * Returns an array of key-value pairs from the given object, with the keys and
 * values typed.
 */
export const typedObjectEntries = <T extends object>(
  obj: T,
): [keyof T, T[keyof T]][] => {
  return Object.entries(obj) as [keyof T, T[keyof T]][]
}
