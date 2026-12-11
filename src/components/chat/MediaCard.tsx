"use client";

import type { MediaItem } from "@/data/media";

interface MediaCardProps {
  items: MediaItem[];
}

export function MediaCard({ items }: MediaCardProps) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-[#e7e7e7] bg-[#f3f4f6] p-3 text-xs text-[#6b6b6b]">
        No matching official photos or videos found for that query.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-2.5">
      {items.map((item) => (
        <figure
          key={item.id}
          className="overflow-hidden rounded-2xl border border-[#e7e7e7] bg-white"
        >
          {item.type === "video" ? (
            <video
              controls
              playsInline
              preload="metadata"
              poster={item.posterUrl}
              src={item.url}
              className="w-full max-h-64 bg-[#0e1726] object-cover"
            />
          ) : (
            <img
              src={item.url}
              alt={item.caption}
              className="h-44 w-full object-cover bg-[#f3f4f6]"
              loading="lazy"
            />
          )}
          <figcaption className="px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-semibold text-[#111111]">{item.title}</span>
              <span className="rounded-full bg-[#f3f4f6] px-2 py-0.5 text-[10.5px] font-medium text-[#6b6b6b]">
                {item.destination}
              </span>
            </div>
            <p className="mt-0.5 text-[12px] text-[#6b6b6b]">{item.caption}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
