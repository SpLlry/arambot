import { defineConfig } from "vitepress";

/** 仓库地址：正式发布后替换为实际地址 */
// const REPO_URL = "https://github.com/arambot/arambot";

export default defineConfig({
  lang: "zh-CN",
  title: "ARAMBot",
  titleTemplate: ":title · 海斗助手",
  description:
    "ARAMBot 海斗助手：英雄联盟大乱斗的实时海克斯推荐与英雄选择工具，客户端直连、游戏内悬浮展示。",
  // 与客户端保持一致的深色主题，不提供浅色切换
  appearance: false,
  head: [
    ["link", { rel: "icon", type: "image/png", href: "/logo.png" }],
    ["meta", { name: "theme-color", content: "#071217" }],
        ["meta", { name: "google-adsense-account", content: "ca-pub-2319907622458718" }],
    [
      "script",
      {
        async: "",
        src: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2319907622458718",
        crossorigin: "anonymous",
      },
    ],
  ],
  themeConfig: {
    logo: "/logo.png",
    siteTitle: "ARAMBot 海斗助手",
    nav: [
      { text: "首页", link: "/" },
      { text: "指南", link: "/guide/getting-started", activeMatch: "/guide/" },
      { text: "更新日志", link: "/changelog" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "开始使用",
          items: [
            { text: "立即下载", link: "/guide/getting-started" },
            { text: "功能一览", link: "/guide/features" },
          ],
        },
        {
          text: "帮助",
          items: [{ text: "常见问题", link: "/guide/faq" }],
        },
      ],
    },
    // socialLinks: [{ icon: "github", link: REPO_URL }],
    footer: {
      message: "仅供学习交流使用，与 Riot Games 无关",
      copyright: "Copyright © 2026 ARAMBot",
    },
    outline: { level: [2, 3], label: "本页目录" },
    docFooter: { prev: "上一篇", next: "下一篇" },
    returnToTopLabel: "回到顶部",
    sidebarMenuLabel: "菜单",
    darkModeSwitchLabel: "主题",
    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "搜索文档",
            buttonAriaLabel: "搜索文档",
          },
          modal: {
            noResultsText: "没有找到相关结果",
            resetButtonTitle: "清除查询",
            footer: {
              selectText: "选择",
              navigateText: "切换",
              closeText: "关闭",
            },
          },
        },
      },
    },
  },
});
