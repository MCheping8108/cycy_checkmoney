import Link from "next/link";
import {
  getBillingDetails,
  type BillingDetailRow,
} from "../../lib/remote-db";
import { Aurora } from "../../components/elyri/Aurora";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function formatMoney(value: number | string | null) {
  if (value === null || value === "") {
    return "--";
  }

  const amount = Number(value);
  return Number.isFinite(amount) ? `¥${amount.toFixed(2)}` : "--";
}

export default async function DetailsPage() {
  let details: BillingDetailRow[] = [];
  let errorMessage = "";

  try {
    details = await getBillingDetails();
  } catch (error) {
    console.error("Failed to load billing details:", error);
    errorMessage = "账单明细暂时无法加载，请检查 Vercel 环境变量和 Supabase 权限。";
  }

  return (
  <Aurora
    className="details-aurora min-h-screen"
    colors={["#74f5cd", "#72a9ff", "#c99bff"]}
    speed={0.35}
    intensity={0.65}
    stars={true}
    interactive={false}
  >
    <main className="liquid-shell page-enter min-h-screen px-4 py-8 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 inline-flex rounded-full border border-blue-200/60  px-3 py-1 text-sm font-medium text-blue-700">
              账单记录
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 text-white">
              账单明细
            </h1>
            <p className="mt-2 text-slate-600 text-white">每次查询数据发生变化时保存的记录</p>
          </div>
          <Link
            href="/"
            className="glass-action interactive-card rounded-full px-4 py-2 text-sm font-medium text-blue-700 hover:text-blue-900"
          >
            返回首页
          </Link>
        </div>

        <section className="glass-panel overflow-hidden rounded-[28px]">
          {errorMessage ? (
            <div className="p-8 text-center text-rose-600">{errorMessage}</div>
          ) : details.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              暂无账单记录，请先返回首页进行一次查询。
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {details.map((detail) => (
                <div
                  key={detail.id}
                  className="interactive-card grid gap-4 p-5 sm:grid-cols-[repeat(4,minmax(0,1fr))] sm:items-center"
                >
                  <div>
                    <p className="text-sm text-blue-700">日期</p>
                    <p className="mt-1 font-semibold text-slate-900">{detail.time}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700">剩余金额</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {formatMoney(detail.remain_money)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700">已用金额</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {formatMoney(detail.costed_money)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700">备注/描述</p>
                    <p
                      className={`mt-1 font-semibold ${
                        detail.description?.startsWith("新增 ")
                          ? "text-emerald-600"
                          : "text-slate-900"
                      }`}
                    >
                      {detail.description || "--"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  </Aurora>
  );
}
