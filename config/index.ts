import { defineConfig, type UserConfigExport } from '@tarojs/cli'
import fs from 'fs'
import path from 'path'

import devConfig from './dev'
import prodConfig from './prod'

// https://taro-docs.jd.com/docs/next/config#defineconfig-辅助函数
export default defineConfig<'vite'>(async (merge) => {
  const isWatchMode = process.argv.includes('--watch')
  const nodeEnv = process.env.NODE_ENV || (isWatchMode ? 'development' : 'production')

  // 统一环境变量，避免 npm run dev:weapp 时 NODE_ENV 为空导致走到生产配置
  process.env.NODE_ENV = nodeEnv
  process.env.BROWSERSLIST_ENV = nodeEnv

  // 主动加载 .env.{mode}，确保 defineConstants 读取到最新值
  const envFilePath = path.resolve(__dirname, `../.env.${nodeEnv}`)
  if (fs.existsSync(envFilePath)) {
    const envRaw = fs.readFileSync(envFilePath, 'utf-8')
    envRaw
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#') && line.includes('='))
      .forEach((line) => {
        const index = line.indexOf('=')
        const key = line.slice(0, index).trim()
        const value = line.slice(index + 1).trim().replace(/^['"]|['"]$/g, '')
        process.env[key] = value
      })
  }

  const baseConfig: UserConfigExport<'vite'> = {
    projectName: 'OIO-frontend',
    date: '2026-4-19',
    designWidth: 750,
    deviceRatio: {
      640: 2.34 / 2,
      750: 1,
      375: 2,
      828: 1.81 / 2
    },
    sourceRoot: 'src',
    outputRoot: 'dist',
    plugins: [
      "@tarojs/plugin-generator"
    ],
    defineConstants: {
      __API_BASE_URL__: JSON.stringify(process.env.TARO_API_BASE_URL || ''),
      __CLOUD_ENV_ID__: JSON.stringify(process.env.TARO_CLOUD_ENV_ID || 'prod-d6gs83yb1b5e62be7'),
    },
    copy: {
      patterns: [
        {
          from: 'src/custom-tab-bar',
          to: 'dist/custom-tab-bar',
        },
        {
          from: 'src/assets',
          to: 'dist/assets',
        },
      ],
      options: {
      }
    },
    framework: 'react',
    compiler: {
      type: 'vite',
      vitePlugins: [
        // 禁止图片内联为 base64，改为文件路径引用，避免 src 属性值过大
        {
          name: 'disable-assets-inline',
          enforce: 'pre' as const,
          config: () => ({ build: { assetsInlineLimit: 0 } }),
        },
        // 监听 custom-tab-bar 目录变化，自动同步到 dist
        {
          name: 'watch-custom-tab-bar',
          buildStart() {
            // 监听整个 custom-tab-bar 目录
            const srcDir = path.resolve(__dirname, '../src/custom-tab-bar')
            this.addWatchFile(srcDir)
            // 逐个文件加入监听
            if (fs.existsSync(srcDir)) {
              fs.readdirSync(srcDir).forEach(file => {
                this.addWatchFile(path.join(srcDir, file))
              })
            }
          },
          watchChange(id) {
            const srcDir = path.resolve(__dirname, '../src/custom-tab-bar')
            const distDir = path.resolve(__dirname, '../dist/custom-tab-bar')
            if (id.startsWith(srcDir)) {
              const rel = path.relative(srcDir, id)
              const dest = path.join(distDir, rel)
              try {
                fs.mkdirSync(path.dirname(dest), { recursive: true })
                fs.copyFileSync(id, dest)
                console.log(`[custom-tab-bar] synced: ${rel}`)
              } catch (e) {
                console.error(`[custom-tab-bar] sync failed: ${rel}`, e)
              }
            }
          },
        },
      ],
    },
    mini: {
      imageUrlLoaderOption: {
        limit: 0,
      },
      postcss: {
        pxtransform: {
          enable: true,
          config: {

          }
        },
        cssModules: {
          enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
          config: {
            namingPattern: 'module', // 转换模式，取值为 global/module
            generateScopedName: '[name]__[local]___[hash:base64:5]'
          }
        }
      },
    },
    h5: {
      publicPath: '/',
      staticDirectory: 'static',

      miniCssExtractPluginOption: {
        ignoreOrder: true,
        filename: 'css/[name].[hash].css',
        chunkFilename: 'css/[name].[chunkhash].css'
      },
      postcss: {
        autoprefixer: {
          enable: true,
          config: {}
        },
        cssModules: {
          enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
          config: {
            namingPattern: 'module', // 转换模式，取值为 global/module
            generateScopedName: '[name]__[local]___[hash:base64:5]'
          }
        }
      },
    },
    rn: {
      appName: 'taroDemo',
      postcss: {
        cssModules: {
          enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
        }
      }
    }
  }

  if (nodeEnv === 'development') {
    // 本地开发构建配置（不混淆压缩）
    return merge({}, baseConfig, devConfig)
  }
  // 生产构建配置（默认开启压缩混淆等）
  return merge({}, baseConfig, prodConfig)
})
