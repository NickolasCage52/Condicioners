import Link from "next/link";
import { services } from "@/content/site-content";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function ServicesSection() {
  return (
    <section className="py-16 lg:py-24 bg-sand-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-sand-900 text-center mb-12">
          Услуги
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv) => (
            <Card key={srv.title} className="flex flex-col">
              <h3 className="font-semibold text-sand-900 text-lg">{srv.title}</h3>
              <p className="mt-2 text-sand-600 text-sm flex-1">{srv.description}</p>
              <div className="mt-4">
                {srv.href === "/catalog" || srv.href.includes("services") ? (
                  <Link href={srv.href}>
                    <Button variant="outline" size="sm">
                      {srv.cta}
                    </Button>
                  </Link>
                ) : (
                  <Link href={srv.href}>
                    <Button variant="outline" size="sm">
                      {srv.cta}
                    </Button>
                  </Link>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
