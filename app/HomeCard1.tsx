"use client";

import { Card } from "../components/elyri/Card";
import Image from "next/image";

export function HomeCard1() {
  return (
    <Card>
        <Card.Title>Lilya: My vodka! blyat!</Card.Title>
        <Image src="/blyat!.png" alt="Lilya" width={200} height={200} />
        <Card.Description>This is the description for Home Card 1.</Card.Description>
    </Card>
  );
}