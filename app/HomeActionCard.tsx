"use client";

import Link from "next/link";
import { Card } from "../components/elyri/Card";

type HomeActionCardProps = {
  title: string;
  description: string;
  href: string;
};

export function HomeActionCard({
  title,
  description,
  href,
}: HomeActionCardProps) {
  return (
    <Link
      href={href}
      className="rounded-[24px] text-inherit no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      <Card interactive>
        <Card.Header>
          <Card.Title>{title}</Card.Title>
        </Card.Header>
        <Card.Description>{description}</Card.Description>
      </Card>
    </Link>
  );
}
