import { fetchMeterInfo } from "../lib/billing";
import { Aurora } from "../components/elyri/Aurora";
import { HomeActionCard } from "./HomeActionCard";
import { HomeCard1 } from "./HomeCard1";
import { HomeCard2 } from "./HomeCard2";
// import { HomeCard3 } from "./HomeCard3";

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
      timeStamp: response.timeStamp,
    };
  } catch (error) {
    console.error("Failed to query and save meter details:", error);
    return {
      remainMoney: "¥--",
      status: "暂时无法获取实时数据",
      timeStamp: null,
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
          <HomeCard1
            remainMoney={meter.remainMoney}
            status={meter.status}
          />

          <HomeCard2 timeStamp={meter.timeStamp} />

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
