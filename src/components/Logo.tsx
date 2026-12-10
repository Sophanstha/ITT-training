import Image from "next/image";
import { images } from "@/config/site";

export default function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const light = variant === "light";
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span
        className={`relative block size-14 shrink-0 overflow-hidden rounded-full md:size-[72px] ${
          light ? "bg-white" : ""
        }`}
      >
        <Image
          src={images.logo}
          alt=""
          fill
          sizes="72px"
          className={light ? "object-contain" : "object-contain mix-blend-multiply"}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[30px] tracking-tight md:text-[38px] ${
            light ? "text-white" : "text-ink"
          }`}
        >
          New ITC<span className={light ? "text-blush" : "text-plum"}>.</span>
        </span>
        <span
          className={`label mt-1 text-[10px] tracking-[2px] md:text-[11px] ${
            light ? "text-white/80" : "text-ink"
          }`}
        >
          Training Center
        </span>
      </span>
    </span>
  );
}
