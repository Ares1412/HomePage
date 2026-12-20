# Ares 个人主页

用 Astro、TypeScript 和原生 CSS 构建的四语静态主页。首屏展示全屏壁纸和座右铭，下滑或点击箭头即可查看简介与作品链接。语言菜单和锚点在禁用 JavaScript 时也能使用。

## 本地开发

在 GitHub 上点击 **Use this template → Create a new repository**，然后克隆新仓库。在项目目录使用 Node.js 22.23.4 或更高版本和 npm 运行

```sh
npm ci
npm run dev
```

打开终端显示的本地地址。修改源文件后，浏览器会自动刷新。

## 换成自己的内容

| 要修改的内容 | 文件 |
| --- | --- |
| 显示名、邮箱、平台链接、图片引用、页脚版权文字 | [src/config/site.ts](src/config/site.ts) |
| 壁纸和头像 | [src/assets/](src/assets/) |
| 简介卡片的标题和正文 | [src/profile/](src/profile/) 中对应的 HTML 文件 |
| 座右铭、按钮、页面标题和搜索摘要 | [src/locales/](src/locales/) 中对应的语言文件 |
| 默认语言、可用语言和顺序 | [src/locales/index.ts](src/locales/index.ts) |
| 配色、字体、桌面和竖屏壁纸焦点 | [src/styles/theme.css](src/styles/theme.css) |
| 首屏、语言菜单和简介的布局 | [src/components/](src/components/) |
| 浏览器标签页图标 | [public/favicon.svg](public/favicon.svg) |

- 直接替换 `wallpaper.png` 和 `avatar.png` 即可沿用原配置，推荐横向壁纸和方形头像。文件名或格式不同请同步修改图片导入。Astro 构建时自动输出 WebP。可用 `--mobile-position` 调整竖屏裁切位置。
- 示例网址指向平台首页。把 `socials` 中的 `href` 换成个人主页地址，数组顺序就是显示顺序。新增平台时从 `simple-icons` 导入对应图标，再添加一项。将 `email` 设为空字符串即可隐藏邮件入口。
- 页面共用一张固定壁纸，内容随页面滚动。可在主题文件中调整卡片底色 `--card-surface` 和圆角 `--card-radius`。

## 自定义简介卡片

直接编辑 [src/profile/zh-hans.html](src/profile/zh-hans.html) 中的 HTML 片段即可。头像和社交链接由组件自动放在片段的上方和下方。例如可以把正文改成下面这样。

```html
<h2>关于我</h2>
<p>你好，我是 <strong>Ares</strong>，一名视觉设计师。</p>
<p>喜欢海风、摄影和插画。欢迎浏览我的 <a href="https://example.com/">作品集</a>。</p>
```

繁体中文、日语、英语分别编辑同目录的 `zh-hant.html`、`ja.html`、`en.html`。构建时直接嵌入本地 HTML，仅使用可信内容。搜索摘要单独使用语言字典里的纯文本 `description`。

## 多语言

默认生成简体中文 `/`、繁體中文 `/zh-hant/`、日本語 `/ja/` 和 English `/en/`。非默认语言的路径取语言代码的小写形式。修改 `defaultLocale` 会改变根路径对应的语言。

新增语言时复制一份现有字典和对应的简介 HTML，修改字典顶部的 `profileHtml` 导入路径并保留 `?raw` 后缀。翻译后在 `src/locales/index.ts` 的 `messages` 中按语言代码注册。四语共用同一个页面模板，路由、语言菜单和 alternate 链接会同步生成。运行 `npm run check` 可检查必填字段。

## 检查与部署

```sh
npm run check
npm run build
npm run preview
```

把生成的 `dist/` 内容发布到静态托管服务即可。根域名部署使用默认配置。可在构建环境中设置 `SITE_URL` 为网站源地址（如 `https://example.com`），用于生成完整的语言链接。

若发布到 GitHub Pages 的项目目录（如 `https://example.github.io/home-page/`），在构建环境中设置 `BASE_PATH=/home-page/` 和 `SITE_URL=https://example.github.io`。也可以在本地用以下命令模拟子目录部署。

```sh
npm run build -- --base /home-page/
npm run preview -- --base /home-page/
```

## 素材

示例壁纸与头像使用内置图片生成工具制作，[素材说明](src/assets/README.md) 收录了生成提示词。品牌图标来自 Simple Icons。Caveat、Noto Serif SC 和 Noto Serif JP 由 Fontsource 提供，字体许可随网站发布在 [public/licenses/](public/licenses/) 中。

## 许可证

模板代码采用 [MIT 许可证](LICENSE)。第三方字体和图标沿用各自的许可。
