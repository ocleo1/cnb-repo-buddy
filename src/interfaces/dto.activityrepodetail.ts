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
 * @Source dto.ActivityRepoDetail
 */

import { DtoActivitySlugDetail } from './dto.activityslugdetail';
import { ConstantVisibility } from '../enums/constant.visibility';
export interface DtoActivityRepoDetail {
  /**
   * 公仓转私仓或仓库被删除后为 null
   */
  detail?: DtoActivitySlugDetail;
  /**
   * activity 发生时仓库的 path，这时的 path 是可以公开的
   */
  exposed_repo_path?: string;
  /**
   * 仓库是否封禁
   */
  freeze?: boolean;
  /**
   * 仓库是否不可访问（公仓转私仓或仓库被删除后不可访问）
   */
  repo_unaccessible?: boolean;
  time?: number;
  /**
   * 仓库可见性
   */
  visibility_level?: ConstantVisibility;
}
