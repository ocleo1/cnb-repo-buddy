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
 * @Source dto.AiChatCompletionsReq
 */

import { DtoMessage } from './dto.message';
export interface DtoAiChatCompletionsReq {
  /**
   * 对话内容
   */
  messages?: DtoMessage[];
  /**
   * 模型名称
   */
  model?: string;
  /**
   * 是否流式返回结果，部分模型可能不支持非流式
   */
  stream?: boolean;
}
