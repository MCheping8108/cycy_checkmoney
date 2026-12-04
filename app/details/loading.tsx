"use client";

import { Aurora } from "../../components/elyri/Aurora";
import { Skeleton } from "../../components/elyri/Skeleton";
import Image from "next/image";

export default function Loading() {
  return (
    <Aurora
      className="details-aurora min-h-screen"
      colors={["#74f5cd", "#72a9ff", "#c99bff"]}
      speed={0.35}
      intensity={0.65}
      stars
      interactive={false}
    >
      <main
        aria-busy="true"
        aria-label="账单明细加载中"
        className="min-h-screen px-4 py-8 text-slate-800 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-3">
              <Skeleton shape="rect" width="6rem" height="2rem" />
              <Skeleton shape="rect" width="10rem" height="2.25rem" />
              <Skeleton shape="rect" width="18rem" height="1rem" />
            </div>
            <Skeleton shape="rect" width="7rem" height="2.5rem" />
          </header>

          <section
            aria-hidden="true"
            className="glass-panel overflow-hidden rounded-[28px] p-5 sm:p-6"
          >
            <div className="mb-6 flex items-center justify-center">
              <Image
                src="/nahida.gif"
                alt="Loading placeholder"
                width={360}
                height={360}
              />
            </div>

            <div className="grid grid-cols-4 gap-x-4 gap-y-5">
              {Array.from({ length: 28 }, (_, index) => (
                <Skeleton
                  key={index}
                  shape="rect"
                  width={index < 4 ? "80%" : index % 4 === 3 ? "92%" : "68%"}
                  height={index < 4 ? "1.25rem" : "1rem"}
                />
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <Skeleton shape="rect" width="12rem" height="2rem" />
            </div>
          </section>
        </div>
      </main>
    </Aurora>
  );
}
