# MOTION 文字弹球

用 React 和 Remotion 按帧绘制的文字动画。参考片段 ID 为 `5205aace-281c-44ab-b433-5d18a42a391b`。字形、运动轨迹和反射为手工重建，未包含参考视频、音频或签名链接。

- Motion 为 1280 × 720、30 fps、486 帧。M 旋转跳过五个空心字母，依次点亮它们，最后落回首位。保留参考中的反色收尾。
- Part1、Part2、Part3 为米白背景的短章页，3840 × 2160、25 fps、每段 30 帧。黄球依次点亮两个字。无全屏闪切。

## 使用

安装 Node.js 22 或更新版本，执行 `npm ci` 后运行 `npm start` 预览。执行 `npm run render` 导出主动画，或运行 `bash render.sh` 导出全部四段到 out。Remotion CLI 首次运行需要下载 Chromium。

无浏览器环境可安装 FFmpeg 并执行 `node offline.cjs`。这个入口直接使用同一组 React 帧组件，由 resvg 栅格化并用 FFmpeg 编码。推荐安装 Arial、Arial Black 和苹方，或用 CJK 环境变量指定本地中文字体文件路径。其他平台可修改 frames.jsx 的字体族。字体差异会影响字宽。

修改 index.jsx 中的标题与合成配置。frames.jsx 的 stops 每行指定帧、横坐标、纵坐标和累计旋转角度。短章页按双字标题排版。
