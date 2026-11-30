"use client";

import { Card } from "../components/elyri/Card";

type HomeCard1Props = {
  remainMoney: string;
  status: string;
};

export function HomeCard1({ remainMoney, status }: HomeCard1Props) {
  return (
    <Card>
        <Card.Title style={{ 
          fontSize: "3rem", 
          fontWeight: "bold",
          textAlign: "center"
         }}>剩余金额</Card.Title>
        <Card.Content>
          <p style={{
            fontSize: "6rem", 
            fontWeight: "bold",
            textAlign: "center"
          }}>{remainMoney}</p>
          <p style={{
            fontSize: "3rem", 
            fontWeight: "bold",
            textAlign: "center"
          }}>{status}</p>
        </Card.Content>
    </Card>
  );
}