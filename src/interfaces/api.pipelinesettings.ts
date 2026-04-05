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
 * @Source api.PipelineSettings
 */

export interface ApiPipelineSettings {
  /**
   * 是否允许仓库按照.cnb.yml配置自动触发云原生构建。
   */
  auto_trigger?: boolean;
  /**
   * 是否允许本仓Fork出来的仓库按照.cnb.yml配置自动触发云原生构建。
   */
  forked_repo_auto_trigger?: boolean;
}
