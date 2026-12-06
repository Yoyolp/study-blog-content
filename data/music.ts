/**
 * 侧栏音乐本地曲目数据源。
 *
 * 双仓模式下本文件由内容仓提供，`pnpm content:sync` 物化到代码仓 `src/data/music.ts`。
 *
 * 注意：`src/config/musicConfig.ts` 直接 import 本文件的 `musicTracks`，
 * 这是构建期硬依赖，**文件与导出都必须存在**，否则整站构建失败。
 *
 * 数据来自原 Mizuki 博客 `src/components/widgets/music-player/constants.ts`
 * 的 `LOCAL_PLAYLIST`（原站 `musicPlayerConfig.mode = "local"`）。
 * 原文件里另外 3 首（ひとり上手 / 眩耀夜行 / 春雷の頃）是注释掉的，此处同样不启用。
 *
 * 字段映射（Mizuki → Shirone）：
 * - `url`  → `source`（本地路径，构建时会自动补上前导 `/`）
 * - `cover`→ `cover`（同上）
 * - `title`/`artist` 原样；
 * - `duration` 原站全部填 0（交给播放器读元数据），因此这里省略。
 *
 * 音频与封面在内容仓 `public/assets/music/{url,cover}/`，
 * 同步后位于站点 `/assets/music/{url,cover}/`。
 */
import type { TrackDescriptor } from "@/types/musicConfig";

/** 本地曲目清单，顺序即播放顺序。 */
export const musicTracks: readonly TrackDescriptor[] = [
	{
		id: "nanahira",
		title: "ジャスト・ライト・スロウ-ななひら",
		artist: "Nanahira",
		cover: "assets/music/cover/covers_nanahira.jpg",
		source: "assets/music/url/nanahira.mp3",
	},
	{
		id: "coloryournight",
		title: "Color Your Night",
		artist:
			"Lotus Juice; 高橋あず美; アトラスサウンドチーム; ATLUS GAME MUSIC; ",
		cover: "assets/music/cover/covers_coloryournight.jpg",
		source: "assets/music/url/coloryournight.mp3",
	},
	{
		id: "dazbee",
		title: "口笛で愛は歌えない",
		artist: "Dazbee",
		cover: "assets/music/cover/dazbee.webp",
		source: "assets/music/url/dazbee.mp3",
	},
	{
		id: "beautifultrick",
		title: "Beautiful Trick",
		artist: "FELT",
		cover: "assets/music/cover/cover_beautifultrick.jpg",
		source: "assets/music/url/beautifultrick.mp3",
	},
	{
		id: "mistymemory",
		title: "Misty Memory (Night Version)",
		artist: "塞壬唱片-MSR,Elvin Shen,ZT",
		cover: "assets/music/cover/covers_mistymemory.jpg",
		source: "assets/music/url/mistymemory.mp3",
	},
];
