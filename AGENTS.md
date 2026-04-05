# CNB Repo Buddy 规范

## 项目结构

```
├── src
│   ├── apis                # 接口。自动生成，勿手动修改
│   ├── assets              # 静态资源
│   ├── enums               # 接口参数枚举。自动生成，勿手动修改
│   ├── interfaces          # 接口类型定义。自动生成，勿手动修改
│   ├── utils               # 工具函数
│   ├── helpers             # 辅助函数
│   ├── types               # 公共类型定义
```

1. 必须先使用 TDesign 组件，当前组件不满足时，再考虑开发组件
2. 开发组件必须使用 `/tdesign-mcp-server/tdesign-assistant` 命令
3. 单个文件不超过 350 行，否则必须拆分
4. 文件名使用小驼峰（camelCase）命名。当文件是 React 组件是，用大驼峰命名（PascalCase）
