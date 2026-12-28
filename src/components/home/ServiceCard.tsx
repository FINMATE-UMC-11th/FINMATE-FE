import { ChevronRight, type LucideIcon } from "lucide-react";

type ServiceCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function ServiceCard({
  icon: Icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <div
      className="relative rounded-2xl border
        border-[#EDEDED] bg-white p-4 pr-10"
    >
      <div
        className="flex h-10 w-10 items-center
          justify-center rounded-xl bg-[#EDF3FC]"
      >
        <Icon size={22} color="#4559D7" aria-hidden="true" />
      </div>

      <h3 className="mt-2 break-keep text-[17px] font-bold text-[#191E32]">
        {title}
      </h3>

      <p
        className="mt-1 whitespace-pre-line break-keep
          text-[13px] leading-5 text-[#606573]"
      >
        {description}
      </p>

      <ChevronRight
        size={14}
        aria-hidden="true"
        className="absolute top-1/2 right-4
          -translate-y-1/2 text-[#555555]"
      />
    </div>
  );
}