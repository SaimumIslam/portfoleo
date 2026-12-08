import { Fragment } from "react";

import type { Project } from "@/config/projects";
import { cn } from "@/lib/utils";

const Arrow = () => (
  <svg
    viewBox="0 0 24 8"
    className="h-2 w-full min-w-3 shrink text-accent/55"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path d="M1 4h21M18.5 1 22 4l-3.5 3" />
  </svg>
);

// Card cover: a screenshot when `cover` is set, otherwise an architecture
// diagram drawn from `diagram` (stages left to right, nodes stacked).
export default function ProjectCover({ project }: { project: Project }) {
  const { cover, diagram, focus, title } = project;

  if (cover) {
    return (
      // biome-ignore lint/performance/noImgElement: static export, images are unoptimized
      <img
        src={cover}
        alt={`${title} screenshot`}
        loading="lazy"
        className="aspect-[16/9] w-full rounded-2xl border border-ink/8 object-cover"
      />
    );
  }

  if (!diagram?.length) return null;

  return (
    <figure
      className="relative m-0 flex aspect-[2/1] min-h-fit items-center overflow-hidden rounded-2xl border border-ink/8 bg-panel-2 px-[clamp(8px,2vw,20px)] py-3"
      style={{
        backgroundImage:
          "radial-gradient(circle, rgb(237 234 227 / 0.07) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      <figcaption className="sr-only">
        {title} architecture:{" "}
        {diagram
          .map(({ stage, nodes }) => `${stage} (${nodes.join(", ")})`)
          .join(" → ")}
      </figcaption>
      <div
        aria-hidden="true"
        className="flex w-full items-center gap-[clamp(2px,0.6vw,6px)]"
      >
        {diagram.map(({ stage, nodes }, i) => (
          <Fragment key={stage}>
            {i > 0 && (
              <div className="flex w-[clamp(8px,2vw,20px)] shrink-0 pt-5">
                <Arrow />
              </div>
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <span className="truncate text-center font-mono text-[8px] text-faint uppercase sm:text-[10px] sm:tracking-[.08em]">
                {stage}
              </span>
              {nodes.map((node) => (
                <span
                  key={node}
                  className={cn(
                    "rounded-lg border px-0.5 py-2 text-center font-mono text-[clamp(8px,0.85vw,11px)] leading-tight break-words",
                    node === focus
                      ? "border-accent/60 bg-accent/10 text-accent"
                      : "border-ink/14 bg-panel text-soft",
                  )}
                >
                  {node}
                </span>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </figure>
  );
}
