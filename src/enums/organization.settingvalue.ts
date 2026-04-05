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
 * @Source organization.SettingValue
 */

/**
 * 配置值，内容为枚举的组合，英文逗号分割
 */
export enum OrganizationSettingValue {
  /* DisableOrganizationReadme 是否关闭组织介绍页, 以组织设置为准 */
  DisableOrganizationReadme = 'disable_organization_readme',
  /* CloudNativeDevOnly 仅可使用云原生开发, 以组织设置为准 */
  CloudNativeDevOnly = 'cloud_native_dev_only',
  /* UseRootGroupBranchProtectionOnly 支持重写分支保护规则，打开时，如果保护分支规则有冲突的时候，可以覆盖根组织的规则 */
  UseRootGroupBranchProtectionOnly = 'user_root_group_branch_protection_only',
  /* ForbidRedefineBranchProtection 打开后，禁止仓库修改保护分支规则，以根组织设置为准 */
  ForbidRedefineBranchProtection = 'forbid_redefine_branch_protection',
  /* EnableTAPDAccess 打开后，允许 TAPD 访问组织下的资源, 以组织设置为准 */
  EnableTAPDAccess = 'enable_tapd_access',
  /* EnableShowPrivateMissionWaterMark 打开后，私有任务集会显示水印 */
  EnableShowPrivateMissionWaterMark = 'enable_show_private_mission_water_mark',
  /* PreventOrganizationCreation 禁止创建组织 */
  PreventOrganizationCreation = 'prevent_organization_creation',
  /* PreventRepositoryCreation 禁止创建仓库 */
  PreventRepositoryCreation = 'prevent_repository_creation',
  /* PreventMissionCreation 禁止创建任务集 */
  PreventMissionCreation = 'prevent_mission_creation',
  /* PreventRegistryCreation 禁止创建制品库 */
  PreventRegistryCreation = 'prevent_registry_creation',
  /* DisableInvitation 禁止邀请成员 */
  DisableInvitation = 'disable_invitation',
  /* PreventVisibilityModification 禁止修改资源可见性 */
  PreventVisibilityModification = 'prevent_visibility_modification',
  /* PreventResourceDeletion 禁止删除资源 */
  PreventResourceDeletion = 'prevent_resource_deletion',
  /* PreventRepositoryArchival 禁止归档仓库 */
  PreventRepositoryArchival = 'prevent_repository_archival',
  /* PreventOrganizationTransfer 禁止转移组织 */
  PreventOrganizationTransfer = 'prevent_organization_transfer',
  /* PreventRepositoryTransfer 禁止转移仓库 */
  PreventRepositoryTransfer = 'prevent_repository_transfer',
  /* PreventMissionTransfer 禁止转移任务集 */
  PreventMissionTransfer = 'prevent_mission_transfer',
  /* PreventRegistryTransfer 禁止转移制品库 */
  PreventRegistryTransfer = 'prevent_registry_transfer',
  /* UseGroupGitQuota 是否使用组织的仓库配额 */
  UseGroupGitQuota = 'use_group_git_quota',
  /* UseGroupGitObjectLimit 是否使用组织的仓库对象限制 */
  UseGroupGitObjectLimit = 'use_group_git_object_limit',
  /* enableAddMemberOnlyRoot 开启后, 仅根组织管理员和负责人可添加成员加入根组织下所有子组织和仓库 */
  enableAddMemberOnlyRoot = 'enable_add_member_only_root',
  /* UseRootGroupGitPushLimit 开启根组织推送限制选项 */
  UseRootGroupGitPushLimit = 'use_root_group_git_push_limit',
  /* enableAddMember 开启后, 允许子组织管理员和负责人添加成员到其负责的组织/仓库/制品库/任务集 */
  enableAddMember = 'enable_add_member',
  /* enableChangeMemberRoleOnlyRoot 开启后, 仅根组织管理员和负责人可修改成员角色 */
  enableChangeMemberRoleOnlyRoot = 'enable_change_member_role_only_root',
  /* enableOtherGroupNPCAddComment 开启后, 允许其他根组织的npc在根组织内增加评论 */
  enableOtherGroupNPCAddComment = 'enable_other_group_npc_add_comment'
}
