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
 * @Source git_woa_com_cnb_monorepo_platform_service-api_internal_models_artifactory_dto.Tag
 */

import { DtoCommonRegistryTag } from './dto.commonregistrytag';
import { DtoContainerTag } from './dto.containertag';
import { DtoDockerModelTag } from './dto.dockermodeltag';
import { DtoChartTag } from './dto.charttag';
export interface GitWoaComCnbMonorepoPlatformServiceApiInternalModelsArtifactoryDtoTag {
  cargo?: DtoCommonRegistryTag[];
  composer?: DtoCommonRegistryTag[];
  conan?: DtoCommonRegistryTag[];
  docker?: DtoContainerTag[];
  dockermodel?: DtoDockerModelTag[];
  generic?: DtoCommonRegistryTag[];
  helm?: DtoChartTag[];
  maven?: DtoCommonRegistryTag[];
  npm?: DtoCommonRegistryTag[];
  nuget?: DtoCommonRegistryTag[];
  ohpm?: DtoCommonRegistryTag[];
  package?: string;
  pypi?: DtoCommonRegistryTag[];
}
