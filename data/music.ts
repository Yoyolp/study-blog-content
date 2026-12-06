/**
 * 侧栏音乐本地曲目数据源。
 *
 * 双仓模式下本文件由内容仓提供，`pnpm content:sync` 物化到代码仓 `src/data/music.ts`。
 *
 * 注意：`src/config/musicConfig.ts` 直接 import 本文件的 `musicTracks`，
 * 这是构建期硬依赖，**文件与导出都必须存在**，否则整站构建失败。
 *
 * 遵循「零额外负担」原则：配置与数据解耦，此处专用于管理本地曲目列表。
 * 当前站点使用 `provider: meting`（远端歌单），因此本地列表留空；
 * 改用 `provider: local` 时在此追加曲目即可：
 * - id: 唯一标识
 * - title: 曲目标题
 * - artist: 艺术家（可选）
 * - cover: 封面图地址（可选；推荐相对 /src，亦支持 /public 或绝对 URL）
 * - source: 音频文件地址（相对 /public 或绝对 URL）
 * - duration: 曲目时长（秒，可选）
 */
import type { TrackDescriptor } from "@/types/musicConfig";

/** 本地曲目清单。当前走 meting 远端歌单，故留空。 */
export const musicTracks: readonly TrackDescriptor[] = [];
