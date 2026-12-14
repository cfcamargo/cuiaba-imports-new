import { Breadcrumbs, BreadcrumbItem } from "@astryxdesign/core/Breadcrumbs";

interface Crumb {
  label: string;
  href?: string;
}

export default function PageBreadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <Breadcrumbs variant="supporting" label="Você está em">
      {items.map((item, i) => (
        <BreadcrumbItem key={`${item.label}-${i}`} href={item.href} isCurrent={i === items.length - 1}>
          {item.label}
        </BreadcrumbItem>
      ))}
    </Breadcrumbs>
  );
}
