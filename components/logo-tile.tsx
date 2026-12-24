import Image from "next/image";
import type { Logo } from "@/lib/data";

type LogoTileProps = { name: string; logo?: Logo; initials: string };

/** A square organization logo, or its initials when there is no logo file. The parent sets the width. */
export function LogoTile({ name, logo, initials }: LogoTileProps) {
  if (!logo) {
    return (
      <span className="logo-tile is-initials" aria-hidden="true">
        {initials}
      </span>
    );
  }

  return (
    <span className={`logo-tile ${logo.fit ? `is-${logo.fit}` : ""}`}>
      <Image src={logo.src} alt={`${name} logo`} width={72} height={72} />
    </span>
  );
}
