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
 * @Source dto.AiChatCompletionsChoice
 */

import { DtoMessage } from './dto.message';
export interface DtoAiChatCompletionsChoice {
  /**
   * 结束原因
   */
  finish_reason?: string;
  /**
   * 索引
   */
  index?: number;
  /**
   * 消息
   */
  message?: DtoMessage;
}
