"use client";

import { Card } from "../components/elyri/Card";
import { GradientText } from "../components/elyri/GradientText";
import type { GradientTextProps } from '../components/elyri/GradientText';

type HomeCard1Props = {
  remainMoney: string;
  status: string;
};

const props: Omit<GradientTextProps, "children"> = {
  colors: ['#6d5cff', '#22d3ee', '#f472b6'],
}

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
          }}><GradientText {...props}>{remainMoney}</GradientText></p>
          <p style={{
            fontSize: "3rem", 
            fontWeight: "bold",
            textAlign: "center"
          }}>{status}</p>
        </Card.Content>
    </Card>
  );
}