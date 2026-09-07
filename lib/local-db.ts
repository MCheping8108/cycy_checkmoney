import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const dataDirectory = process.env.VERCEL
  ? path.join("/tmp", "cycy-checkmoney")
  : path.join(process.cwd(), "data");
fs.mkdirSync(dataDirectory, { recursive: true });

const database = new Database(path.join(dataDirectory, "billing.sqlite"));

database.pragma("journal_mode = WAL");
database.exec(`
  create table if not exists details (
    id integer primary key autoincrement,
    time text not null,
    remain_money numeric,
    costed_money numeric
  )
`);

export type BillingDetailRow = {
  id?: number;
  time: string;
  remain_money: number | null;
  costed_money: number | null;
};

const allDetails = database.prepare(`
  select id, time, remain_money, costed_money
  from details
  order by id desc
`);

const latestDetail = database.prepare(`
  select time, remain_money, costed_money
  from details
  order by id desc
  limit 1
`);

const insertDetail = database.prepare(`
  insert into details (time, remain_money, costed_money)
  values (@time, @remain_money, @costed_money)
`);

export function saveChangedDetail(detail: BillingDetailRow) {
  const latest = latestDetail.get() as BillingDetailRow | undefined;
  const isUnchanged =
    latest?.time === detail.time &&
    latest.remain_money === detail.remain_money &&
    latest.costed_money === detail.costed_money;

  if (!isUnchanged) {
    insertDetail.run(detail);
  }
}

export function getBillingDetails() {
  return allDetails.all() as BillingDetailRow[];
}
