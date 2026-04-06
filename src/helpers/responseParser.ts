import type { CnbRequestResult, ResponseError } from '@cnb/request';

const isObjectBody = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

const isErrorBody = (body: unknown): body is ResponseError =>
  isObjectBody(body) && Object.prototype.hasOwnProperty.call(body, 'errcode') && typeof body.errcode === 'number';

/**
 * 解析 Tauri fetch 响应并转换为标准的 CnbRequestResult 格式
 * @param response - Fetch 响应对象
 * @returns 标准的 CnbRequestResult 对象
 */
export async function parseResponse<T = unknown, E = unknown>(response: Response): Promise<CnbRequestResult<T, E>> {
  const responseHeaders: Record<string, string> = Object.fromEntries(response.headers.entries());

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (isErrorBody(body)) {
    const error = {
      code: typeof body.errcode === 'number' ? body.errcode : -1,
      message:
        typeof body.errmsg === 'string'
          ? body.errmsg
          : `HTTP ${response.status} ${response.statusText || 'unknown error'}`
    };

    return {
      status: response.status,
      result: null,
      error,
      headers: responseHeaders
    };
  }

  return {
    status: response.status,
    result: body as T,
    error: null,
    headers: responseHeaders
  };
}
