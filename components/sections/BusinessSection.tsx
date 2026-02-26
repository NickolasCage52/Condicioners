import Link from "next/link";
import { businessContent } from "@/content/site-content";
import { Button } from "@/components/ui/Button";

export function BusinessSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-sand-900 mb-6">
          {businessContent.h2}
        </h2>
        <div className="space-y-4 text-sand-600 text-left">
          {businessContent.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <Link href="/business" className="inline-block mt-8">
          <Button size="lg">{businessContent.cta}</Button>
        </Link>
      </div>
    </section>
  );
}
