import { saveChangedDetail } from "./remote-db";

type MeterResponse = {
  data?: {
    remainMoney?: string | number | null;
    timeStamp?: string | null;
  };
};

type BillingDetail = {
  time: string;
  remain_money: number | null;
  costed_money: number | null;
};

function toNumber(value: string | number | null | undefined) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? number : null;
}

function toDate(value: string | null | undefined) {
  if (!value) {
    return new Date().toISOString().slice(0, 10);
  }

  const date = new Date(value.replace(" ", "T"));
  return Number.isNaN(date.getTime())
    ? new Date().toISOString().slice(0, 10)
    : date.toISOString().slice(0, 10);
}

function toBillingDetail(response: MeterResponse): BillingDetail {
  const data = response.data;
  return {
    time: toDate(data?.timeStamp),
    remain_money: toNumber(data?.remainMoney),
    costed_money: null,
  };
}

export async function fetchMeterInfo() {
  // const apiUrl =
  //   "https://cycy.tjcyfz.com/integration/api/getMeterMonth?amMeterId=710D&meterId=1088820940514025485&deptId=1076878500508733440&type=0";

  // const response = await fetch(apiUrl, { cache: "no-store" });
  // if (!response.ok) {
  //   throw new Error(`Meter request failed with status ${response.status}`);
  // }

  // const meterResponse = (await response.json()) as MeterResponse;
  // const detail = toBillingDetail(meterResponse);
  // await saveChangedDetail(detail);

  // return {
  //   remainMoney: detail.remain_money,
  //   status: "数据已更新",
  // };
  try {
    const apiUrl =
      "https://cycy.tjcyfz.com/integration/api/getMeterMonth?amMeterId=710D&meterId=1088820940514025485&deptId=1076878500508733440&type=0";

    const response = await fetch(apiUrl, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Meter request failed with status ${response.status}`);
    }
    const meterResponse = (await response.json()) as MeterResponse;
    const detail = toBillingDetail(meterResponse);
    await saveChangedDetail(detail);

    return {
      remainMoney: detail.remain_money,
      status: "数据已更新",
    };

  } catch (error) {
    console.error("Failed to fetch meter info:", error);
    throw new Error("Failed to fetch meter info");
  }

}