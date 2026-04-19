import Link from "next/link";
import type { CaseItem } from "@/data/cases";

type Props = {
  item: CaseItem;
};

export function CaseCard({ item }: Props) {
  return (
    <article className="container block">
      <div className="placeholder-media">replace cover image</div>
      <h3>{item.title}</h3>
      <p>{item.category}</p>
      <p>{item.role}</p>
      <Link className="button" href={`/cases/${item.slug}`}>
        Open Case
      </Link>
    </article>
  );
}
