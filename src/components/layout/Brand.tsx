import Image from "next/image";
import { site } from "@/config/site";

export function Brand() {
  return (
    <a
      href="/#home"
      className="brand inline-flex items-center gap-2"
      aria-label={site.name + " home"}
    >
      <Image src="/brand/mark.svg" alt="" width={40} height={40} priority />
      {site.name}
    </a>
  );
}
