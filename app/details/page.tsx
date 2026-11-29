import Link from "next/link";
import {
  getBillingDetails,
  type BillingDetailRow,
} from "../../lib/remote-db";
import { Aurora } from "../../components/elyri/Aurora";
import { BillingDetailsTable } from "./BillingDetailsTable";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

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
      stars
      interactive={false}
    >
      <main className="page-enter min-h-screen px-4 py-8 text-slate-800 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 inline-flex rounded-full border border-blue-200/60 bg-blue-100/70 px-3 py-1 text-sm font-medium text-blue-700">
                账单记录
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                账单明细
              </h1>
              <p className="mt-2 text-slate-600">
                余额变化记录、查询时间与备注说明
              </p>
            </div>
            <Link
              href="/"
              className="glass-action interactive-card rounded-full px-4 py-2 text-sm font-medium text-blue-700 hover:text-blue-900"
            >
              返回首页
            </Link>
          </div>

          {errorMessage ? (
            <section className="glass-panel rounded-[28px] p-8 text-center text-rose-600">
              {errorMessage}
            </section>
          ) : (
            <BillingDetailsTable data={details} />
          )}
        </div>
      </main>
    </Aurora>
  );
}
