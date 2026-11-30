"use client";

import { Card } from "../components/elyri/Card";

export function HomeCard2() {
  return (
    <Card>
        <Card.Title style={{ textAlign: "center" }}>查询时间</Card.Title>
        <Card.Content>
          <p style={{
            fontSize: "2.3rem", 
            fontWeight: "bold",
            textAlign: "center"
          }}>{new Date().toLocaleString("zh-CN",{
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            month: "long",
            day: "numeric",
          })}</p>
        </Card.Content>
        <Card.Description style={{ color: "red" }}>
          注意：时间显示可能与你的系统时间不一致
        </Card.Description>
        
    </Card>
  );
}