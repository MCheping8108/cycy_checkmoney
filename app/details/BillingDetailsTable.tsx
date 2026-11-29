"use client";

import { DataTable } from "../../components/elyri/DataTable";
import type { DataTableColumn } from "../../components/elyri/DataTable";
import type { BillingDetailRow } from "../../lib/remote-db";

function formatMoney(value: BillingDetailRow["remain_money"]) {
  if (value === null || value === "") {
    return "--";
  }

  const amount = Number(value);
  return Number.isFinite(amount) ? `¥${amount.toFixed(2)}` : "--";
}

const columns: DataTableColumn<BillingDetailRow>[] = [
  {
    id: "time",
    header: "日期",
    accessor: "time",
    sortable: true,
    width: "18%",
  },
  {
    id: "remain_money",
    header: "剩余金额",
    accessor: (row) => row.remain_money ?? "",
    sortable: true,
    sortFn: (a, b) => Number(a.remain_money ?? 0) - Number(b.remain_money ?? 0),
    align: "right",
    cell: (row) => formatMoney(row.remain_money),
    width: "18%",
  },
  {
    id: "costed_money",
    header: "已用金额",
    accessor: (row) => row.costed_money ?? "",
    sortable: true,
    sortFn: (a, b) => Number(a.costed_money ?? 0) - Number(b.costed_money ?? 0),
    align: "right",
    cell: (row) => formatMoney(row.costed_money),
    width: "18%",
  },
  {
    id: "description",
    header: "备注/描述",
    accessor: (row) => row.description ?? "",
    sortable: true,
    cell: (row) => (
      <span
        className={
          row.description?.startsWith("新增 ")
            ? "font-semibold text-emerald-600"
            : undefined
        }
      >
        {row.description || "--"}
      </span>
    ),
  },
];

export function BillingDetailsTable({ data }: { data: BillingDetailRow[] }) {
  return (
    <DataTable
      columns={columns}
      data={data}
      getRowId={(row) => String(row.id)}
      title="账单记录"
      caption="按余额变化记录的账单明细"
      defaultSort={{ columnId: "time", direction: "desc" }}
      searchable
      pagination
      defaultPageSize={10}
      pageSizeOptions={[10, 20, 50]}
      striped
      hoverable
      variant="outline"
      labels={{
        search: "搜索账单",
        searchPlaceholder: "搜索日期、金额或备注",
        empty: "没有匹配的账单记录",
        pagination: "账单分页",
        previous: "上一页",
        next: "下一页",
        page: (page) => `第 ${page} 页`,
        pageSize: "每页",
        pageSizeOption: (pageSize) => `${pageSize} 条`,
      }}
    />
  );
}
