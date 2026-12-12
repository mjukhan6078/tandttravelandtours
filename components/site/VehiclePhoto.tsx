import Image from "next/image";
import { Bus, Car } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TransportVehicle } from "@/lib/site/transport";

/** Vehicle photo with its licence credit, or an icon until a photo is added (lib/site/transport.ts or the agent portal). */
export default function VehiclePhoto({ vehicle: v, className, sizes = "(max-width: 768px) 100vw, 400px" }: { vehicle: TransportVehicle; className?: string; sizes?: string }) {
  const Icon = v.seats > 7 ? Bus : Car;
  return (
    <div className={cn("relative overflow-hidden bg-secondary", className)}>
      {v.image ? (
        <Image src={v.image} alt={v.model} fill sizes={sizes} className="object-cover" />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-navy/25">
          <Icon className="size-16" strokeWidth={1.25} />
        </div>
      )}
      {v.image && v.photoCredit && (
        <p className="absolute right-2 bottom-1.5 left-2 truncate text-[10px] text-white/85 [text-shadow:0_1px_2px_rgb(0_0_0/0.7)]">
          Photo:{" "}
          <a href={v.photoCredit.source} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
            {v.photoCredit.author}
          </a>
          ,{" "}
          <a href={v.photoCredit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
            {v.photoCredit.license}
          </a>
        </p>
      )}
    </div>
  );
}
