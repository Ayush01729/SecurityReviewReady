import React from "react";

interface ArticleVisualProps {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
}

/**
 * Renders a semantic figure with an optimized image/diagram and caption
 * for article visual proof and Googlebot-Image indexing.
 */
export function ArticleVisual({
  src,
  alt,
  caption,
  width = 1040,
  height = 440,
}: ArticleVisualProps) {
  return (
    <figure className="my-8 bg-white border border-[#E7E5DE] rounded-xl p-3 sm:p-4 shadow-sm overflow-hidden">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className="w-full h-auto rounded-lg border border-[#E7E5DE]/60"
      />
      <figcaption className="mt-2.5 text-xs font-mono text-[#566155] px-1">
        {caption}
      </figcaption>
    </figure>
  );
}
