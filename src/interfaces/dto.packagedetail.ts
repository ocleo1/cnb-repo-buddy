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
 * @Source dto.PackageDetail
 */

import { DtoCommonRegistryPackageDetail } from './dto.commonregistrypackagedetail';
import { DtoContainerPackageDetail } from './dto.containerpackagedetail';
import { DtoDockerModelPackageDetail } from './dto.dockermodelpackagedetail';
import { DtoChartPackageDetail } from './dto.chartpackagedetail';
export interface DtoPackageDetail {
  cargo?: DtoCommonRegistryPackageDetail;
  composer?: DtoCommonRegistryPackageDetail;
  conan?: DtoCommonRegistryPackageDetail;
  docker?: DtoContainerPackageDetail;
  dockermodel?: DtoDockerModelPackageDetail;
  generic?: DtoCommonRegistryPackageDetail;
  helm?: DtoChartPackageDetail;
  maven?: DtoCommonRegistryPackageDetail;
  npm?: DtoCommonRegistryPackageDetail;
  nuget?: DtoCommonRegistryPackageDetail;
  ohpm?: DtoCommonRegistryPackageDetail;
  pypi?: DtoCommonRegistryPackageDetail;
}
