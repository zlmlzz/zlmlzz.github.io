# Life of L 博客架构说明

## 整体结论

这是一个个人博客静态站点，核心是 Jekyll：用 `_posts` 和独立页面维护内容，用 Liquid 布局和 include 生成 HTML，用 Sass/静态资源控制样式和交互。

它不接入后端服务，仓库里没有服务端控制器，也不再通过浏览器端调用线上接口。当前动态能力只保留浏览器本地交互，例如目录、筛选、搜索、分享链接复制和 PJAX。

本地执行过：

```bash
bundle exec jekyll build --trace
```

构建成功，但存在 Liquid 和 Sass deprecation 警告，详见“潜在风险”。

## 模块划分

### 配置与构建

- `_config.yml`：站点标题、作者、分页/侧边栏策略、permalink、Markdown、Rouge 高亮、Sass 压缩、Jekyll 插件配置。
- `Gemfile`：本地声明 Jekyll 4.3.4、minima、jekyll-feed、jekyll-sitemap、webrick 等依赖。
- `_site/`：Jekyll 输出目录，被 `.gitignore` 忽略。

### 内容层

- 文章位于 `_posts/<分类>/YYYY-MM-DD-标题.md`，front matter 通常包含 `layout`、`title`、`category`、`tags`、`description`、`keywords`。
- 当前共 79 篇 Markdown 文章，主要分类包括：算法 24、Java技术 15、中间件 12、分布式与微服务 11、数据库 7、运维工具 7、生活 3。
- 独立页面包括 `index.md`、`topics.md`、`algorithm-roadmap.md`、`short-posts.md`、`about-site.md`、`about-me.md`、`interview.md`、`suggestions.html`。
- `topics.md` 是专题整合入口：通过专题路线把 Java、算法、数据库、分布式与微服务、中间件、AI Coding、运维和生活内容串起来。
- `algorithm-roadmap.md` 是算法路线图，负责把算法分类中的 24 篇文章按学习顺序重组。
- `short-posts.md` 是短文章整合清单，负责记录哪些短文适合并入专题章节或后续扩写。

### 内容整合策略

- 当前侧边栏仍使用 `_config.yml` 中的 `filter: 'category'`，分类来自 `site.categories`，因此目录和 front matter 的 `category` 需要保持一致。
- 推荐继续优先维护专题页。专题页负责读者导航，目录分类负责 Jekyll 原生筛选。
- `算法` 文章数量最多，保持独立大类，但在专题页中按“线性结构、排序、查找与映射、树与堆、高级结构”重新组织。
- `Java技术` 保持为 Java 核心与 Spring 生态入口，后续可继续拆出并发、JVM、Spring、ORM 等小专题。
- `分布式` 与 `微服务` 已合并为 `分布式与微服务` 分类，旧文章 permalink 不变。
- `中间件` 后续优先拆成“消息系统”和“搜索与日志”两个专题，其中 `MQ`、`RabbitMQ`、`RocketMQ`、`kafka` 放入消息系统，`ES` 和 `ELK` 放入搜索与日志。
- `操作系统` 与 `工具` 已合并为 `运维工具` 分类；Docker/K8S、Nginx/LVS/keepalived 在专题层也归入“运维、云原生与可观测性”路线，Codex/OpenSpec 等 AI coding 内容在专题层归入“AI Coding 与工程协作”路线。
- `大数据` 已并入 `数据库` 分类，专题层按“数据库与数据工程”维护。
- `生活` 保持独立，用于公开复盘和每日建议；每日建议只保留当前版，不按日期累积多篇文章。
- 维护规则类文字不要写进公开文章页，统一放在 `README.md` 或 `AGENTS.md` 中。
- `FastDFS` 当前仍在 `中间件` 分类，专题层可作为文件存储组件展示；后续如新建“存储系统”专题，再调整归属。
- 短文章先进入专题索引，不急于删除原文；如果原文只有术语或命令清单，后续优先补“背景、场景、核心步骤、常见问题”。
- 算法文章后续补充时，结构类文章优先补“适用场景”和“复杂度”，排序文章优先补“稳定性、原地性、最好/最坏复杂度”对比，树和高级结构文章优先补图示和核心操作伪代码。

### 布局与模板

- `_layouts/default.html`：全站外壳，加载 head、sidebar、顶部导航、内容插槽、footer、右侧目录按钮和脚本。
- `_layouts/post.html`：文章页模板，展示日期、标签、标题、正文和分享区。
- `_includes/head.html`：元信息、字体、favicon、主 CSS、SEO tag、feed meta、prefixfree。
- `_includes/sidebar.html`：根据 `site.categories` 或 `site.tags` 生成左侧分类，根据 `site.posts` 生成文章目录。
- RSS 由 `jekyll-feed` 生成，默认输出到 `/feed.xml`。

### 样式与静态资源

- `css/main.sass`：样式主入口，定义变量、断点、颜色、文章宽度、目录宽度等。
- `_sass/`：拆分动画、图标、基础布局、侧边栏、文章、菜单、代码块、页面、文章目录、响应式样式。
- `css/ext.css`：顶部导航和分享复制等扩展样式。
- `assets/`：图片、图标字体、jQuery、PJAX、NProgress、prefixfree、自定义 JS。

### 前端交互

- `assets/js/main.js` 是浏览器端启动入口，并且带 Liquid front matter，会被 Jekyll 处理；具体交互拆在 `assets/js/modules/`。
- 初始化后会按模块处理文章右侧目录、外链新开窗口、复制链接、PJAX、侧边栏筛选、搜索、菜单开合。
- PJAX 绑定在头像和文章链接上，只替换 `#main` 内容。
- 分类筛选和搜索完全在前端基于 `.toc-link` 做 DOM 过滤。
- 当前没有登录、注册、评论、ChatGPT 或其它需要后端接口的运行时请求。

## 核心数据流 / 请求流

1. 内容作者新增或修改 `_posts`、页面、模板、Sass、静态资源。
2. Jekyll 读取 `_config.yml`、Markdown front matter、Liquid 模板。
3. 文章走 `layout: post`，先渲染 `_layouts/post.html`，再套 `_layouts/default.html`。
4. Sass 从 `css/main.sass` 汇总 `_sass` 分片，生成 `/css/main.css`。
5. 浏览器打开静态 HTML 后加载 CSS/JS，`main.js` 接管目录、筛选、搜索、PJAX、菜单和分享复制等本地交互。

## 主要依赖

- Ruby/Jekyll：Jekyll 4.3.4、Liquid、Kramdown、Rouge、jekyll-sass-converter。
- Jekyll 插件：jekyll-feed、jekyll-seo-tag、jekyll-sitemap。
- 前端库：jQuery 2.1.3、jquery-pjax、NProgress、prefixfree。
- 外部服务：Google Fonts、Google Analytics、部分外链图片和备案/分享链接。

## 关键入口文件

- `_config.yml`：Jekyll 站点配置入口。
- `index.md`：首页内容入口。
- `topics.md`：专题整合入口，把现有文章按学习路线重新组织。
- `algorithm-roadmap.md`：算法路线图入口。
- `short-posts.md`：短文章整合和后续扩写清单。
- `_layouts/default.html`：全站 HTML 外壳入口。
- `_layouts/post.html`：文章页布局入口。
- `_includes/head.html`：页面 head、SEO、CSS 入口。
- `_includes/sidebar.html`：侧边栏分类和文章列表入口。
- `_includes/scripts.html`：前端脚本加载入口。
- `css/main.sass`：主样式入口。
- `assets/js/main.js`：前端初始化和 PJAX 生命周期入口。
- `assets/js/modules/`：目录和公共工具模块。
- `/feed.xml`：RSS 输出入口，由 `jekyll-feed` 自动生成。

## 潜在风险

- `.gitignore` 忽略了 `Gemfile` 和 `Gemfile.lock`，而它们又是本地构建依赖的关键文件；新环境可能无法稳定复现构建。
- 构建有警告：`_posts/中间件/2021-04-18-ELK.md` 第 232 行附近存在 `{{#...}}` 这类会被 Liquid 误解析的模板语法。
- Sass 的 `@import`、`lighten()`、`darken()` 已被 Dart Sass 标记弃用，后续 Sass 版本升级可能需要迁移到 `@use` 和 `color.adjust`/`color.scale`。
- `_layouts/default.html` 有一个多余 `</div>`，浏览器会容错，但模板结构不干净。
- `_config.yml` 连续写了三次 `include`，YAML 后值覆盖前值；如果本意是数组合并，这里实际不会合并。
- `interview.md` 公开暴露手机号、邮箱和较细项目经历；发布前应按公开内容边界复核。

## 新开发者上手路线

1. 先读 `_config.yml`，理解站点元信息、permalink、插件和分类策略。
2. 再读模板链：`_layouts/post.html` -> `_layouts/default.html` -> `_includes/*`。
3. 读 `topics.md`，理解当前文章的专题整合路线，再决定新增文章应该进入哪个分类和专题。
4. 如果新增算法文章，同步检查 `algorithm-roadmap.md` 是否需要补充阅读路线。
5. 如果新增短文或迁移旧短文，同步检查 `short-posts.md` 是否需要更新整合方向。
6. 写文章时复制现有 `_posts` front matter 风格，放到 `_posts/<分类>/YYYY-MM-DD-标题.md`。
7. 新增或调整文章后，同步检查是否需要更新 `topics.md` 中的专题入口。
8. 改视觉从 `css/main.sass` 和 `_sass` 分片入手；顶部导航等额外样式在 `css/ext.css`。
9. 改交互从 `assets/js/main.js` 和 `assets/js/modules/` 入手，先确认是否影响 PJAX 后的页面刷新逻辑。
10. 本地验证用 `bundle exec jekyll serve` 或 `bundle exec jekyll build --trace`，发布前重点检查构建警告和公开内容隐私。
