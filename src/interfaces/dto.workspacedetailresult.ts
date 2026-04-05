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
 * @Source dto.WorkspaceDetailResult
 */

export interface DtoWorkspaceDetailResult {
  /**
   * CodeBuddy 国际版客户端 remote-ssh 访问 schema 地址
   */
  codebuddy?: string;
  /**
   * CodeBuddy 国内版客户端 remote-ssh 访问 schema 地址
   */
  codebuddycn?: string;
  /**
   * Cursor 客户端 remote-ssh 访问 schema 地址
   */
  cursor?: string;
  /**
   * jetbrains 系列 ide 的 jetbrains gateway 访问 schema 地址，环境内有安装 JetBrains 系列 ide 才会有
   */
  jetbrains?: Record<string, string>;
  /**
   * 选择入口页面 url
   */
  jumpUrl?: string;
  /**
   * remote-ssh 连接地址
   */
  remoteSsh?: string;
  /**
   * ssh 登录命令
   */
  ssh?: string;
  /**
   * VSCode 客户端 remote-ssh 访问 schema 地址
   */
  vscode?: string;
  /**
   * Vscode 预览版客户端 remote-ssh 访问 schema 地址
   */
  'vscode-insiders'?: string;
  /**
   * WebIDE 访问 url
   */
  webide?: string;
}
