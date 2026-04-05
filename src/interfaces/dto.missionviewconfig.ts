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
 * @Source dto.MissionViewConfig
 */

import { DtoMissionViewFieldConfig } from './dto.missionviewfieldconfig';
import { DtoMissionViewGroup } from './dto.missionviewgroup';
import { DtoMissionViewSelector } from './dto.missionviewselector';
import { DtoMissionViewSort } from './dto.missionviewsort';
import { DtoMissionViewType } from '../enums/dto.missionviewtype';
export interface DtoMissionViewConfig {
  /**
   * 字段配置
   */
  fields?: DtoMissionViewFieldConfig[];
  /**
   * 分组信息
   */
  group?: DtoMissionViewGroup;
  /**
   * 视图唯一标识
   */
  id?: string;
  /**
   * 筛选条件
   */
  selectors?: DtoMissionViewSelector[];
  /**
   * 排序条件
   */
  sorts?: DtoMissionViewSort[];
  /**
   * 视图类型
   */
  type?: DtoMissionViewType;
}
