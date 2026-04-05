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
 * @Source api.PullReviewComment
 */

import { ApiUserInfo } from './api.userinfo';
import { ApiDiffLine } from './api.diffline';
import { GitWoaComCnbMonorepoGitInternalAppGitServiceBffApiSceneReaction } from './git_woa_com_cnb_monorepo_git_internal_app_git_service_bff_api.scenereaction';
export interface ApiPullReviewComment {
  /**
   * 评论的作者信息。
   */
  author?: ApiUserInfo;
  /**
   * 评论的具体内容。
   */
  body?: string;
  /**
   * 评论所基于的提交哈希值。
   */
  commit_hash?: string;
  /**
   * 评论的创建时间。
   */
  created_at?: string;
  /**
   * 评论关联的差异块信息。
   */
  diff_hunk?: ApiDiffLine[];
  /**
   * 评论结束行号，subject_type=line时有效。
   */
  end_line?: number;
  /**
   * 评论结束位置的代码版本侧。枚举值：`left`,`right`
   */
  end_side?: string;
  /**
   * 评论的唯一标识符。
   */
  id?: string;
  /**
   * 评论所在文件的路径。示例值：`src/main.go`
   */
  path?: string;
  /**
   * Reaction 数量列表。
   */
  reactions?: GitWoaComCnbMonorepoGitInternalAppGitServiceBffApiSceneReaction[];
  /**
   * 回复的父评论ID，如果是回复评论则不为空。
   */
  reply_to_comment_id?: string;
  /**
   * 所属Review的唯一标识符。
   */
  review_id?: string;
  /**
   * Review的状态。枚举值：`approved`,`changes_requested`,`commented`,`dismissed`,`pending`
   */
  review_state?: string;
  /**
   * 评论起始行号，subject_type=line时有效。
   */
  start_line?: number;
  /**
   * 评论起始位置的代码版本侧。枚举值：`left`,`right`
   */
  start_side?: string;
  /**
   * 评论对象类型。枚举值：`line`,`file`
   */
  subject_type?: string;
  /**
   * 评论的最后更新时间。
   */
  updated_at?: string;
}
