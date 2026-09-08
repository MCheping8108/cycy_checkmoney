import Link from "next/link";
import {
  getBillingDetails,
  type BillingDetailRow,
} from "../../lib/remote-db";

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
    <main className="page-enter min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_30%),linear-gradient(135deg,_#f8fbff_0%,_#eef4ff_100%)] px-4 py-8 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
              账单记录
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              账单明细
            </h1>
            <p className="mt-2 text-slate-600">每次查询数据发生变化时保存的记录</p>
          </div>
          <Link
            href="/"
            className="interactive-card rounded-lg text-sm font-medium text-blue-700 hover:text-blue-900"
          >
            返回首页
          </Link>
        </div>

        <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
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
                  className="interactive-card grid gap-4 p-5 sm:grid-cols-[1fr_1fr_1fr] sm:items-center"
                >
                  <div>
                    <p className="text-sm text-slate-500">日期</p>
                    <p className="mt-1 font-semibold text-slate-900">{detail.time}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">剩余金额</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {formatMoney(detail.remain_money)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">已用金额</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {formatMoney(detail.costed_money)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
