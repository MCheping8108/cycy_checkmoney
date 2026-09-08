import { fetchMeterInfo } from "../lib/billing";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function formatCurrency(value: string | number | null | undefined) {
  if (value === undefined || value === null || value === "") {
    return "¥--";
  }

  const num = typeof value === "number" ? value : Number(value);
  if (Number.isNaN(num)) {
    return `¥${value}`;
  }

  return `¥${num.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

async function getMeterInfo() {
  try {
    const response = await fetchMeterInfo();
    return {
      remainMoney: formatCurrency(response.remainMoney),
      status: response.status,
    };
  } catch (error) {
    console.error("Failed to query and save meter details:", error);
    return {
      remainMoney: "¥--",
      status: "暂时无法获取实时数据",
    };
  }
}

export default async function Home() {
  const meter = await getMeterInfo();

  return (
    <main className="page-enter min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_30%),linear-gradient(135deg,_#f8fbff_0%,_#eef4ff_100%)] px-4 py-8 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <section className="overflow-hidden rounded-[28px] border border-white/60 bg-white/80 p-6 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)] backdrop-blur md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                实时查询 · 物业水电费
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                让水电费余额一目了然
              </h1>
              <p className="mt-3 text-lg leading-8 text-slate-600">
                把账户余额、提醒事项和快捷入口整理在一个页面里，查看起来更轻松。
              </p>
            </div>

            <div className="rounded-3xl bg-slate-900 p-5 text-white shadow-lg">
              <p className="text-sm text-slate-400">当前余额</p>
              <p className="mt-2 text-4xl font-semibold">{meter.remainMoney}</p>
              <p className="mt-2 text-sm text-slate-300">{meter.status}</p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">本月数据</p>
                <h2 className="mt-1 text-xl font-semibold text-slate-900">710D 账户概览</h2>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
                正常
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ["剩余金额", meter.remainMoney],
                ["账户编号", "710D"],
                ["查询时间", new Date().toLocaleString("zh-CN", { hour: "2-digit", minute: "2-digit", month: "long", day: "numeric" })],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
            <p className="text-sm text-slate-400">提醒事项</p>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li className="rounded-2xl bg-white/10 p-4">建议每月提前 7 天查看余额，避免遗漏缴纳。</li>
              <li className="rounded-2xl bg-white/10 p-4">如有异常波动，可及时联系物业服务中心。</li>
              <li className="rounded-2xl bg-white/10 p-4">可将本页收藏为常用入口，方便随时查看。</li>
            </ul>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            { title: "查看明细", desc: "查看本月消费情况", href: "/details" },
            { title: "缴费入口", desc: "快速前往缴费页面（只能启动微信，因为傻逼腾讯不能直接跳转到小程序）", href: "weixin://" },
            { title: "联系物业", desc: "遇到问题可直接咨询（只能启动微信，因为傻逼腾讯不能直接跳转到微信个人主页）", href: "weixin://" },
          ].map((item) => (
            item.href ? (
              <Link
                key={item.title}
                href={item.href}
                className="interactive-card rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-300 hover:shadow-md"
              >
                <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </Link>
            ) : (
              <div key={item.title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            )
          ))}
        </section>
      </div>
    </main>
  );
}
