/* eslint-disable tsdoc/syntax -- The example in the docs will throw error */
import type { z } from 'zod';

/**
 * Custom error class representing an error during data fetching and validation.
 *
 *
 * @param statusCode - The HTTP status code associated with the error.
 * @param message - The error message describing the issue.
 * @param errors - Additional details about the errors.
 */
export class FetchAndValidateError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public errors: Record<string, string[] | undefined>,
  ) {
    super(message);
  }
}

/**
 * Fetches data from a specified URL or Request and validates it against a provided schema.
 *
 *
 * @param input - The URL or Request object for fetching data.
 * @param schema - The Zod schema used to validate the fetched data.
 * @param init - Additional options to configure the fetch operation.
 *
 * @returns A Promise resolving to the fetched and validated data.
 *
 * @throws Throws a FetchAndValidateError if the fetch operation is not successful.
 *
 * @remarks
 * This function uses the Fetch API to retrieve data from the specified URL or Request object.
 * The response is expected to be in JSON format, and the data is then validated against the provided schema
 * using the Zod library. If the HTTP status code is not successful, a FetchAndValidateError is thrown
 * with details such as the status code and status text.
 *
 * @example
 * const url = 'https://api.example.com/data';
 * const dataSchema = z.object({ id: z.string(), name: z.string() });
 *
 * try {
 *   const result = await fetchAndValidate(url, dataSchema, { method: 'GET' });
 *   console.log('Fetched and validated data:', result);
 * } catch (error) {
 *   if (error instanceof FetchAndValidateError) {
 *     console.error('Error during fetch and validation:', error);
 *   } else {
 *     console.error('Unexpected error:', error);
 *   }
 * }
 */
export async function fetchAndValidate<T extends z.ZodTypeAny>(
  input: string | URL | Request,
  schema: T,
  init?: RequestInit,
): Promise<z.infer<T>> {
  const res = await fetch(input, init);
  const rawData = (await res.json()) as Record<string, unknown>;
  if (!res.ok) {
    const errorMessages = (
      Array.isArray(rawData.message)
        ? rawData.message
        : [rawData.message].filter(Boolean)
    ) as string[];

    throw new FetchAndValidateError(res.status, res.statusText, {
      errorMessages: errorMessages.length ? errorMessages : ['Unknown error'],
    });
  }
  const parsedResult = schema.safeParse(rawData);
  if (!parsedResult.success) {
    // eslint-disable-next-line no-console -- to identify errors in production
    console.log('parsing response data error', parsedResult);

    throw new FetchAndValidateError(
      400,
      'Validation Failed',
      parsedResult.error.flatten().fieldErrors,
    );
  }

  return parsedResult.data;
}
