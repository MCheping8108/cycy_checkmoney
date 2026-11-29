import { fetchMeterInfo } from "../lib/billing";
import { GradientText } from "../src/components/elyri/GradientTextClient";
import { Aurora } from "../components/elyri/Aurora";
import { ParticleText } from "../components/elyri/ParticleText";
import type { ParticleTextProps } from "../components/elyri/ParticleText";
import { HomeActionCard } from "./HomeActionCard";
import { HomeCard1 } from "./HomeCard1";
import { HomeCard2 } from "./HomeCard2";
// import { HomeCard3 } from "./HomeCard3";
import { Accordion } from '../components/elyri/Accordion';

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
const particleTextProps: Pick<ParticleTextProps, "color" | "particleSize"> = {
  color: "#a78bfa",
  particleSize: 2,
};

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
    <Aurora
      className="min-h-screen"
      colors={["#74f5cd", "#72a9ff", "#c99bff"]}
      speed={0.35}
      intensity={0.65}
      stars={false}
      interactive={false}
    >
      <main className="relative min-h-screen px-4 py-8 text-slate-800 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        />
        <div className="page-enter relative z-10 mx-auto flex max-w-6xl flex-col gap-6">
          <HomeCard1 />
          <section className="glass-panel-strong overflow-hidden rounded-[32px] p-6 md:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <GradientText className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  实时查询 · 物业水电费
                </GradientText>
                <ParticleText
                  {...particleTextProps}
                  className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
                >
                  让水电费余额一目了然
                </ParticleText>
                <p className="mt-3 text-lg leading-8 text-slate-600">
                  把账户余额、提醒事项和快捷入口整理在一个页面里，查看起来更轻松。
                </p>
              </div>

              <div className="glass-dark rounded-[30px] p-5">
                <p className="text-sm text-slate-600">当前余额</p>
                <GradientText className="mt-2 text-4xl font-semibold text-slate-950">
                  {meter.remainMoney}
                </GradientText>
                <p className="mt-2 text-sm text-slate-600">{meter.status}</p>
              </div>
            </div>
          </section>

          <HomeCard2 />

          <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="glass-panel rounded-[28px] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">本月数据</p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900">
                    710D 账户概览
                  </h2>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
                  正常
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  ["剩余金额", meter.remainMoney],
                  ["账户编号", "710D"],
                  [
                    "查询时间",
                    new Date().toLocaleString("zh-CN", {
                      hour: "2-digit",
                      minute: "2-digit",
                      month: "long",
                      day: "numeric",
                    }),
                  ],
                ].map(([label, value]) => (
                  <div key={label} className="glass-stat rounded-2xl p-4">
                    <p className="text-sm text-slate-500">{label}</p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-3">
            {[
              { title: "查看明细", desc: "查看本月消费情况", href: "/details" },
              {
                title: "缴费入口",
                desc: "快速前往缴费页面（只能启动微信，因为傻逼腾讯不能直接跳转到小程序）",
                href: "weixin://",
              },
              {
                title: "联系物业",
                desc: "遇到问题可直接咨询（只能启动微信，因为傻逼腾讯不能直接跳转到微信个人主页）",
                href: "weixin://",
              },
            ].map((item) => (
              <HomeActionCard
                key={item.title}
                title={item.title}
                description={item.desc}
                href={item.href}
              />
            ))}
          </section>
        </div>
      </main>
    </Aurora>
  );
}
