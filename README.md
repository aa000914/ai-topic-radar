# AI短视频选题雷达

输入账号方向和热点素材，自动生成今天可拍的短视频选题。

## 技术栈

- Next.js 14 (App Router)
- Tailwind CSS
- DeepSeek API

## 本地开发

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

```bash
cp .env.example .env.local
```

编辑 `.env.local`，填入你的 DeepSeek API Key（从 https://platform.deepseek.com/api_keys 获取）。

### 3. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 4. 构建生产版本

```bash
npm run build
npm start
```

## 部署到 Vercel

### 1. 推送代码到 GitHub

将项目推送到 GitHub 仓库。

### 2. 在 Vercel 中导入项目

1. 打开 [Vercel](https://vercel.com)，登录并点击 **Add New → Project**
2. 导入你的 GitHub 仓库
3. 框架会自动识别为 Next.js，无需修改构建设置

### 3. 配置环境变量

在 Vercel 项目设置中，添加环境变量：

| 名称 | 值 |
|------|-----|
| `DEEPSEEK_API_KEY` | 你的 DeepSeek API Key |

### 4. 部署

点击 **Deploy**，等待构建完成即可。

## 项目结构

```
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.js    # API 接口，调用 DeepSeek
│   ├── globals.css
│   ├── layout.js
│   └── page.js              # 首页
├── .env.example
├── .gitignore
├── package.json
├── tailwind.config.js
└── README.md
```
