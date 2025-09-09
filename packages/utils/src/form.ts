/**
 * Reduces the FormData object by extracting values associated with keys containing a specified field name,
 * and removes those keys from the FormData object.
 * this utility function is useful especially for multi select combo box where same form element name will be dynamically used by appending '[<number>]', and we need to reduce all those to an array.
 * @param fieldName - The field name to search for in the FormData keys.
 * @param formData - The FormData object to reduce.
 * @returns An array containing the values associated with keys containing the specified field name.
 */
export const reduceFormData = (
  fieldName: string,
  formData: FormData,
): string[] => {
  const values: string[] = [];
  formData.forEach((value, key) => {
    if (typeof key === 'string' && key.includes(fieldName)) {
      values.push(value as string);
      formData.delete(key);
    }
  });
  return values;
};
