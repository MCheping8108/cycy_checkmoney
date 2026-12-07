"use client";

import { Card } from "../components/elyri/Card";

type HomeCard2Props = {
  timeStamp: string | null;
};

export function HomeCard2({ timeStamp }: HomeCard2Props) {
  return (
    <Card>
        <Card.Title style={{ textAlign: "center" }}>查询时间</Card.Title>
        <Card.Content>
          <p style={{
            fontSize: "2.3rem", 
            fontWeight: "bold",
            textAlign: "center"
          }}>{timeStamp ?? "未知时间"}</p>
        </Card.Content>
        <Card.Description style={{ color: "red" }}>
          注意：时间显示可能与你的系统时间不一致
        </Card.Description>
        
    </Card>
  );
}