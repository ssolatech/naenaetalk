import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { APP_CONFIG } from './src/config/app.ts'

// 앱 설정(src/config/app.ts)으로 manifest 를 만든다.
// 앱 이름을 한 곳에서만 관리하기 위해 manifest 파일을 따로 두지 않는다.
function buildManifest(): string {
  return JSON.stringify(
    {
      name: APP_CONFIG.name,
      short_name: APP_CONFIG.shortName,
      lang: 'ko',
      start_url: './',
      scope: './',
      display: 'standalone',
      orientation: 'portrait',
      theme_color: APP_CONFIG.themeColor,
      background_color: APP_CONFIG.backgroundColor,
      icons: [
        { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2,
  )
}

function appMeta(): Plugin {
  return {
    name: 'app-meta',
    // index.html 의 %APP_NAME%, %THEME_COLOR% 를 설정값으로 바꾼다
    transformIndexHtml(html) {
      return html
        .replace(/%APP_NAME%/g, APP_CONFIG.name)
        .replace(/%THEME_COLOR%/g, APP_CONFIG.themeColor)
    },
    // 개발 서버에서 manifest 제공
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0].endsWith('/manifest.webmanifest')) {
          res.setHeader('Content-Type', 'application/manifest+json')
          res.end(buildManifest())
          return
        }
        next()
      })
    },
    // 빌드 결과물에 manifest 파일 추가
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'manifest.webmanifest', source: buildManifest() })
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), appMeta()],
})
