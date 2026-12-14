import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

export type ClinicService = {
  title: string;
  description: string;
  category: "Alignment" | "Relief" | "Recovery";
  icon: LucideIcon;
};

type ServiceCardProps = {
  service: ClinicService;
  onLearnMore: (service: ClinicService) => void;
};

export function ServiceCard({ service, onLearnMore }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-icon">
          <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span className="service-category">{service.category}</span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <button className="text-link" type="button" onClick={() => onLearnMore(service)}>
        Learn More <ArrowUpRight size={15} aria-hidden="true" />
      </button>
    </article>
  );
}
