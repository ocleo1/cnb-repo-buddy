import { CnbRequest } from './cnb';

import type { AxiosRequestConfig } from 'axios';

const timeout = 10000; // 客户端10秒超时

const CnbFetcher = new CnbRequest({
  baseURL: process.env.CNB_API_ENDPOINT,
  timeout
});

export default CnbFetcher;

export function createHeaders(): AxiosRequestConfig['headers'] {
  return {
    Authorization: `Bearer ${process.env.CNB_TOKEN}`,
    Accept: 'application/vnd.cnb.api+json'
  };
}
