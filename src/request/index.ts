import { CnbRequest } from './cnb';

export const baseURL = 'https://api.cnb.cool';
const timeout = 10000; // 客户端10秒超时

const CnbFetcher = new CnbRequest({
  baseURL,
  timeout
});

export default CnbFetcher;

export function createHeaders(token: string): Record<string, string> {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.cnb.api+json'
  };
}
