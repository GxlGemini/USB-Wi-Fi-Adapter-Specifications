# 无线网卡规格对照

React + Vite 产品规格对照页面，支持产品图片和放大预览。

## 本地运行

```sh
npm ci
npm run dev
```

## Cloudflare Pages 部署

- 构建命令：`npm run build`
- 构建输出目录：`dist`
- 根目录：仓库根目录

页面在构建时通过 Vite 导入图片，不依赖 `/api/images` 或常驻 Node.js 服务器，也不需要 Gemini API 密钥。原来的 Express 目录扫描接口只在运行本地服务器时可用，不能用于 Pages 静态部署。

## 添加或替换产品图片

将图片提交到仓库根目录下对应的型号文件夹：

| 页面型号 | 图片目录 |
| --- | --- |
| AD081 | `uploads/AD081/` |
| AD081S | `uploads/AD081S/` |
| AD082 | `uploads/AD082/` |
| AD083 | `uploads/AD083/` |
| AD085 | `uploads/AD085/` |
| AD085s | `uploads/AD085s/` |
| AD086 | `uploads/AD086/` |
| AD087 | `uploads/AD087/` |
| AD089 | `uploads/AD089/` |

目录名必须与页面型号大小写一致，尤其注意 `AD085s` 的小写 `s`。图片文件名可以自定义；支持 png、jpg、jpeg、gif、webp、bmp、svg（扩展名支持全小写或全大写）。每个目录有多张图片时，按文件名排序使用第一张，建议每个型号只保留一张展示图。

新增或替换图片后，需要提交到 GitHub 并重新构建部署。仅将文件放在自己的电脑中，或点击“刷新页面”，不会更新线上图片。使用 Pages Git 集成时，部署分支的新提交会触发构建（以项目部署设置为准）。

## 检查与构建

```sh
npm run lint
npm run build
```

`dist` 包含可直接部署的页面和产品图片。

如需使用原有的独立 Node.js 服务器：先执行 `npm run build:server`，再在设置 `NODE_ENV=production` 后执行 `npm start`。Cloudflare Pages 不需要此步骤。
