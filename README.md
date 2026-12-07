This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
## 本地账单明细

应用使用 `.env.local` 中的 Supabase 配置连接远程 `public.details` 表。每次页面
查询得到的账单日期、余额或已用金额与最新记录不同时，应用会追加一条记录；
相同数据不会重复写入。部署到 Vercel 时，需要在项目 Settings 的 Environment
Variables 中配置同名变量。

`costed_money` 不读取接口字段，而是在余额发生变化时按上一条记录的
`remain_money - 当前记录的 remain_money` 自动计算。余额相同时不会重复插入，
即使查询时间发生变化；首次记录没有上一次余额时为 `null`。

首次使用请在 Supabase SQL Editor 执行 `supabase/details.sql`，确保金额字段为
`numeric(12, 2)` 并允许应用读写。

Vercel 不会读取项目里的 `.env.local` 文件。请在 Vercel 项目
Settings -> Environment Variables 中添加 `SUPABASE_URL` 和
`SUPABASE_PUBLISHABLE_KEY`，如需低余额邮件提醒还需添加 `RESEND_API_KEY`，
勾选 Production，然后重新部署。
