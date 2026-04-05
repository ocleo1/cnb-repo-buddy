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
 * @Source dto.MissionViewGroup
 */

import { DtoMissionViewGroupCustom } from './dto.missionviewgroupcustom';
import { DtoMissionViewSortOrder } from '../enums/dto.missionviewsortorder';
export interface DtoMissionViewGroup {
  customOrders?: DtoMissionViewGroupCustom;
  customVisible?: DtoMissionViewGroupCustom;
  expendedList?: unknown[];
  field?: string;
  order?: DtoMissionViewSortOrder;
}
