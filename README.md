# 内容仓 · 超级玉米人的博客

本仓库是与主题仓分离的**内容仓**，存放文章、站点配置、图片与字体。

主题仓：[LyraVoid/Shirone](https://github.com/LyraVoid/Shirone)

## 目录结构

```
config/      站点配置（YAML，按需覆盖主题默认值）
content/     文章与页面文案
  posts/       文章（Markdown / MDX）
  spec/        关于页等独立页面文案
  series/      系列连载
  moments/     说说
  snippets/    代码片段
data/        结构化数据（友链、项目、技能等）
assets/      参与构建压缩的图片与字体
  images/      横幅、头像
  fonts/       本地字体文件
public/      原样发布的静态文件
```

## 本地写作

在主题仓目录执行：

```powershell
pnpm.cmd dev
```

`dev` 会自动同步本仓库内容并启动开发服务器。边写边看时另开一个终端：

```powershell
pnpm.cmd content:watch
```

## 新增文章

在 `content/posts/` 下新建 `.md`，最小 frontmatter：

```yaml
---
title: 文章标题
published: 2026-12-05
description: 列表页显示的摘要
tags: [ctf, pwn]
category: ctf
draft: false
---
```

多图文章建议用「目录 + index.md」形态，图片放同目录，正文用 `./imgs/xxx.png` 引用。

## 配置优先级

`config/*.yaml` 只需写要改的字段，未声明的沿用主题默认值。
但 `nav-bar.yaml`、`sidebar.yaml` 这类列表配置是**整体替换**，需要写全。

改完配置可在主题仓校验：

```powershell
pnpm.cmd content:validate
```
