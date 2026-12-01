"use client";

import { Aurora } from "../components/elyri/Aurora";
import { Skeleton } from "../components/elyri/Skeleton";

export default function Loading() {
  return (
    <Aurora
      className="min-h-screen"
      colors={["#74f5cd", "#72a9ff", "#c99bff"]}
      speed={0.35}
      intensity={0.65}
      stars={false}
      interactive={false}
    >
      <main
        aria-busy="true"
        aria-label="首页内容加载中"
        className="min-h-screen px-4 py-8 text-slate-800 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6">
          <section className="glass-panel-strong flex flex-col items-center gap-6 rounded-[28px] p-6 sm:p-8">
            <Skeleton shape="rect" width="12rem" height="3rem" />
            <Skeleton shape="rect" width="min(28rem, 80vw)" height="6rem" />
            <Skeleton shape="rect" width="min(20rem, 70vw)" height="3rem" />
          </section>

          <section className="glass-panel-strong flex flex-col items-center gap-5 rounded-[28px] p-6 sm:p-8">
            <Skeleton shape="rect" width="10rem" height="1.75rem" />
            <Skeleton shape="rect" width="min(24rem, 80vw)" height="2.5rem" />
            <Skeleton shape="rect" width="18rem" height="1rem" />
          </section>

          <section
            aria-hidden="true"
            className="grid gap-4 md:grid-cols-3"
          >
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="glass-panel flex min-h-36 flex-col gap-4 rounded-[24px] p-6"
              >
                <Skeleton shape="rect" width="8rem" height="1.5rem" />
                <Skeleton shape="rect" width="100%" height="1rem" />
                <Skeleton shape="rect" width="72%" height="1rem" />
              </div>
            ))}
          </section>
        </div>
      </main>
    </Aurora>
  );
}
