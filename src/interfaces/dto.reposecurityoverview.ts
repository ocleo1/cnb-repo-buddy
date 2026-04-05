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
 * @Source dto.RepoSecurityOverview
 */

import { DtoCodeIssueSummary } from './dto.codeissuesummary';
import { DtoCodeLicenseOverview } from './dto.codelicenseoverview';
import { DtoCodeSensitiveSummary } from './dto.codesensitivesummary';
import { DtoCodeVulOverview } from './dto.codevuloverview';
import { DtoRepoSecurityRiskCnt } from './dto.reposecurityriskcnt';
export interface DtoRepoSecurityOverview {
  code_issue?: DtoCodeIssueSummary;
  code_license?: DtoCodeLicenseOverview;
  code_sensitive?: DtoCodeSensitiveSummary;
  code_vulnerability?: DtoCodeVulOverview;
  risk_cnt?: DtoRepoSecurityRiskCnt;
}
