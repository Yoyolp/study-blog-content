/**
 * 技能页数据源（纯内容）。
 *
 * 双仓模式下本文件由内容仓提供，`pnpm content:sync` 物化到代码仓 `src/data/skills.ts`。
 * 页面展示与筛选规则由 `src/config/skillsConfig.ts` 控制。
 *
 * 注意：`src/utils/feature-data.ts` 直接 import 本文件的 `skillsData`，
 * 是构建期硬依赖，**文件与导出都必须存在**。
 */
import type { SkillItem } from "@/types/skillsConfig";

/** 技能清单。迁移期间留空，尚未从旧站导入。 */
export const skillsData: SkillItem[] = [];

/** 获取所有技能数据列表 */
export function getSkillsList(): SkillItem[] {
	return skillsData;
}
