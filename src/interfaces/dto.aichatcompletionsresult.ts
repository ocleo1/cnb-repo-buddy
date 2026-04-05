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
 * @Source dto.AiChatCompletionsResult
 */

import { DtoAiChatCompletionsChoice } from './dto.aichatcompletionschoice';
export interface DtoAiChatCompletionsResult {
  /**
   * 选择
   */
  choices?: DtoAiChatCompletionsChoice[];
  /**
   * 创建时间
   */
  created?: number;
  /**
   * ID
   */
  id?: string;
  /**
   * 模型
   */
  model?: string;
  /**
   * 对象
   */
  object?: string;
}
