import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Great White Shark Lab',
  description: 'AI-native tools and honest research.',
  base: '/',
  cleanUrls: false,
  srcExclude: ['README.md'],
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'Great White Shark Lab',
      description: 'AI-native tools and honest research.',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: 'About', link: '/about' },
          { text: 'Projects', link: '/projects' },
          { text: 'GitHub', link: 'https://github.com/greatwhitesharklab' }
        ],
        sidebar: [
          {
            text: 'Lab',
            items: [
              { text: 'Home', link: '/' },
              { text: 'About', link: '/about' },
              { text: 'Projects', link: '/projects' }
            ]
          }
        ],
        langMenuLabel: 'Change language'
      }
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'Great White Shark Lab',
      description: 'AI 原生工具与诚实的研究。',
      themeConfig: {
        nav: [
          { text: '首页', link: '/zh/' },
          { text: '关于', link: '/zh/about' },
          { text: '项目', link: '/zh/projects' },
          { text: 'GitHub', link: 'https://github.com/greatwhitesharklab' }
        ],
        sidebar: [
          {
            text: '实验室',
            items: [
              { text: '首页', link: '/zh/' },
              { text: '关于', link: '/zh/about' },
              { text: '项目', link: '/zh/projects' }
            ]
          }
        ],
        langMenuLabel: '切换语言'
      }
    }
  },
  themeConfig: {
    socialLinks: [
      { icon: 'github', link: 'https://github.com/greatwhitesharklab' }
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Search',
            buttonAriaLabel: 'Search'
          },
          modal: {
            displayDetails: 'Display detailed list',
            resetButtonTitle: 'Reset search',
            backButtonTitle: 'Close search',
            noResultsText: 'No results for',
            footer: {
              selectText: 'to select',
              navigateText: 'to navigate',
              closeText: 'to close'
            }
          }
        },
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: '搜索',
                buttonAriaLabel: '搜索'
              },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '重置搜索',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有找到结果',
                footer: {
                  selectText: '选择',
                  navigateText: '导航',
                  closeText: '关闭'
                }
              }
            }
          }
        }
      }
    }
  }
})
