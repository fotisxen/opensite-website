import Image from "next/image";

// Screenshot of a real project, rendered server side.
//
// This used to be a client component that kept the image out of the markup
// until an IntersectionObserver said it was near the viewport. That saved a
// little bandwidth on phones but cost far more than it saved: the rendered
// HTML of almost every Greek page contained no <img> at all, so neither the
// alt text nor the file was in the page a crawler is served. Google can run
// the JavaScript, but images that appear only after it runs are regularly
// left out of Google Images, and the delay pushes back the largest paint.
//
// Native loading="lazy" does the same job inside the browser, and the <img>
// is in the HTML from the start. The box keeps the aspect ratio so nothing
// shifts while the file arrives.
export default function WorkShot({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <div style={{ aspectRatio: `${width} / ${height}` }} className="bg-surface-container">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="h-auto w-full"
      />
    </div>
  );
}
