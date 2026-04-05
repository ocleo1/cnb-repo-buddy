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
 * @Source dto.DockerModelConfig
 */

import { DtoGGUF } from './dto.gguf';
export interface DtoDockerModelConfig {
  architecture?: string;
  /**
   * Format the packaging format of the model file(s), currently the only supported value is gguf.
   */
  format?: string;
  /**
   * FormatVersion the version of the format
   */
  format_version?: string;
  gguf?: DtoGGUF;
  parameters?: string;
  quantization?: string;
  size?: string;
}
