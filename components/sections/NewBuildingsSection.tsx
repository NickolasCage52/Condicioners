import Link from "next/link";
import { newBuildingsContent } from "@/content/site-content";
import { Button } from "@/components/ui/Button";

export function NewBuildingsSection() {
  return (
    <section className="py-16 lg:py-24 bg-terracotta-50/30">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        {newBuildingsContent.badge && (
          <span className="inline-block px-4 py-2 rounded-full bg-terracotta-100 text-terracotta-700 text-sm font-medium mb-6">
            {newBuildingsContent.badge}
          </span>
        )}
        <h2 className="text-3xl font-bold text-sand-900 mb-6">
          {newBuildingsContent.h2}
        </h2>
        <div className="space-y-4 text-sand-600 text-left">
          {newBuildingsContent.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <Link href="/new-buildings" className="inline-block mt-8">
          <Button size="lg">{newBuildingsContent.cta}</Button>
        </Link>
      </div>
    </section>
  );
}
