---
name: "妆遇深圳 · 晴空钴蓝与冰雾白设计系统"
description: "以高饱和晴空钴蓝渐变为主视觉、搭配冰雾白留白底色与墨黑/皇家蓝点缀的现代编辑风美妆预约设计系统，清澈通透、利落高级。"
---

## Overview

本设计系统服务于「妆遇深圳」微信小程序顾客端，面向喜爱精致妆容、追求轻松高效变美体验的都市女性用户。整体视觉严格对标参考图的**晴空钴蓝（`#0A4BB8` → `#3D7CE0`）无缝渐隐至冰雾白（`#F5F8FC`）**的大气构成：人像头图直接呼吸在清澈蓝天与柔雾留白之中，摒弃厚重深色遮罩，以大字号轻盈标题、内嵌实拍图胶囊、纯白按钮配墨黑方形箭头徽标，以及浅冰灰图标胶囊条构建出极简高级的现代编辑感。

设计风格融合 **Airy Cobalt Editorial（晴空钴蓝编辑风）** 与 **Mist-White Surface（冰雾白留白层级）**：主视觉上方使用纯净白字与左侧弧线圆点引导；内容区采用冰雾白底色（`#F5F8FC`）与纯白卡片（`#FFFFFF`），搭配皇家蓝（`#1659C8`）与墨黑（`#111827`）行动控件，清澈、克制且富有呼吸感。

## Colors

色彩体系以 **Cobalt Sky Blue（晴空钴蓝 `#0A4BB8` / `#3D7CE0`）** 为页头渐变主色；内容区采用清澈通透的**冰雾白（`#F5F8FC`）**与**纯白（`#FFFFFF`）**卡片；主行动按钮采用纯白底配**墨黑方形箭头徽标（`#111827`）**，功能标签与图标徽标采用**皇家蓝（`#1659C8`）**与**浅冰蓝灰（`#E8EEF7`）**，整体明朗锐利、空气感十足。

```yaml
colors:
  accent-ink: "#111827"
  hero-top: "#0A4BB8"
  hero-mid: "#1E5CC4"
  hud-glass: "#102850"
  light:
    primary: "#1659C8"
    on-primary: "#FFFFFF"
    primary-container: "#111827"
    on-primary-container: "#FFFFFF"
    secondary: "#3B629E"
    on-secondary: "#FFFFFF"
    secondary-container: "#E8EEF7"
    on-secondary-container: "#1659C8"
    tertiary: "#2563EB"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#DBEAFE"
    on-tertiary-container: "#1E3A8A"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F5F8FC"
    on-background: "#111827"
    surface: "#F5F8FC"
    surface-dim: "#E5ECF6"
    surface-bright: "#F5F8FC"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F0F4FA"
    surface-container: "#E8EEF7"
    surface-container-high: "#DDE6F2"
    surface-container-highest: "#D1DDF0"
    on-surface: "#111827"
    surface-variant: "#E8EEF7"
    on-surface-variant: "#4B5563"
    outline: "#6B7280"
    outline-variant: "#DCE5F2"
    inverse-surface: "#111827"
    inverse-on-surface: "#F5F8FC"
    inverse-primary: "#DBEAFE"
  dark:
    primary: "#93C5FD"
    on-primary: "#0A285C"
    primary-container: "#1659C8"
    on-primary-container: "#FFFFFF"
    secondary: "#BAC7E3"
    on-secondary: "#1E2D47"
    secondary-container: "#263A5C"
    on-secondary-container: "#E8EEF7"
    tertiary: "#93C5FD"
    on-tertiary: "#0A285C"
    tertiary-container: "#1E3A8A"
    on-tertiary-container: "#DBEAFE"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0B1220"
    on-background: "#EEF3FA"
    surface: "#0B1220"
    surface-dim: "#0B1220"
    surface-bright: "#1E293B"
    surface-container-lowest: "#070C16"
    surface-container-low: "#111A2C"
    surface-container: "#162238"
    surface-container-high: "#1E2D47"
    surface-container-highest: "#263856"
    on-surface: "#EEF3FA"
    surface-variant: "#263856"
    on-surface-variant: "#B6C2D6"
    outline: "#8494AD"
    outline-variant: "#263856"
    inverse-surface: "#EEF3FA"
    inverse-on-surface: "#111827"
    inverse-primary: "#1659C8"
```

## Typography

字体系统采用 **Red Hat Text**（标题与数字）搭配 **Instrument Sans**（正文与标签）及 **Source Code Pro**（订单号、评分与价格等宽数字），在页面中同时加载 `Noto Sans SC` 保证简体中文清晰锐利。数字、价格与评分统一启用 `tabular-nums`。

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.3px
  headline-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Red Hat Text"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

移动端竖屏优先（基准宽度 `390px`），采用单列流式布局与两列并行卡片网格，基础步进为 `4px / 8px`。顶部状态栏与胶囊导航预留安全区，底部固定 TabBar（首页、找妆、订单、我的）为内容区留出充足底部内边距，确保主操作不被遮挡。

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 28px
  page-margin: 16px
```

## Elevation & Depth

采用 **Tonal Layers（色调分层）** 配合 **克制的细边框与浮层阴影**：内容卡片使用纯白（`surface-container-lowest`）立于冷灰蓝底色（`surface`）之上，仅用 `1px` 低饱和描边（`outline-variant`）界定边界；深色磨砂胶囊（`hud-glass`）仅用于人像主视觉上的 AI 评分浮标；底部固定导航与浮层使用轻微环境阴影。

## Shapes

整体采用利落现代的中等圆角规则：服务与化妆师卡片使用 `16px`（`lg`），主行动按钮采用 `12px`（`md`）或胶囊形（`full`）并内嵌方形箭头徽标，标签与筛选胶囊使用 `8px`（`DEFAULT`）或 `full`。

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

交互反馈干脆轻盈，按钮按压与标签切换在 `120ms` 内完成；AI 结果卡片与预览图层切入使用 `240ms` 减速曲线。严禁任何持续闪烁或装饰性循环动画，全面兼容系统减弱动态效果偏好。

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **语气与态度**：亲切、坦诚、实用，像懂妆容的深圳本地朋友，不出现贬低外貌或医疗诊断式词汇。
- **演示边界**：所有 AI 评分（区分“AI 面容风格参考分”与“本次妆容适配度”）、肤况观察、档期、价格与机构信息均明确标注“体验版”或“演示数据”。
- **行动文案**：按钮使用具体动词短语（如“开始 AI 选妆”、“直接找化妆师”、“查看全深圳”），避免模糊的“确定”或“提交”。
- **空与异常状态**：无附近供给或无筛选结果时，清楚说明原因并给出一步直达的补救入口。

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
