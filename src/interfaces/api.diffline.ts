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
 * @Source api.DiffLine
 */

export interface ApiDiffLine {
  /**
   * 实际内容文本。
   */
  content?: string;
  /**
   * 左侧（原版本）的行号。
   */
  left_line_number?: number;
  /**
   * 差异行的前缀符号。
   */
  prefix?: string;
  /**
   * 右侧（新版本）的行号。
   */
  right_line_number?: number;
  /**
   * 枚举值：`context`,`addition`,`deletion`,`context_eofnl`,`add_eofnl`,`del_eofnl`,`file_header`,`hunk_header`,`binary`
   */
  type?: string;
}
