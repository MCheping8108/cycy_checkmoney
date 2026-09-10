import { supabase } from "./supabase";

export type BillingDetailRow = {
  id?: number;
  time: string;
  remain_money: number | string | null;
  costed_money: number | string | null;
  description?: string | null;
};

export async function saveChangedDetail(detail: BillingDetailRow) {
  const { data: latest, error: latestError } = await supabase
    .from("details")
    .select("id, time, remain_money, costed_money, description")
    .order("id", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (latestError) {
    throw latestError;
  }

  const latestRemain =
    latest?.remain_money === null || latest?.remain_money === undefined
      ? null
      : Number(latest.remain_money);
  const currentRemain =
    detail.remain_money === null ? null : Number(detail.remain_money);
  const isUnchanged =
    latest !== null &&
    latest !== undefined &&
    ((latestRemain === null && currentRemain === null) ||
      (latestRemain !== null &&
        currentRemain !== null &&
        Number.isFinite(latestRemain) &&
        latestRemain === currentRemain));

  if (!isUnchanged) {
    const nextId = latest?.id ? Number(latest.id) + 1 : 1;
    const previousRemain =
      latest?.remain_money === null || latest?.remain_money === undefined
        ? null
        : Number(latest.remain_money);
    const currentRemain =
      detail.remain_money === null ? null : Number(detail.remain_money);
    const costedMoney =
      previousRemain !== null &&
      currentRemain !== null &&
      Number.isFinite(previousRemain) &&
      Number.isFinite(currentRemain)
        ? previousRemain - currentRemain
        : null;
    const description =
      previousRemain !== null &&
      currentRemain !== null &&
      currentRemain > previousRemain
        ? `新增 ${(currentRemain - previousRemain).toFixed(2)} 元`
        : detail.description ?? null;

    const { error: insertError } = await supabase
      .from("details")
      .insert({
        id: nextId,
        time: detail.time,
        remain_money: detail.remain_money,
        costed_money: costedMoney,
        description,
      });

    if (insertError) {
      throw insertError;
    }
  }
}

export async function getBillingDetails() {
  const { data, error } = await supabase
    .from("details")
    .select("id, time, remain_money, costed_money, description")
    .order("id", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []) as BillingDetailRow[];
}
