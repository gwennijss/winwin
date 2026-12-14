import { Suspense } from "react";
import { BrandDeckV2 } from "@/brand-deck-v2/BrandDeckV2";
import { slugs } from "@/brand-deck-v2/slugs";

export function generateStaticParams() {
  return [{ slide: [] }, ...slugs.map((slug) => ({ slide: [slug] }))];
}

type Props = PageProps<"/presentatie/v2/[[...slide]]">;

async function Resolved({ params }: Pick<Props, "params">) {
  const { slide } = await params;
  return <BrandDeckV2 initialSlug={slide?.[0]} />;
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#0B0A0D]" />}>
      <Resolved params={params} />
    </Suspense>
  );
}
