import { supabase } from "./supabase";

export type BillingDetailRow = {
  id?: number;
  time: string;
  remain_money: number | string | null;
  costed_money: number | string | null;
};

export async function saveChangedDetail(detail: BillingDetailRow) {
  const { data: latest, error: latestError } = await supabase
    .from("details")
    .select("id, time, remain_money, costed_money")
    .order("id", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (latestError) {
    throw latestError;
  }

  const isUnchanged =
    latest?.time === detail.time &&
    Number(latest.remain_money) === detail.remain_money &&
    (latest.costed_money === null
      ? detail.costed_money === null
      : Number(latest.costed_money) === detail.costed_money);

  if (!isUnchanged) {
    const { error: insertError } = await supabase
      .from("details")
      .insert({
        time: detail.time,
        remain_money: detail.remain_money,
        costed_money: detail.costed_money,
      });

    if (insertError) {
      throw insertError;
    }
  }
}

export async function getBillingDetails() {
  const { data, error } = await supabase
    .from("details")
    .select("id, time, remain_money, costed_money")
    .order("id", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []) as BillingDetailRow[];
}
