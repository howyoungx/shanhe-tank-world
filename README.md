# 山河 · 缸中世界

一间很暗的展厅里放着一只玻璃缸，缸里是按真实高程做的优胜美地山谷（比例 1 : 12 800）。你在缸外当神：抓云、挤雨、打闪电、吹风、起雾、拖太阳、拨季节。你挤下的那场雨会顺着真实地形汇流，几十秒后把快断流的瀑布叫醒。双击地面可以穿过玻璃进缸，像 FPV 无人机一样贴着山谷飞，亲眼看到自己造的那场水。

核心循环：在里面感受 → 出去改变 → 回来感受。

## 怎么跑

需要 Node.js 20.19+ 或 22.12+（开发和验证用的是 24.20.0）和 npm。截图、证明题、端到端、帧率四个脚本另需本机装有 Chrome 或 Edge（可用环境变量 `CHROME_PATH` 指定路径）。

```bash
npm install
npm run dev        # 开发服务器，按终端提示打开 http://localhost:5173
npm run build      # 产出 dist/：相对路径的纯静态站点
npm run preview    # 本地预览 dist/
```

Windows 的 PowerShell 如果因为执行策略拦截 `npm.ps1`，把上面的 `npm` 换成 `npm.cmd` 即可。

| 命令 | 作用 |
|---|---|
| `npm test` | `node --test`，40 项：模拟内核、天气、太阳与节气、路线、手势判定 |
| `npm run shot` | 无头 Chrome 截十张验收图到 `shots/`（任务要求的九张，加一张手机横屏）。可加过滤词（`npm run shot -- 03 09`），加 `--dist` 改用构建产物 |
| `npm run proof` | 通过页面的 `advance()` 跑 60 秒证明题曲线（`npm run proof -- 3` 是只挤 3 秒） |
| `npm run e2e` | 用真实鼠标输入做端到端检查：抓云、挤 8 秒、进缸、出缸 |
| `npm run fps` | 三档画质、宏观与缸内的帧率探针（`--throttle=4`、`--swiftshader`、`--size=390x844 --mobile`） |
| `npm run prepare-data` | 从 `data/yosemite/` 重新生成 `public/data/yosemite/*.shc`。产物已随工程提供，只有源数据变了才需要 |

`node tools/calibrate.mjs` 是不开浏览器的标定台，直接在 Node 里跑天气加内核并打印上瀑布崖缘的流量过程线。

## 怎么玩

开场是十月中旬下午两点，时间倍率 ×60。十月是枯水季，瀑布几乎断流（展签上约 0.04 m³/s）。主角云就停在上瀑布的集水区上空。

1. 按住那朵云不动，它开始收缩、变暗，指旁出现进度弧。挤得越久越紧。
2. 约 3 秒后雨幡落地，雨区地面变深变湿。
3. 10–20 秒：坡面和溪道上出现湿亮线，朝崖缘汇拢。你挤下的水用偏冷的白色标出。
4. 20–30 秒：瀑布白线出现、变粗，崖面出现湿黑带，展签读数跳动。
5. 35–45 秒：过峰。瀑布脚下出现「进去看看」标记。
6. 点标记或双击地面进缸，落在下瀑布脚附近。停留几秒，屏幕下方出现溯源句：此刻落下的水里约有多少是你刚才挤下的那场雨。

只挤 3 秒，瀑布只是「变亮」而不会「复活」。同一朵云反复挤会被挤干，约 3 分钟恢复。

### 操作表

| 动作 | 鼠标 / 键盘 | 触屏 |
|---|---|---|
| 转镜头 | 左键拖空白处 | 单指拖空白处 |
| 缩放 | 滚轮（朝指向处推近） | 双指捏合 |
| 复位机位 | 双击背景 | 双点背景 |
| 抓云 | 按住云拖动 | 按住云拖动 |
| 挤雨 | 按住云不动 | 按住云不动 |
| 闪电 | 抓着云快速来回摇；或选「雷」点一下 | 同左 |
| 凝云 | 按住地面不动 | 按住地面不动 |
| 吹风 | 按住地面再拖 | 按住地面再拖 |
| 起雾 | 选「雾」在地面涂抹 | 选「雾」在地面涂抹 |
| 擦玻璃 | 选「拭」在玻璃上擦 | 选「拭」在玻璃上擦 |
| 改时刻 | 拖灯珠；或选「日」左右滑 | 同左 |
| 拨季节 | 拖节气环；或选「季」左右滑（松手才提交） | 同左 |
| 进缸 | 双击地面，或 Enter | 双点地面 |
| 缸里 | W 加速 · S 减速 · 拖动转头 · N 下一条 · 按住 T 快进 · Tab / Esc 出缸 | 按住「加速」· 拖动转头 · 「下一条」· 按住「快进」· 「出缸」 |
| 其他 | 1–6 选工具 · 空格暂停 · `[` `]` 时间倍率 · `?` 操作说明 | 工具在屏幕下方（横屏时竖排在右侧） |

上帝动作一律是「先按住」：按住云是挤，按住地是凝云，按住再拖是吹风。直接拖空白处永远是转镜头。第二根手指落下时，正在进行的工具手势立刻取消，交给双指镜头操作。暂停时移云、拖太阳、拨季节、擦玻璃照常，其他工具不生效并提示一次。

缸内默认时间倍率 ×1，有五条路线：

| 路线 | 内容 |
|---|---|
| 瀑布俯冲 `falls` | 沿优胜美地溪向南，飞过上瀑布崖缘，贴着水帘俯冲到谷底，再沿谷向东 |
| 镜湖与半穹顶 `mirror` | 沿默塞德河往东，贴着镜湖水面掠过，再沿半穹顶西北壁爬上顶 |
| 冰川点跳崖 `glacier` | 从冰川点崖边落下约一千米，再沿默塞德河上溯到弗纳尔、内华达瀑布 |
| 山谷长廊 `corridor` | 从隧道观景点俯冲进谷，左边酋长岩、右边新娘面纱瀑布，低空沿河向东 |
| 酋长岩贴壁 `elcap` | 从草甸冲向酋长岩脚，贴着九百米的岩壁爬上顶，再从缎带瀑布跳回谷底 |

右上角的齿轮打开设置：语言、画质（自动 / 低 / 中 / 高）、帧率上限、静音、叙事开关、重新显示引导、减少动态效果、关于。右上角的问号打开完整操作说明。

## 画面与运镜

画质分三档。「高」档给桌面独显，包含：三级级联阴影（树和近处崖壁互相投影）、环境光遮蔽、天空辐照度探针、启动时在 GPU 上烘焙的岩石与地表细节贴图、半分辨率 40 步的体积云、宏观景深（缸像真的展品一样前后虚化）、缸内相机运动模糊、自动曝光。「中」档有阴影、遮蔽和体积云（三分之一分辨率、24 步），没有细节贴图和镜头效果。「低」档不开阴影和遮蔽，云用贴片，给手机。

缸内相机带惯性：转弯压坡度、加速时视场变宽、靠近瀑布或山顶时自动放慢并把镜头偏过去、轻微的手持晃动、瀑布流量大时低频震动。宏观下 14 秒没有操作，镜头会缓慢环绕。设置里打开「减少动态效果」后，晃动、压坡度、转场滚转、景深和运动模糊全部关闭。

瀑布是三层水幕（主体、前方窄而快的核心、贴岩的宽而柔的水雾），随落差展宽，水丝随下落加速拉长；河面反射朝太阳一侧更亮更暖，陡而水量大的河段有白水。阴影面有岩壁反光，逆光时有柔和的光柱。靠近瀑布或雨里，镜头上会挂水珠；雷击时相机震动。

树按树种分开做：针叶树是树干加一层层轮生的下垂弯枝，阔叶树是粗干、大枝和枝端的叶团，叶片都是贴图卡片，三档细节按距离切换。天气会落到实体上：下雨时树冠变暗发湿，平地低洼处积水，雨点打出涟漪和溅点，积水映出天空；气温低于零度时改落雪，枝条朝上的一面积雪，阔叶树按叶片落尽，地面和河面不再有雨圈。云在中、高档是整层体积步进：平底、顶部菜花状起伏，受光面白、底面灰，闪电会照亮云体。

## URL 参数

| 参数 | 作用 |
|---|---|
| `?q=low\|medium\|high` | 强制画质档（默认自动判断） |
| `?lang=zh\|en` | 界面语言（默认跟浏览器） |
| `?nointro` | 跳过开场动画与引导提示，直接显示工具托盘 |
| `?t=<小时>` | 时刻，0–24 的小数 |
| `?season=<年积日>` | 季节，1–365。288 是 10 月 15 日，15 是 1 月 15 日 |
| `?view=<preset>` | 宏观机位：`overview`、`falls`、`low`、`hall` |
| `?view=micro:<routeId>` | 直接进缸飞某条路线，路线 id 见上表 |
| `?debug` | 屏幕上显示 fps、帧耗时、绘制调用、三角形数、渲染比例 |
| `?step=<毫秒>` | 每帧固定步长，截图和可复现测试用 |
| `?seed=<整数>` | 天气随机种子（默认 20261017） |
| `?sim=local` | 不用 Web Worker，在主线程跑模拟内核（排错用） |
| `?ao=<k>` | 调试：环境光遮蔽强度，`0` 关闭 |
| `?shadow=0` | 调试：关闭级联阴影 |
| `?noauto` | 调试：关闭自动曝光 |

## 调试钩子

`window.__game` 在 `src/game.js` 的 `debugApi()` 里：

```js
window.__game = {
  ready,                 // 资源加载完、着色器编译完后为 true
  stats,                 // { fps, frameMs, drawCalls, triangles, renderScale, quality }
  setView(preset),       // 'overview' | 'falls' | 'low' | 'hall'
  setTime(hour), setSeason(doy), setTool(id),
  enterMicro(routeId, opts), exitMicro(opts),
  advance(worldSeconds), // 快进模拟（天气与内核同步）
  god: { squeeze(cloudIndex, seconds, from), hold(cloudIndex, level), bolt(x, z), gust(x0, z0, x1, z1), fog(x, z), condense(x, z) },
  probes,                // 最近一次探针：{ 'yosemite-falls': { q, godShare, qFoot, godShareFoot } }
  // 额外：error、view、scale、macro({ target, az, el, dist, snap })、waitFrames(n)
};
```

## 目录说明

```
index.html  vite.config.js  package.json
data/yosemite/            输入数据（只读，不随构建发布）
public/data/yosemite/     运行时压缩容器 *.shc（prepare-data 生成）
src/
  main.js  game.js        入口；主循环、状态、输入绑定、调试钩子
  core/                   config 常量 · i18n 中英双语 · rng 确定性随机数 · codec 容器解码
  world/                  data 加载 · terrain 高程采样 · sun 太阳月亮与节气 · climate 季节气候
  sim/                    worker（Web Worker 入口）· kernel（水文内核）· client · footprint 雨区形状 · fog 雾场
  weather/                weather 云、挤压、闪电、天气型 · wind 背景风与阵风
  render/
    renderer.js           WebGL2 渲染器、画质档、动态分辨率
    shadows.js            级联阴影（深度图集）
    uniforms.js glsl.js lighting.js
    terrain/              宏观网格与缸内分块 LOD、地形着色器、法线与材质贴图、缸外远景、detail 细节贴图烘焙
    sky/ clouds/ water/ veg/ hall/ tank/
    clouds/               云瓣 impostor（低档）、整层体积步进（中高档）、可平铺 3D 噪声
    veg/                  foliage 枝条与叶片卡片贴图 · trees 实例化树木
    post/                 遮蔽、泛光、自动曝光、景深、运动模糊、色调映射、FXAA
  view/                   macro 缸外环绕 · micro 缸内飞行 · routes 五条路线 · transition 进出缸
  god/                    tools 六个工具 · gestures 手势判定（纯逻辑，可单测）
  story/                  引导提示与叙事行
  ui/                     hud 展签、托盘、设置、帮助 · icons 内联 SVG · style.css
  audio/                  Web Audio 程序生成的声音
tests/                    node --test：sim、weather、sun、routes、gestures
tools/                    prepare-data · shot · proof · e2e · fps · calibrate · lib/raw-data.js
shots/                    十张验收图
```

## 数据与署名

地形数据来自 `data/yosemite/`（AWS 开放数据 Terrain Tiles / Mapzen，美国地质调查局 USGS 3DEP、GMTED2010、SRTM）。完整署名写在游戏的「关于」面板里，取自 `meta.json` 的 `attribution` 字段。运行时不请求任何外部资源：没有 CDN、没有在线字体、没有外部 API。

## 已知限制

手机真机、Safari、核显上的帧率没有实测；声音没有经过人耳验证；触屏手势只有单元测试和模拟触屏的截图，没有在真机上试过。详见 `SELF-REVIEW.md`。
