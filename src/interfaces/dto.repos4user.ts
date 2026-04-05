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
 * @Source dto.Repos4User
 */

import { ConstantAccessRole } from '../enums/constant.accessrole';
import { ConstantRepoDisplayModule } from './constant.repodisplaymodule';
import { FlagsRepo } from '../enums/flags.repo';
import { DtoSlugs } from './dto.slugs';
import { DtoRepoLanguage } from './dto.repolanguage';
import { ConvertNullTime } from './convert.nulltime';
import { ConstantRepoStatus } from '../enums/constant.repostatus';
import { ConstantVisibility } from '../enums/constant.visibility';
export interface DtoRepos4User {
  access?: ConstantAccessRole;
  created_at?: string;
  description?: string;
  display_module?: ConstantRepoDisplayModule;
  flags?: FlagsRepo;
  fork_count?: number;
  /**
   * 预留
   */
  forked_from_repo?: DtoSlugs;
  freeze?: boolean;
  id?: string;
  /**
   * 仓库程序语言，预留
   */
  language?: string;
  /**
   * 仓库语言
   */
  languages?: DtoRepoLanguage;
  /**
   * 最新代码更新人姓名
   */
  last_update_nickname?: string;
  /**
   * 最新代码更新人账户名
   */
  last_update_username?: string;
  /**
   * 最新代码更新时间
   */
  last_updated_at?: ConvertNullTime;
  license?: string;
  mark_count?: number;
  name?: string;
  /**
   * 开启的issue数
   */
  open_issue_count?: number;
  /**
   * 开启的pull request数
   */
  open_pull_request_count?: number;
  /**
   * 完整仓库路径
   */
  path?: string;
  pinned?: boolean;
  pinned_time?: string;
  /**
   * 第二语言
   */
  second_languages?: DtoRepoLanguage;
  site?: string;
  star_count?: number;
  star_time?: string;
  stared?: boolean;
  status?: ConstantRepoStatus;
  tags?: {
    name?: string;
  }[];
  topics?: string;
  updated_at?: string;
  visibility_level?: ConstantVisibility;
  web_url?: string;
}
