import axios, { AxiosRequestConfig } from 'axios';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface WithToken {
  baseUrl: string;
  endpoint: string;
  data?: object;
  method?: HttpMethod;
  content?: boolean | string;
  token: string;
  aditionalConfigHeader?: Record<string, any>;
  stream?: boolean;
  params?: Record<string, any>;
}

/**
 * Makes an HTTP request using Axios with authorization token and optional configurations.
 *
 * @param {WithToken} dataWithToken - Configuration object for the request.
 * @param {string} dataWithToken.baseUrl - The base URL of the API.
 * @param {string} dataWithToken.endpoint - The specific endpoint for the request.
 * @param {object} [dataWithToken.data] - The payload to be sent in the request body (for POST, PUT, PATCH).
 * @param {HttpMethod} [dataWithToken.method='GET'] - The HTTP method to use (GET, POST, PUT, DELETE, PATCH).
 * @param {boolean | string} [dataWithToken.content=false] - The content type for the request. Defaults to 'application/json'.
 * @param {string} dataWithToken.token - The authorization token to include in the request headers.
 * @param {Record<string, any>} [dataWithToken.aditionalConfigHeader] - Additional headers to include in the request.
 *
 * @returns {Promise<any>} - The response data from the API request.
 *
 * @throws {Error} - Throws an error if the provided HTTP method is invalid.
 * @throws {Error} - Throws an error if the Axios request fails.
 *
 * @example
 * // Example usage
 * const response = await apiWithToken({
 *   baseUrl: 'https://api.example.com',
 *   endpoint: 'users/123',
 *   method: 'GET',
 *   token: 'your-token-here'
 * });
 */
export const apiWithToken = async (dataWithToken: WithToken): Promise<any> => {
  const {
    baseUrl,
    endpoint,
    data,
    method = 'GET',
    content = false,
    token,
    aditionalConfigHeader,
    stream = false,
    params,
  } = dataWithToken;

  const url = `${baseUrl}/${endpoint}`;

  const config: AxiosRequestConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': content ? content : 'application/json',
      ...aditionalConfigHeader,
    },
    ...(params ? { params } : {}),
    ...(stream ? { responseType: 'stream' } : {}),
  };

  const methodsMap: Record<HttpMethod, Function> = {
    GET: () => axios.get(url, config),
    POST: () => axios.post(url, data, config),
    PUT: () => axios.put(url, data, config),
    DELETE: () => axios.delete(url, config),
    PATCH: () => axios.patch(url, data, config),
  };

  if (!methodsMap[method]) {
    throw new Error('There is no method');
  }
  return await methodsMap[method]();
};
