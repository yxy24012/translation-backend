# Backend on Railway (Express + Supabase)

## 环境变量
- `DATABASE_URL` = 你的 Supabase pooled 连接串 (端口 6543 + sslmode=require)
- `NODE_ENV` = production

## 部署步骤
1. 把代码推送到 GitHub 仓库
2. 在 Railway 创建新项目 -> 选择该仓库
3. 在 Railway 的 Variables 页面添加上面的环境变量
4. 等待构建完成后，会得到 Railway 的域名

## 自检
- 打开 `https://<your-railway-app>.up.railway.app/healthz` 应该返回 `{ ok: true }`
- 前端 (Vercel) 环境变量 `VITE_API_BASE` 设置为这个 Railway 域名即可
