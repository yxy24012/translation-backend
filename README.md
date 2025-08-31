# Translation Backend

这是一个基于Express.js的后端服务，用于支持翻译平台。

## 技术栈

- **Node.js** - JavaScript运行时
- **Express.js** - Web应用框架
- **CORS** - 跨域资源共享
- **PostgreSQL** - 数据库（通过pg包）

## 环境变量

- `DATABASE_URL` = 你的 Supabase pooled 连接串 (端口 6543 + sslmode=require)
- `NODE_ENV` = production
- `PORT` = 服务器端口（默认3001）

## 本地开发

1. 安装依赖：
```bash
npm install
```

2. 设置环境变量（创建.env文件）

3. 启动开发服务器：
```bash
npm start
```

## 部署到Railway

1. 把代码推送到 GitHub 仓库
2. 在 Railway 创建新项目 -> 选择该仓库
3. 在 Railway 的 Variables 页面添加上面的环境变量
4. 等待构建完成后，会得到 Railway 的域名

## API端点

- `GET /healthz` - 健康检查，返回 `{ ok: true }`

## 自检

- 打开 `https://<your-railway-app>.up.railway.app/healthz` 应该返回 `{ ok: true }`
- 前端 (Vercel) 环境变量 `VITE_API_BASE` 设置为这个 Railway 域名即可

## CORS配置

已配置允许以下域名的跨域请求：
- localhost:5173
- 127.0.0.1:5173
- *.vercel.app
- interest-based-translation-platform.vercel.app
