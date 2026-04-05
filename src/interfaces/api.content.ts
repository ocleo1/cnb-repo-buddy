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
 * @Source api.Content
 */

import { ApiTreeEntry } from './api.treeentry';
export interface ApiContent {
  /**
   * 当内容为text时的实际内容（base64编码）。
   */
  content?: string;
  /**
   * 内容编码方式，仅当内容类型为blob时有效。枚举值：`base64`
   */
  encoding?: string;
  /**
   * 子项列表，当内容类型为tree时返回，否则为空。
   */
  entries?: ApiTreeEntry[];
  /**
   * LFS对象的下载URL，仅当内容类型为lfs时有效。
   */
  lfs_download_url?: string;
  /**
   * LFS对象的唯一标识符，仅当内容类型为lfs时有效。
   */
  lfs_oid?: string;
  /**
   * LFS对象的大小（字节），仅当内容类型为lfs时有效。
   */
  lfs_size?: number;
  /**
   * 内容名称（文件名或目录名）。
   */
  name?: string;
  /**
   * 内容在仓库中的完整路径。
   */
  path?: string;
  /**
   * Git对象的哈希值。
   */
  sha?: string;
  /**
   * 内容大小（字节）。
   */
  size?: number;
  /**
   * 内容类型。枚举值：`tree`、`blob`、`lfs`、`empty`
   */
  type?: string;
}
