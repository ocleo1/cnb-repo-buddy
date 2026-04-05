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
 * @Source dto.TagDetail
 */

import { DtoCommonRegistryTagDetail } from './dto.commonregistrytagdetail';
import { DtoConanRegistryTagDetail } from './dto.conanregistrytagdetail';
import { DtoContainerTagDetail } from './dto.containertagdetail';
import { DtoDockerModelTagDetail } from './dto.dockermodeltagdetail';
import { DtoChartTagDetail } from './dto.charttagdetail';
import { DtoPyPIRegistryTagDetail } from './dto.pypiregistrytagdetail';
export interface DtoTagDetail {
  cargo?: DtoCommonRegistryTagDetail;
  composer?: DtoCommonRegistryTagDetail;
  conan?: DtoConanRegistryTagDetail;
  docker?: DtoContainerTagDetail;
  dockermodel?: DtoDockerModelTagDetail;
  generic?: DtoCommonRegistryTagDetail;
  helm?: DtoChartTagDetail;
  maven?: DtoCommonRegistryTagDetail;
  npm?: DtoCommonRegistryTagDetail;
  nuget?: DtoCommonRegistryTagDetail;
  ohpm?: DtoCommonRegistryTagDetail;
  pypi?: DtoPyPIRegistryTagDetail;
}
