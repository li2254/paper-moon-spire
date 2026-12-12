[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/li2254/paper-moon-spire/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/li2254/paper-moon-spire/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

# 纸月塔 Paper Moon Spire

纸艺剪纸风 roguelike 卡牌构筑游戏。月亮是纸折的，塔也是——你扮演小小折纸师，
带着十张牌与一盏月坠，沿分支地图爬上十五层纸塔，最后面对织月者。
**死亡即整局结束**，每一局的牌组都由你亲手折成。

> Paper Moon Spire is an original papercraft roguelike deckbuilder. Climb a
> 15-floor branching map (battles, elites, events, shops, rests, boss),
> fight turn-based card battles against readable enemy intents, draft from
> 34 collectible cards across poison / multi-hit / discard archetypes, and
> collect 9 relics. Death ends the run. Runs fully offline from static files.

## 怎么玩

桌面浏览器直接打开 `game/index.html` 即可（离线、零网络请求、无外部资源）。

- **地图**：点击发光节点前进。⚔战斗 / 💀精英（掉遗物）/ ？事件 / 🛒商店 / 🔥休息 / 🌕Boss，
  共 15 层两幕，第二幕起敌人更强。
- **战斗**：每回合 3 点能量、抽 5 张牌。敌人头顶气泡预告意图（攻击数值/防御/强化/负面状态），
  先看意图再出牌。点击手牌选中，再点敌人打出攻击牌；自身牌再点一次确认。
  弃牌堆洗回抽牌堆，手牌上限 10。
- **状态**：格挡抵挡伤害；易伤使受到的攻击伤害 +50%；虚弱使攻击伤害 -25%；
  力量使每段攻击 +N；中毒每回合开始掉血并递减。
- **构筑**：胜利后奖励三选一加牌（也可跳过保持精简）；商店买卡/买遗物/删牌；
  休息回血或升级一张牌；事件奇遇抉择。流派：叠毒（毒针/毒扇/淬毒/毒爆）、
  多段+力量（风车刃/千鹤/磨刃）、弃牌（碎纸爆/碎纸守）、格挡（镜折/纸甲）。
- **操作**：鼠标点击；数字键 1–9 选牌；空格/回车结束回合；Esc 取消/暂停；M 静音。
  音效为 WebAudio 合成，无外部音频文件。
- **种子**：标题界面可填种子，或 URL 加 `?seed=任意字符串` 复现同一局。
  最佳成绩保存在浏览器本地。

## 内容量

- 可收集卡 **34 张**（攻击/技能/能力三类，普通/罕见/稀有三档，全部可升级）+ 起始牌组 10 张
- 遗物 **9 件**（开局格挡、首回合能量/多抽、攻击增伤、战后回血、生命上限、金币、反伤等）
- 敌人 **8 种**普通 + **2 种精英** + **Boss 织月者**（蓄力重击循环），意图全部可读
- 事件 4 种、商店/休息/奖励/结算完整闭环

## 截图预设（真实局面，非假图）

`game/index.html?shot=map|combat|reward|boss` 用真实规则推进到对应局面：
分支地图、双敌战斗（手牌/能量/意图/中毒易伤）、精英奖励三选一、Boss 战。
`?autotest=1`（或 `?autotest=<种子>`）会以贪心策略自动打完整局并输出结果 JSON。

## 结构

```
main.ts                 Node 入口：暂存 game/+screenshots/ 到 dist/ 并写 dossier.json
vendor/makefun-game.ts  官方 kit 原样文件
game/index.html         游戏本体（单文件，HTML/CSS/JS，SVG 纸艺角色）
screenshots/            4 张真实渲染截图（1280×800 JPG）
LICENSE                 MIT
transcripts.tar.gz      构建会话 transcripts bundle
```

全部美术为代码内 SVG/CSS 程序化绘制，名字、卡牌、敌人、音效均为原创。
