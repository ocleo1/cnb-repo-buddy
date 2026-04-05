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
 * @Source dto.PackageType
 */

export enum DtoPackageType {
  /* PackageTypeArtifactory 仓库下的制品 */
  PackageTypeArtifactory = 'all',
  /* PackageTypeDocker 容器制品，由 container 兼容 */
  PackageTypeDocker = 'docker',
  /* PackageTypeHelm helm chart 制品，由 chart 兼容 */
  PackageTypeHelm = 'helm',
  /* PackageTypeDockerModel docker model 制品 */
  PackageTypeDockerModel = 'docker-model',
  /* PackageTypeDockerModelAlias docker model 制品别名 */
  PackageTypeDockerModelAlias = 'dockermodel',
  /* PackageTypeNpm  npm  制品 */
  PackageTypeNpm = 'npm',
  /* PackageTypeMaven maven  制品 */
  PackageTypeMaven = 'maven',
  /* PackageTypeOhpm  ohpm 制品 */
  PackageTypeOhpm = 'ohpm',
  /* PackageTypePypi  pypi 制品 */
  PackageTypePypi = 'pypi',
  /* PackageTypeComposer  composer 制品 */
  PackageTypeComposer = 'composer',
  /* PackageTypeNuget  nuget 制品 */
  PackageTypeNuget = 'nuget',
  /* PackageTypeConan conan 制品 */
  PackageTypeConan = 'conan',
  /* PackageTypeCargo cargo 制品 */
  PackageTypeCargo = 'cargo',
  /* PackageTypeGeneric 通用制品 */
  PackageTypeGeneric = 'generic'
}
