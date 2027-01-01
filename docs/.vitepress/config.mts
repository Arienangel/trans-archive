import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "跨性別檔案館",
  description: "跨性別檔案館 (Transgender Archive Taiwan)",
  base: './',
  themeConfig: {
    sidebar: [
      { text: '網站', link: '/website' },
      { text: '社群', link: '/community' },
      { text: '資源', link: '/resource' },
      { text: '文件', link: '/document' },
    ],
    search: {
      provider: 'local'
    },
  }
})
