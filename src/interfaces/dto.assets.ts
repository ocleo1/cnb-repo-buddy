// @ts-nocheck
/* tslint:disable */

/*
 * -------------------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA CNB-API-GENERATE                        ##
 * ##                                                                     ##
 * ## AUTHOR: bapelin                                                     ##
 * ## SOURCE: https://cnb.woa.com/cnb/frontend-science/cnb-api-generate   ##
 * -------------------------------------------------------------------------
 * @Version 1.0.2
 * @Source dto.Assets
 */

export interface DtoAssets {
  /**
   * 资源内容类型。
   */
  content_type?: string;
  /**
   * 文件扩展信息。
   */
  ext?: Record<string, string>;
  /**
   * 文件名。
   */
  name?: string;
  /**
   * 资源路径。
   * @example /{slug}/-/assets/xxx/xxx/xxxx-xxx.png
   */
  path?: string;
  /**
   * 文件大小。
   */
  size?: number;
}
