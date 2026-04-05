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
 * @Source api.CommitDiffFilePatch
 */

export interface ApiCommitDiffFilePatch {
  /**
   * 新增行数。
   */
  additions?: number;
  /**
   * 删除行数。
   */
  deletions?: number;
  /**
   * 文件权限模式。
   */
  mode?: string;
  /**
   * 文件名。
   */
  name?: string;
  /**
   * Git差异补丁内容。
   */
  patch?: string;
  /**
   * 文件路径。
   */
  path?: string;
  /**
   * 重命名前的原文件名。
   */
  previous_filename?: string;
  /**
   * 重命名前的文件权限模式。
   */
  previous_mode?: string;
  /**
   * 文件变更状态。枚举值：`added`,`modified`,`deleted`,`renamed`,`copied`
   */
  status?: string;
}
