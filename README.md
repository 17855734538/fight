# 街头烈拳 STREET FURY · V19.0

一个无需后端、可直接运行的浏览器格斗游戏：47 名斗士、手绘 2D 特效与 Three.js 3D 角色层混合渲染。V19 加入了工程化、可访问性、选人工具、Xbox 手柄支持，以及由 Blender 制作的真正蒙皮 glTF 神明。

## 运行

需要 Node.js 20+（本项目在 Node 22 上开发和测试）。

```bash
npm install
npm run dev                 # http://127.0.0.1:4173/
npm run build               # 生成 dist/（带 hash 的压缩 JS/CSS）
npm run preview             # 预览 dist/ → http://127.0.0.1:4173/
npm run check               # 所有游戏 JS / 工具脚本语法检查
npm run test:unit           # Node 内置测试：选人筛选 / 手柄映射
npm run test:e2e            # Playwright（使用本机 Microsoft Edge）
npm run test:all            # 以上所有
```

> **请通过 `npm run dev` 打开游戏。** 直接双击 `index.html`（`file://`）仍可玩：Three.js 程序化 3D、2D 回退与所有玩法正常，但 Blender glTF 的 `GLTFLoader` 是 ESM 模块，`file://` 下浏览器会拦截；游戏会自动保留程序化 3D 神明。通过 HTTP 打开时会自动升级为 Blender glTF。

## V19 新内容

- **选人工具**：[src/features/select-tools.js](src/features/select-tools.js)
  - 最近使用（`localStorage: sf7_recent_v19`，最多 10 名）
  - 按稀有度（勇者/史诗/传说/无双/珍品）与定位（强攻/疾攻/重装/术法/远程/均衡）组合筛选
  - 在选人预览面板内展开当前角色的招式表，不需要跳到图鉴
- **Xbox / 标准映射手柄**：[src/input/gamepad.js](src/input/gamepad.js)
  - 左摇杆 / 十字键：移动、方向指令；菜单内为选择/翻页
  - A 跳跃/确认；B 轻攻击/返回；X 中攻击；Y 重攻击；LB 武技；RB EX；LT 爆发；RT 奥义；Start 暂停/下一步；View 打开招式表
  - 顶栏会显示手柄连接状态
- **3D 合成/生命周期**：
  - HUD/播报改画在独立的 `#hudCanvas`，位于 WebGL 层之上（`#game → #gl3d → grain/scanlines → #hudCanvas`）
  - 3D 层同步世界镜头缩放、水平镜头与屏幕震动
  - 换皮肤、离场、上下文丢失时释放几何/材质/骨架实例；低帧率时自动降为 1× 渲染比例
- **Blender glTF 神化·许文磊**：
  - [assets/divine_xu.glb](assets/divine_xu.glb)（约 1.0 MB，14.5k 顶点，23 根骨骼，1 个蒙皮网格，13 个动作剪辑）
  - 源文件：[blender/divine_xu.blend](blender/divine_xu.blend) 与生成脚本 [blender/build_divine_xu.py](blender/build_divine_xu.py)
  - 导入 Three.js 后替换为卡通渐变材质、按皮肤重映射配色、生成反向外壳描边；动作包含 Idle / Walk / Run / Slash / Overhead / Super / Hit / Kick / Intro / Win / Block / Jump / Dash
  - 设置/加载失败时自动回退到 V18 的程序化 3D；原先的 2D 回退仍然保留
- **工程化**：Git、`package.json`、esbuild 生产构建（hash 资源）、Playwright 4+1 条 E2E、Node 单元测试、glTF Validator 校验

## 操作

| 动作 | 键盘 |
|---|---|
| 移动 / 跳 / 蹲 | A/D · W · S |
| 轻 / 中 / 重 | J / K / L |
| 武技 / EX / 爆发 / 奥义 | U / I / O / P |
| 暂停 | Space |
| 招式表 | H 或选人面板内「招式表」 |

手柄映射见上；P1 使用第一只已连接的标准映射手柄。

## 目录结构

```
index.html                    入口与全部屏幕 DOM
style.css                     像素/霓虹风 UI 与选人工具样式
data.js / CHARS / SKINS       47 名斗士与皮肤数据
cr7.js / wenlei.js / mythic.js / beauties.js / gl3d.js   各阶段角色渲染扩展
engine.js                     旧战斗内核（仍为兼容性大 IIFE）
src/core/plugin-bus.js        V19 插件注册表（新功能不直接改 engine）
src/features/select-tools.js  最近使用 / 筛选 / 选人内招式表
src/input/gamepad.js          Xbox 手柄键盘事件适配层
src/main.js                   SF7.start(window.SFFX)
vendor/                       Three.js r160（classic 与 glTF loader ESM 适配）
assets/divine_xu.glb          Blender 导出的神化·许文磊
blender/                      Blender 源文件与可复现构建脚本
tools/                        静态开发服务器、esbuild 构建、语法检查
tests/unit, tests/e2e         持久自动化测试
```

### 架构边界（务实版拆分 · P0）

V19 将 600 KB 的 `engine.js` 按领域拆成了 **22 个** `src/engine/*.js` 源片段：入口/音频、输入、姿势招式、特效、场景、角色、绘制、KIT、奥义演出、建模、CR7、弹道、AI、战斗、回合、锦标赛、成就、模拟、渲染、UI、主界面、主循环。`node tools/build-engine.mjs` 将它们原样拼回 `engine.js`（SHA-256 校验，`--check` 检测漂移），`npm run build` / `dev` 会自动执行。

V19 把所有新增 UI/输入功能移到由 `SF7.register()` 管理的插件模块中，新增代码不再向全局函数打补丁；旧的 `beauties.js`/`gl3d.js` 包装层仍按兼容方式存在。旧内核为了 file:// 兼容仍使用多个源片段共享的严格 IIFE 作用域，**还不是 ES Modules 级隔离**。后续目标是把战斗状态/视图/输入改成显式依赖注入的独立模块。

### Blender 资产生成

```bash
# 本机 Blender 5.2.6 实测；headless / 无 GUI 可复现
"E:\tools\blender\blender.exe" -b --factory-startup --python blender/build_divine_xu.py
node tools/validate-assets.mjs
```

生成器创建 1 个合批的 `DIVINE_XU_MESH`、`RIG_DivineXu` 骨架（23 骨骼）与 13 个动作，导出 GLB 后生成 [blender/divine_xu_preview.png](blender/divine_xu_preview.png)（Workbench 灰模）。glTF Validator：0 error / 0 warning。

### V19.1 追加（本轮）
- 六位女主与姝改用正面偏三分之二的新鹅蛋脸：对称双眼、更小的虹膜、柔和眼线/眉形、自然唇色与平衡鼻唇比例；旧 `gvHead` 保留为 `gvHeadLegacy` 回退。
- 神化·许文磊新增 5 个动作剪辑：**Intro / Win / Block / Jump / Dash**（共 13 个），选人预览的 Intro、格挡、跳跃与冲刺使用对应动作；瑶光增加待机重心、上身与持枪手微摆、入场呼吸与浮空起伏。
- 姝正式加强：体力/攻速/移速、全招式伤害提升；蔷薇印记每枚 +4.5% 伤害；满 3 枚引爆改为 42% 追加伤害、禁足 56 帧、回复 7% 体力并回 8 点斗气；敌人低于 35% 体力追加「夜蔷薇处刑」26% 伤害；U/EX 命中 2 枚印记。

### 测试说明

- E2E 用系统 Microsoft Edge（`channel: 'msedge'`），并开 SwiftShader 的 WebGL2 参数；若在其他系统跑，需安装 Edge 或在 `playwright.config.js` 改为可用浏览器。
- 默认不开网络访问；Three.js r160 与 glTF loader 都已在 `vendor/` 本地化。
- `tests/e2e/v19-battle.spec.js` 覆盖 HUD 分层、3D 战斗、星穹印记、Xbox 手柄模拟、Blender glTF/SkinnedMesh/剪辑。

## 已知边界

- 完整引擎拆分尚未完成（见上）；本次采用插件总线 + 新功能模块的渐进路径。
- 3D 层已能跟随镜头缩放/水平移动/屏幕震动，但 3D 角色倒影仍不渲染；2D 层的倒影保持原样。
- `file://` 下 glTF 会被浏览器模块安全策略阻止，自动使用程序化 3D（见「运行」）。
- 3D 脸型/二次元审美的进一步精修（六女主与姝）是用户允许的可选项，本版本未在时间预算内改动。

## 许可 / 致谢

- Three.js r160 — MIT（见 `vendor/three.LICENSE`）
- 游戏与角色世界为本项目原创代码与数据
