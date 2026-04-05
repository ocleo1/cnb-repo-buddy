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
 * @Source api.PullFile
 */

export interface ApiPullFile {
  /**
   * 新增行数。
   */
  additions?: number;
  /**
   * 文件的Blob对象访问地址。
   */
  blob_url?: string;
  /**
   * 文件内容访问地址。
   */
  contents_url?: string;
  /**
   * 删除行数。
   */
  deletions?: number;
  /**
   * 文件名称。
   */
  filename?: string;
  /**
   * 文件的差异补丁内容。
   */
  patch?: string;
  /**
   * 文件的原始内容访问地址。
   */
  raw_url?: string;
  /**
   * 文件的提交哈希值。
   */
  sha?: string;
  /**
   * 文件更改状态。枚举值：`add`,`modify`,`delete`,`rename`,`copy`
   */
  status?: string;
}
