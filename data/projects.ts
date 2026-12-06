/**
 * 项目页数据源（纯内容）。
 *
 * 双仓模式下本文件由内容仓提供，`pnpm content:sync` 物化到代码仓 `src/data/projects.ts`。
 * 页面展示与筛选规则由 `src/config/projectsConfig.ts` 控制。
 *
 * 注意：`src/utils/feature-data.ts` 直接 import 本文件的 `projectsData`，
 * 是构建期硬依赖，**文件与导出都必须存在**。
 */
import type { ProjectItem } from "@/types/projectsConfig";

/** 项目清单。迁移期间留空，尚未从旧站导入。 */
export const projectsData: ProjectItem[] = [];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
