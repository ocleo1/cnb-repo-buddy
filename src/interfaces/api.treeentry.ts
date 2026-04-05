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
 * @Source api.TreeEntry
 */

export interface ApiTreeEntry {
  /**
   * 对象名称（文件名或目录名）。
   */
  name?: string;
  /**
   * 对象在仓库中的完整路径。
   */
  path?: string;
  /**
   * Git对象的哈希值。
   */
  sha?: string;
  /**
   * 对象类型。枚举值：`tree`,`blob`,`link`,`submodule`
   */
  type?: string;
}
