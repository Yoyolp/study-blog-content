/**
 * 友情链接数据配置（结构与 Mizuki 同款，便于互相迁移）。
 *
 * 双仓模式下本文件由内容仓提供，`pnpm content:sync` 物化到代码仓 `src/data/friends.ts`。
 *
 * 注意：`FriendCard.svelte` / `FriendSection.svelte` 从本文件 import `FriendItem`，
 * `src/pages/friends.astro` import `getFriendsList`，因此**接口与函数必须保留**。
 *
 * 添加友链：在 friendsData 中追加一项即可，页面 / 筛选标签自动生成。
 * tags 会聚合为页面顶部的筛选 chip（OR 命中：选中多个标签时命中任一即显示）。
 */
export interface FriendItem {
	id: number;
	title: string;
	imgurl: string;
	desc: string;
	siteurl: string;
	tags: string[];
}

// 友情链接数据。迁移期间留空，尚未从旧站导入。
export const friendsData: FriendItem[] = [
	{
    	id: 1,
    	title: "Mizuki",
    	imgurl: "https://avatars.githubusercontent.com/u/…",
    	desc: "Another Fuwari-based blog theme with docs",
    	siteurl: "https://mizuki.mysqil.com",
    	tags: ["Blog", "Theme"],
	},
	{
    	id: 2,
    	title: "Shirone",
    	imgurl: "https://avatars.githubusercontent.com/u/…",
    	desc: "Another Fuwari-based blog theme with docs",
    	siteurl: "https://docs.shirone.mysqil.com",
    	tags: ["Blog", "Theme"],
	},
];

// 获取所有友情链接数据（稳定顺序，测试可复现）
export function getFriendsList(): FriendItem[] {
	return friendsData;
}

// 获取随机排序的友情链接数据（避免固定排序，按需使用）
export function getShuffledFriendsList(): FriendItem[] {
	const shuffled = [...friendsData];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}
