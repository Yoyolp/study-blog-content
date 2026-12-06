/**
 * 游戏展示页数据源（纯内容）。
 *
 * 双仓模式下本文件由内容仓提供，`pnpm content:sync` 物化到代码仓 `src/data/games.ts`。
 * 页面展示与筛选规则由 `src/config/gamesConfig.ts` 控制。
 *
 * 注意：`src/utils/feature-data.ts` 直接 import 本文件的 `gamesData`，
 * 是构建期硬依赖，**文件与导出都必须存在**。
 *
 * 封面支持三种写法：
 * - src/assets 相对路径（走 Astro 图片管线自动优化为 webp/avif）；
 * - /public 绝对路径（如 "/assets/games/xxx.webp"，原样输出）；
 * - 远程 URL（https://…）。
 */
import type { GameItem } from "@/types/gamesConfig";

/** 游戏清单。迁移期间留空，尚未从旧站导入。 */
export const gamesData: GameItem[] = [];
