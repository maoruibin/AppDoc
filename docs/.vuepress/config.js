import { defineUserConfig } from 'vuepress'
import { defaultTheme } from '@vuepress/theme-default'
import { webpackBundler } from '@vuepress/bundler-webpack'
import taskLists from 'markdown-it-task-lists'

export default defineUserConfig({
  lang: 'zh-CN',
  title: '咕咚',
  description: '软件使用说明文档',
  head: [
    ['link', { rel: 'icon', href: '/img/favicon-32.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/img/favicon-192.png' }]
  ],
  markdown: {
    extendsMarkdown: (md) => {
      md.use(taskLists)
    }
  },
  theme: defaultTheme({
    logo: 'https://gudong.s3.bitiful.net/asset/avatar.jpg',
    navbar: [
      { text: '首页', link: '/' },
      { text: '下载地址', link: '/download' },
      {
        text: '作品集合',
        // 「作品集合」下拉由 .vuepress/generate_apps_json.py 从 apps.yml 生成（显隐看 visible/nav、排序看 sort）
        // APPS_NAV 标记之间请勿手动编辑，改动请回到 apps.yml
        children: [
          // <!-- APPS_NAV_START -->
// 此下拉由 generate_apps_json.py 从 apps.yml 生成，请勿手动编辑
      { text: 'inBox 笔记', link: '/inbox/' },
      { text: 'inVoice 语记', link: '/voice/' },
      { text: '点亮习惯', link: '/light/' },
      { text: '仓咚咚', link: '/cang/' },
      { text: '咕咚订阅', link: '/rssplus/' },
      { text: '咕咚云图', link: '/picplus/' },
      { text: 'PassBox', link: '/passbox/' },
      { text: '图咚咚', link: '/tudongdong/' },
      { text: '好内容', link: '/landing/content/' },
      { text: '书咚咚', link: '/landing/reader/' },
      { text: '咚时光', link: '/time/' },
      { text: '听咚咚', link: '/music/' },
      { text: '量咚咚', link: '/measure/' },
      { text: '麻雀 MD', link: '/sparrow/' },
      { text: 'Sparrow 麻雀', link: '/landing/sparrow/' },
      { text: '随机相册', link: '/dongalbum/' },
      { text: '打码咚', link: '/mosaic/' },
      { text: '写下', link: '/xiexia/' },
      { text: 'SlideNote', link: 'https://github.com/maoruibin/SlideNote' },
      { text: '咕咚封面', link: 'https://cover.gudong.site/' },
// <!-- APPS_NAV_END -->
        ]
     },
      {
        text: '更多',
        children: [
          { text: '联系我们', link: '/inbox/contact' },
          // iOS 上架审核期间临时隐藏（3.1.1），过审后恢复
          // { text: '购买 PRO', link: '/inbox/pay' },
          { text: '我的博客', link: 'https://blog.gudong.site/' }
        ]
      }
    ],
    sidebar: {
      '/inbox/': [
        { text: '你好', collapsible: false, children: [
          { text: '常见问题', link: '/inbox/qa', children: [] },
          { text: '使用指南', link: '/inbox/guide', children: [] },
          { text: '更新日志', link: '/inbox/changelog', children: [] },
          { text: '开发计划', link: '/inbox/dev_plan', children: [] },
          // iOS 上架审核期间临时隐藏（3.1.1），过审后恢复
          // { text: '购买 PRO', link: '/inbox/pay', children: [] },
          // { text: '捐赠', link: '/inbox/donate', children: [] }
        ]},
        { text: '数据', collapsible: false, children: [
          { text: '数据备份', link: '/inbox/data_backup', children: [] },
          { text: '数据存储与同步', link: '/inbox/data_storage_guide', children: [] },
          { text: '图片选择', link: '/inbox/image_select', children: [] },
          { text: '历史记录', link: '/inbox/history', children: [] }
        ]},
  
        { text: '功能', collapsible: false, children: [
          { text: 'Markdown', link: '/inbox/markdown', children: [] },
          { text: '语音笔记', link: '/inbox/voice-note', children: [] },
          { text: '快速操作', link: '/inbox/quick', children: [] },
          { text: '标签', link: '/inbox/tag', children: [] },
          { text: '盒子', link: '/inbox/box', children: [] },
          { text: '时间笔记', link: '/inbox/time_note', children: [] },
          { text: '微信记笔记', link: '/inbox/wechat_note', children: [] },
          { text: '热力图', link: '/inbox/heatmap', children: [] },
          { text: '链接', link: '/inbox/link', children: [] },
          { text: '图片服务', link: '/inbox/image_server', children: [] }
        ]},
       { text: '开放', collapsible: false, children: [
          { text: 'AI Agent 接入', link: '/inbox/agent', children: [] },
         { text: 'Kimi 接入', link: '/inbox/ai_kimi', children: [] },
          { text: 'DeepSeek', link: '/inbox/deepseek', children: [] },
          { text: 'Web S3 教程', link: '/inbox/lesson-web-s3', children: [] },
          { text: 'S3 存储配置问题排查指南', link: '/inbox/s3-issue', children: [] },
          { text: 'Memos', link: '/inbox/memos', children: [] },
          { text: 'API', link: '/inbox/api', children: [] },

          { text: 'Scheme', link: '/inbox/scheme', children: [] }
        ]},
        { text: '教程', collapsible: false, children: [
          { text: 'Web S3 教程', link: '/inbox/lesson-web-s3', children: [] },
          { text: '数据恢复', link: '/inbox/data_recovery', children: [] },
          { text: '导入数据', link: '/inbox/lesson-import', children: [] },
          { text: '时间笔记教程', link: '/inbox/lesson-timenote', children: [] },
          { text: 'WebDAV 教程', link: '/inbox/lesson-webdav', children: [] },
          { text: '数据推送', link: '/inbox/data_push', children: [] }
        ]},
        { text: '插件', collapsible: false, children: [
          { text: 'Obsidian 同步插件', link: '/inbox/obsidian', children: [] },
          { text: '思源同步插件', link: '/inbox/siyuan', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '缘起', link: '/inbox/reason', children: [] },
          // iOS 上架审核期间临时隐藏（2.3.10），过审后恢复
          // { text: '下载地址', link: '/download', children: [] },
          { text: '更新日志', link: '/inbox/changelog', children: [] },
          { text: '联系我们', link: '/inbox/contact', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '服务协议', link: '/inbox/agreement', children: [] },
          { text: '隐私政策', link: '/inbox/private', children: [] }
        ]}
      ],
      '/cang/': [
        { text: '你好', collapsible: false, children: [
          { text: '常见问题', link: '/cang/qa', children: [] },
          { text: '使用指南', link: '/cang/guide', children: [] },
          { text: '更新日志', link: '/cang/changelog', children: [] }
        ]},
        { text: '使用场景', collapsible: false, children: [
          { text: '使用场景', link: '/cang/usage_scenarios', children: [] },
          { text: '专业版', link: '/cang/pro_version', children: [] }
        ]},
        { text: '数据', collapsible: false, children: [
          { text: '数据安全', link: '/cang/data_security', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '服务协议', link: '/cang/agreement', children: [] },
          { text: '隐私政策', link: '/cang/privacy', children: [] }
        ]}
      ],
      '/light/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/light/', children: [] },
          { text: '常见问题', link: '/light/qa', children: [] },
          { text: '愿望清单', link: '/light/wish', children: [] }
        ]},
        { text: '打卡', collapsible: false, children: [
          { text: '打卡记录', link: '/light/note', children: [] },
          { text: '开放接口', link: '/light/api', children: [] }
        ]},
        { text: '数据', collapsible: false, children: [
          { text: '数据备份', link: '/light/data_backup', children: [] },
          { text: '数据恢复', link: '/light/data_recovery', children: [] },
          { text: 'WebDAV 云盘', link: '/light/data_webdav', children: [] }
        ]},
        { text: '教程', collapsible: false, children: [
          { text: '功能指南', link: '/light/guide', children: [] },
          { text: 'WebDAV 教程', link: '/light/lesson-webdav', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '隐私政策', link: '/light/private', children: [] },
          { text: '用户协议', link: '/light/agreement', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '为什么', link: '/light/why', children: [] },
          { text: '更新日志', link: '/light/changelog', children: [] },
          { text: '联系我们', link: '/light/contact', children: [] }
        ]}
      ],
      '/rssplus/': [
        { text: '使用指南', collapsible: false, children: [
          { text: '使用指南', link: '/rssplus/guide', children: [] },
          { text: '功能详解', link: '/rssplus/features', children: [] },
          { text: 'WebDAV 云备份教程', link: '/rssplus/lesson-webdav', children: [] },
          { text: '常见问题', link: '/rssplus/qa', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '服务协议', link: '/rssplus/agreement', children: [] },
          { text: '隐私政策', link: '/rssplus/private', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '什么是 RSS', link: '/rssplus/whatrss', children: [] },
          { text: '更新日志', link: '/rssplus/changelog', children: [] }
        ]}
      ],
      '/picplus/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/picplus/', children: [] },
          { text: '常见问题', link: '/picplus/qa', children: [] },
          { text: '更新日志', link: '/picplus/changelog', children: [] }
        ]},
        { text: '教程', collapsible: false, children: [
          { text: 'WebDAV 教程', link: '/picplus/lesson_webdav', children: [] },
          { text: 'GitHub 教程', link: '/picplus/lesson_github', children: [] },
          { text: '七牛云教程', link: '/picplus/lesson_qiniu', children: [] },
          { text: '腾讯云教程', link: '/picplus/lesson_tenxun', children: [] },
          { text: '阿里云教程', link: '/picplus/lesson-oss', children: [] },
          { text: 'S3 教程', link: '/picplus/lesson-s3', children: [] },
          { text: 'SM.MS 教程', link: '/picplus/lesson-smms', children: [] },
          { text: '又拍云教程', link: '/picplus/lesson-upyun', children: [] },
          { text: 'Lsky 教程', link: '/picplus/lesson-lsky', children: [] }
        ]},
        { text: '使用', collapsible: false, children: [
          { text: 'WebDAV 使用', link: '/picplus/webdav', children: [] },
          { text: '推荐配置', link: '/picplus/recommend', children: [] },
          { text: '使用方式', link: '/picplus/way', children: [] },
          { text: '水印使用指南', link: '/picplus/watermark-guide', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '隐私政策', link: '/picplus/private', children: [] },
          { text: '服务协议', link: '/picplus/agreement', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '为什么', link: '/picplus/why', children: [] },
          { text: '关于', link: '/picplus/about', children: [] }
        ]}
     ],
      '/time/': [
        { text: '你好', collapsible: false, children: [
          { text: '使用指南', link: '/time/guide', children: [] },
          { text: '功能详解', link: '/time/features', children: [] },
          { text: '云同步指南', link: '/time/sync-guide', children: [] },
          { text: '家庭组', link: '/time/family', children: [] },
          { text: '账号与登录', link: '/time/account', children: [] },
          { text: '常见问题', link: '/time/qa', children: [] },
          { text: '更新日志', link: '/time/changelog', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/time/agreement', children: [] },
          { text: '隐私政策', link: '/time/private', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '联系我们', link: '/time/contact', children: [] }
        ]}
      ],
      '/measure/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/measure/', children: [] },
          { text: '快速上手', link: '/measure/guide', children: [] },
          { text: '常见问题', link: '/measure/qa', children: [] },
          { text: '更新日志', link: '/measure/changelog', children: [] }
        ]},
        { text: '功能', collapsible: false, children: [
          { text: '功能详解', link: '/measure/features', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/measure/agreement', children: [] },
          { text: '隐私政策', link: '/measure/private', children: [] },
          { text: '联系我们', link: '/measure/contact', children: [] }
        ]}
      ],
      '/reader/': [
        { text: '使用指南', collapsible: false, children: [
          { text: '介绍', link: '/reader/', children: [] },
          { text: '使用指南', link: '/reader/guide', children: [] },
          { text: '功能详解', link: '/reader/features', children: [] },
          { text: '常见问题', link: '/reader/qa', children: [] },
          { text: '更新日志', link: '/reader/changelog', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '联系我们', link: '/reader/contact', children: [] },
          { text: '用户协议', link: '/reader/agreement', children: [] },
          { text: '隐私政策', link: '/reader/private', children: [] }
        ]}
      ],
      '/download/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/download/', children: [] },
          { text: '快速上手', link: '/download/guide', children: [] },
          { text: '常见问题', link: '/download/qa', children: [] },
          { text: '更新日志', link: '/download/changelog', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/download/agreement', children: [] },
          { text: '隐私政策', link: '/download/private', children: [] }
        ]}
      ],
      '/mosaic/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/mosaic/', children: [] },
          { text: '更新日志', link: '/mosaic/changelog', children: [] }
        ]}
      ],
      '/sparrow/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/sparrow/', children: [] },
          { text: '更新日志', link: '/sparrow/changelog', children: [] },
          { text: '用户协议', link: '/sparrow/agreement', children: [] },
          { text: '隐私政策', link: '/sparrow/private', children: [] }
        ]}
      ],
     '/voice/': [
        { text: '使用指南', collapsible: false, children: [
          { text: '快速上手', link: '/voice/guide', children: [] },
          { text: '功能详解', link: '/voice/features', children: [] },
          { text: '下载安装', link: '/voice/download', children: [] },
          { text: '常见问题', link: '/voice/qa', children: [] },
          { text: '更新日志', link: '/voice/changelog', children: [] }
        ]},
        { text: '功能说明', collapsible: false, children: [
          { text: '永久独立版配置指南', link: '/voice/nls-guide', children: [] },
          { text: '自动同步系统录音指南', link: '/voice/import-guide', children: [] },
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/voice/agreement', children: [] },
          { text: '隐私政策', link: '/voice/privacy', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '联系我们', link: '/voice/contact', children: [] }
        ]}
      ],
      '/passbox/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/passbox/', children: [] },
          { text: '使用指南', link: '/passbox/guide', children: [] },
          { text: '常见问题', link: '/passbox/qa', children: [] },
          { text: '更新日志', link: '/passbox/changelog', children: [] }
        ]},
        { text: '功能', collapsible: false, children: [
          { text: 'PRO 专业版', link: '/passbox/pro_version', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/passbox/agreement', children: [] },
          { text: '隐私政策', link: '/passbox/private', children: [] }
        ]}
      ],
      '/music/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/music/', children: [] },
          { text: '快速上手', link: '/music/guide', children: [] },
          { text: '常见问题', link: '/music/qa', children: [] },
          { text: '更新日志', link: '/music/changelog', children: [] }
        ]},
        { text: '功能', collapsible: false, children: [
          { text: '功能详解', link: '/music/features', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/music/agreement', children: [] },
          { text: '隐私政策', link: '/music/private', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '为什么', link: '/music/why', children: [] },
          { text: '联系我们', link: '/music/contact', children: [] }
        ]}
      ],
      '/niushuo/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/niushuo/', children: [] },
          { text: '快速上手', link: '/niushuo/guide', children: [] },
          { text: '常见问题', link: '/niushuo/qa', children: [] },
          { text: '更新日志', link: '/niushuo/changelog', children: [] }
        ]},
        { text: '功能', collapsible: false, children: [
          { text: '功能详解', link: '/niushuo/features', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/niushuo/agreement', children: [] },
          { text: '隐私政策', link: '/niushuo/private', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '为什么', link: '/niushuo/why', children: [] },
          { text: '联系我们', link: '/niushuo/contact', children: [] }
        ]}
      ],
      '/tudongdong/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/tudongdong/', children: [] },
          { text: '快速上手', link: '/tudongdong/guide', children: [] },
          { text: '常见问题', link: '/tudongdong/qa', children: [] },
          { text: '更新日志', link: '/tudongdong/changelog', children: [] }
        ]},
        { text: '功能', collapsible: false, children: [
          { text: '功能详解', link: '/tudongdong/features', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/tudongdong/agreement', children: [] },
          { text: '隐私政策', link: '/tudongdong/private', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '为什么', link: '/tudongdong/why', children: [] },
          { text: '联系我们', link: '/tudongdong/contact', children: [] }
        ]}
      ],
      '/dream/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/dream/', children: [] },
          { text: '快速上手', link: '/dream/guide', children: [] },
          { text: '常见问题', link: '/dream/qa', children: [] },
          { text: '更新日志', link: '/dream/changelog', children: [] }
        ]},
        { text: '功能', collapsible: false, children: [
          { text: '功能详解', link: '/dream/features', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/dream/agreement', children: [] },
          { text: '隐私政策', link: '/dream/private', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '为什么', link: '/dream/why', children: [] },
          { text: '联系我们', link: '/dream/contact', children: [] }
        ]}
      ],
      '/mai/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/mai/', children: [] },
          { text: '更新日志', link: '/mai/changelog', children: [] },
          { text: '隐私政策', link: '/mai/private', children: [] }
        ]}
      ],
      '/health/': [
        { text: '你好', collapsible: false, children: [
          { text: '更新日志', link: '/health/changelog', children: [] },
          { text: '隐私政策', link: '/health/private', children: [] }
        ]}
      ],
      '/dongalbum/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/dongalbum/', children: [] },
          { text: '快速上手', link: '/dongalbum/guide', children: [] },
          { text: '常见问题', link: '/dongalbum/qa', children: [] },
          { text: '更新日志', link: '/dongalbum/changelog', children: [] }
        ]},
        { text: '功能', collapsible: false, children: [
          { text: '功能详解', link: '/dongalbum/features', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/dongalbum/agreement', children: [] },
          { text: '隐私政策（iOS）', link: '/dongalbum/private', children: [] },
          { text: '隐私政策（Android）', link: '/dongalbum/private-android', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '为什么', link: '/dongalbum/why', children: [] },
          { text: '联系我们', link: '/dongalbum/contact', children: [] }
        ]}
      ],
      '/picpoem/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/picpoem/', children: [] },
          { text: '快速上手', link: '/picpoem/guide', children: [] },
          { text: '常见问题', link: '/picpoem/qa', children: [] },
          { text: '更新日志', link: '/picpoem/changelog', children: [] }
        ]},
        { text: '功能', collapsible: false, children: [
          { text: '功能详解', link: '/picpoem/features', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/picpoem/agreement', children: [] },
          { text: '隐私政策', link: '/picpoem/private', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '为什么', link: '/picpoem/why', children: [] },
          { text: '联系我们', link: '/picpoem/contact', children: [] }
        ]}
      ],
      '/douyin/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/douyin/', children: [] },
          { text: '快速上手', link: '/douyin/guide', children: [] },
          { text: '常见问题', link: '/douyin/qa', children: [] },
          { text: '更新日志', link: '/douyin/changelog', children: [] }
        ]},
        { text: '功能', collapsible: false, children: [
          { text: '功能详解', link: '/douyin/features', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/douyin/agreement', children: [] },
          { text: '隐私政策', link: '/douyin/private', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '为什么', link: '/douyin/why', children: [] },
          { text: '联系我们', link: '/douyin/contact', children: [] }
        ]}
      ],
      '/content/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/content/', children: [] },
          { text: '快速上手', link: '/content/guide', children: [] },
          { text: '常见问题', link: '/content/qa', children: [] },
          { text: '更新日志', link: '/content/changelog', children: [] }
        ]},
        { text: '功能', collapsible: false, children: [
          { text: '功能详解', link: '/content/features', children: [] }
        ]},
        { text: '开放', collapsible: false, children: [
          { text: 'Scheme', link: '/content/scheme', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/content/agreement', children: [] },
          { text: '隐私政策', link: '/content/private', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '为什么', link: '/content/why', children: [] },
          { text: '联系我们', link: '/content/contact', children: [] }
        ]}
      ],
      '/audio/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/audio/', children: [] },
          { text: '快速上手', link: '/audio/guide', children: [] },
          { text: '常见问题', link: '/audio/qa', children: [] },
          { text: '更新日志', link: '/audio/changelog', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/audio/agreement', children: [] },
          { text: '隐私政策', link: '/audio/private', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '为什么', link: '/audio/why', children: [] },
          { text: '联系我们', link: '/audio/contact', children: [] }
        ]}
      ],
      '/xiexia/': [
        { text: '你好', collapsible: false, children: [
          { text: '介绍', link: '/xiexia/', children: [] },
          { text: '快速上手', link: '/xiexia/guide', children: [] },
          { text: '常见问题', link: '/xiexia/qa', children: [] },
          { text: '更新日志', link: '/xiexia/changelog', children: [] }
        ]},
        { text: '功能', collapsible: false, children: [
          { text: '功能详解', link: '/xiexia/features', children: [] },
          { text: '云同步配置', link: '/xiexia/sync-guide', children: [] }
        ]},
        { text: '服务协议', collapsible: false, children: [
          { text: '用户协议', link: '/xiexia/agreement', children: [] },
          { text: '隐私政策', link: '/xiexia/private', children: [] }
        ]},
        { text: '关于', collapsible: false, children: [
          { text: '为什么', link: '/xiexia/why', children: [] },
          { text: '联系我们', link: '/xiexia/contact', children: [] }
        ]}
      ],
      '/pickup/': [
        { text: '你好', collapsible: false, children: [
          { text: '更新日志', link: '/pickup/changelog', children: [] }
        ]}
      ],
      '/todo/': [
        { text: '你好', collapsible: false, children: [
          { text: '更新日志', link: '/todo/changelog', children: [] }
        ]}
      ],
      '/picplusflutter/': [
        { text: '你好', collapsible: false, children: [
          { text: '更新日志', link: '/picplusflutter/changelog', children: [] }
        ]}
      ],
      '/software/': [
        { text: '你好', collapsible: false, children: [
          { text: '软件列表', link: '/software/', children: [] },
          { text: 'Obsidian', link: '/software/obsidian', children: [] }
        ]}
      ],
      '/donate/': [
        { text: '你好', collapsible: false, children: [
          { text: '捐赠', link: '/donate/', children: [] }
        ]}
      ]
    }
  }),
  bundler: webpackBundler({
    chainWebpack: (config) => {
      ['scss', 'sass'].forEach((ruleName) => {
        const rule = config.module.rule(ruleName)
        if (rule) {
          const use = rule.use('sass-loader')
          if (use) {
            use.tap((opts) => {
              opts = opts || {}
              opts.sassOptions = Object.assign({}, opts.sassOptions, {
                silenceDeprecations: ['legacy-js-api']
              })
              return opts
            })
          }
        }
      })
    }
  })
})
