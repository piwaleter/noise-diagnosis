# 住宅噪声初步判断工具 · 第一版 MVP 部署说明

## 项目信息

- **框架：** React 18 + Vite 5
- **构建输出目录：** `dist/`
- **部署方式：** 静态站点（SPA）

---

## 方式一：Vercel 部署（推荐）

**推荐理由：**
- 对 Vite 项目零配置，自动识别构建命令
- 部署后自动生成 HTTPS 链接，可直接发给他人
- 免费额度足够 MVP 测试

**步骤：**

1. 在浏览器打开 https://vercel.com ，用 GitHub/GitLab 账号登录
2. 点击 **Add New → Project**
3. 导入本项目的 Git 仓库
4. Vercel 会自动识别为 Vite 项目，无需修改配置
   - Framework Preset: **Vite**
   - Build Command: `vite build`（自动识别）
   - Output Directory: `dist`（自动识别）
5. 点击 **Deploy**，等待约 1 分钟
6. 部署完成后会生成 https://xxx.vercel.app 链接

**也可以直接用 Vercel CLI 部署（不需 Git）：**

```bash
# 安装 Vercel CLI
npm install -g vercel

# 在项目目录执行
vercel

# 按照提示登录并部署，选择默认配置即可
```

---

## 方式二：Netlify 部署

**步骤：**

1. 在浏览器打开 https://netlify.com ，用 GitHub/GitLab 账号登录
2. 点击 **Add new site → Import an existing project**
3. 导入本项目的 Git 仓库
4. Netlify 会自动识别项目类型，配置如下：
   - Build command: `npm run build`
   - Publish directory: `dist/`
5. 点击 **Deploy site**
6. 部署完成后会生成 https://xxx.netlify.app 链接

**特别注意：**
Netlify 部署 SPA 需要添加重定向规则，否则刷新页面可能返回 404。
在项目根目录创建 `public/_redirects` 文件（已存在则跳过）：

```
/* /index.html 200
```

Netlify 会自动读取 `public/_redirects` 中的规则。

---

## 方式三：本地 npm run preview 预览

```bash
# 先构建生产版本
npm run build

# 启动本地预览服务器
npm run preview
```

预览服务器默认运行在 `http://localhost:4173`。

**注意：**
- `npm run preview` 在本地启动的是一个静态文件服务器，模拟生产环境
- **localhost 链接不能发给别人**，只能自己本地看
- 如果想让局域网内其他设备访问，可以用：

```bash
npm run preview -- --host   # 局域网 IP 可访问
```

此时其他设备可以通过 `http://你的局域网IP:4173` 访问（例如 `http://192.168.31.100:4173`）

---

## 链接说明

| 链接类型 | 示例 | 能否发给粉丝 |
|---------|------|------------|
| localhost（开发服务器） | `http://localhost:5173` | **不能** — 只有你自己的电脑能访问 |
| localhost（预览服务器） | `http://localhost:4173` | **不能** — 只有你自己的电脑能访问 |
| 局域网 IP | `http://192.168.31.100:4173` | **能** — 但仅限于同一 WiFi 下 |
| Vercel 链接 | `https://xxx.vercel.app` | **能** — 线上公开链接 |
| Netlify 链接 | `https://xxx.netlify.app` | **能** — 线上公开链接 |

---

## 给粉丝的测试说明（可直接复制）

```
住宅噪声初步判断工具 · 第一版 MVP 测试

这是一个帮助你初步判断住宅噪声类型的工具。
填写 8 道选择题 + 一段补充描述，即可获得噪声类型分析和排查建议。

⚠️ 这是测试版，结果仅供初步参考：
- 不替代正式声学检测
- 不作为是否超标或法律定责的依据
- 如果问题严重，仍需现场排查和专业检测

📱 手机电脑都可以用，打开链接直接答题，无需登录安装。

测试链接：https://你的部署域名

欢迎反馈使用感受，谢谢！
```

---

## 发布前最后确认清单

- [ ] `npm run build` 是否通过
- [ ] `npm run preview` 预览后，结果页没有 Debug、JSON、英文 id
- [ ] 点击"生成我的噪声排查清单"有弹窗反馈
- [ ] 点击"预约人工声学咨询"有弹窗反馈
- [ ] 点击"重新判断"能正常返回首页
- [ ] 手机端打开页面，排版和点击正常
- [ ] 没有 .env 文件或敏感信息提交到仓库
- [ ] 免责声明在首页和结果页均有显示

---

## 第一版 MVP 测试发布步骤

```
步骤 1 — 构建
    npm run build

步骤 2 — 预览（可选，本地确认）
    npm run preview
    打开 http://localhost:4173 确认页面正常

步骤 3 — 部署到 Vercel
    方法 A：Git 仓库导入（推荐）
        推送代码 → Vercel 导入 Git 仓库 → 自动部署

    方法 B：Vercel CLI
        vercel → 按提示操作 → 选择默认配置

步骤 4 — 获取线上链接
    例如：https://noise-diagnosis.vercel.app

步骤 5 — 发测试链接给 10–20 个粉丝
    使用上面的"给粉丝的测试说明"

步骤 6 — 收集反馈
    使用 MVP_FEEDBACK_TEMPLATE.md 记录
```
