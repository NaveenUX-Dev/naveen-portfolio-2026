"use client"

import { useState } from "react"
import Image from "next/image"
import { about } from "@/content/about"
import { cn } from "@/lib/utils"

const { studio, objects } = about.outside

/**
 * The studio picture with things to pick. The buttons under it are the real
 * controls; the markers on the picture repeat them for mouse and touch.
 */
export function StudioPicture() {
  const [active, setActive] = useState(0)
  const { x, y, radius } = objects[active]

  const at = (value: number, size: number) => `${(value / size) * 100}%`
  // Radius as a share of the picture's width, so the light scales with it.
  const spot = `${(radius / studio.width) * 100}cqw`

  return (
    <div className="grid gap-3 lg:grid-cols-[1fr_304px] lg:gap-4">
      <div className="@container relative self-start overflow-hidden rounded-xl">
        <Image
          src={studio.src}
          width={studio.width}
          height={studio.height}
          alt={studio.alt}
          sizes="(min-width: 1024px) 752px, 100vw"
          className="w-full"
        />
        {/* Dims everything except the picked object. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at ${at(x, studio.width)} ${at(y, studio.height)}, transparent ${spot}, rgb(0 0 0 / 0.5) calc(${spot} * 1.5))`,
          }}
        />
        {objects.map((object, index) => (
          <button
            key={object.name}
            type="button"
            aria-hidden
            tabIndex={-1}
            onPointerEnter={() => setActive(index)}
            onClick={() => setActive(index)}
            style={{ left: at(object.x, studio.width), top: at(object.y, studio.height) }}
            className="absolute flex size-3 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center sm:size-5"
          >
            <span
              className={cn(
                "size-1.5 rounded-full border-2 border-white transition-colors sm:size-2",
                index === active ? "bg-white" : "bg-black/50",
              )}
            />
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <div role="group" aria-label="Things in the studio" className="flex flex-wrap gap-1">
          {objects.map((object, index) => (
            <button
              key={object.name}
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={cn(
                "h-5 cursor-pointer rounded-full border px-2 text-sm font-medium transition-standard focus-ring",
                index === active
                  ? "border-text-primary bg-text-primary text-text-inverse"
                  : "border-border-subtle bg-surface-elevated text-text-primary hover:border-border-strong",
              )}
            >
              {object.name}
            </button>
          ))}
        </div>
        {/* Every text is laid out in the same cell, so the page never jumps. */}
        <div aria-live="polite" className="grid">
          {objects.map((object, index) => (
            <p
              key={object.name}
              className={cn(
                "col-start-1 row-start-1 max-w-[56ch] text-pretty text-base leading-relaxed",
                index !== active && "invisible",
              )}
            >
              {object.detail}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
