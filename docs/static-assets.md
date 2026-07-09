# OIO-frontend 静态文件读取文档

> 云环境 ID：`prod-d6gs83yb1b5e62be7`  
> 对象存储域名：`7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la`

---

## 一、三种 URL 格式

项目中使用了**三种不同方式**引用静态图片，存储在同一个微信云托管环境中。

---

### 1. `cloud://` 协议（微信云存储 FileID）

```
cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/xxx.png
```

**使用场景**：绝大多数页面 UI 图标、背景图、按钮图等**固定素材**。

**工作原理**：
- 微信客户端 SDK 内部自动解析 `cloud://` 协议
- 需先在 `src/app.ts` 中完成初始化：
  ```ts
  Taro.cloud.init({ env: 'prod-d6gs83yb1b5e62be7' })
  ```
- 微信自动鉴权并下载，**不需要 token，不走后端**
- 仅在**微信小程序环境**中有效，H5 不支持

**格式说明**：
```
cloud://{envId}.{numericPrefix}-{envId}-{appId}/{cloudPath}
```

---

### 2. `https://` HTTPS 直链

```
https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la/assets/images/xxx.jpg
```

**使用场景**：大图背景（如首页宫格图、活动 Banner）、需要动态拼接的 URL（如 `addFriend` 页的背景图）。

**工作原理**：
- 微信云托管对象存储的公开访问域名
- 文件需在云托管控制台设置为**公开读**权限
- 直接走 HTTP 请求，任何环境（小程序/H5）都可访问

**`cloud://` 与 `https://` 对应同一个文件，只是访问方式不同**：

```
cloud://prod-d6gs83yb1b5e62be7.7072-prod-d6gs83yb1b5e62be7-1423355584/assets/images/xxx.jpg
                               ↕ 同一个文件
https://7072-prod-d6gs83yb1b5e62be7-1423355584.tcb.qcloud.la/assets/images/xxx.jpg
```

---

### 3. 本地 `/assets/` 路径（仅 tabbar）

```
/assets/images/tabbar/index.png
```

**使用场景**：仅 `src/custom-tab-bar/index.js` 中的 tabbar 图标。

**工作原理**：
- 源文件位于 `src/assets/images/tabbar/`
- `config/index.ts` 中配置了 `copy.patterns`，编译时自动复制到 `dist/assets/`：
  ```ts
  copy: {
    patterns: [
      { from: 'src/custom-tab-bar', to: 'dist/custom-tab-bar' },
      { from: 'src/assets',         to: 'dist/assets' },
    ]
  }
  ```
- `custom-tab-bar` 是原生微信组件，不经过 Taro 编译，**只能用本地相对路径**，`cloud://` 在此处无效

---

## 二、各页面使用格式汇总

| 页面 | 图标 / UI 素材 | 大图 / 背景 |
|------|--------------|------------|
| `login` | `cloud://` | — |
| `profile-setup` | `cloud://` | — |
| `profile-tags` | `cloud://` | `https://`（预加载用） |
| `addFriend` | `cloud://`（summary / add） | `https://`（bg 背景图） |
| `companion` | `cloud://` | `https://`（scss 内背景） |
| `chat` | `cloud://` | `https://`（默认头像兜底） |
| `my` | `cloud://` | — |
| `index`（首页） | — | `https://` |
| `birthday` | `cloud://` | `cloud://` |
| tabbar | 本地 `/assets/` | — |

---

## 三、环境变量

云环境 ID 通过编译时常量注入，在 `config/index.ts` 中定义：

```ts
defineConstants: {
  __API_BASE_URL__:  JSON.stringify(process.env.TARO_API_BASE_URL  || ''),
  __CLOUD_ENV_ID__:  JSON.stringify(process.env.TARO_CLOUD_ENV_ID  || 'prod-d6gs83yb1b5e62be7'),
}
```

可通过 `.env.development` / `.env.production` 覆盖，配置格式：

```
TARO_API_BASE_URL=https://your-backend.com
TARO_CLOUD_ENV_ID=prod-d6gs83yb1b5e62be7
```

---

## 四、注意事项

### ① 两种格式混用
`addFriend` 页中背景图（`.bg`）用 `https://`，人物介绍图（`.summary`）用 `cloud://`，日后维护新增图片时需注意保持同一文件使用同一格式。

### ② 云存储权限
| 访问方式 | 鉴权方式 | 需要配置 |
|---------|---------|---------|
| `cloud://` | 微信 SDK 自动鉴权，受安全规则控制 | 云控制台安全规则 |
| `https://` | 无鉴权，完全公开 | 控制台设置「公开读」 |
| 用户上传头像（`avatars/`） | 受限，需登录 | 单独配置安全规则 |

### ③ 新增图片的选择建议

| 场景 | 推荐格式 |
|------|---------|
| UI 图标、固定装饰图 | `cloud://` |
| 大图背景、需要 CSS 引用 | `https://` |
| 动态拼接 URL（接口返回路径） | `https://` |
| tabbar 图标 | 本地 `/assets/` |
