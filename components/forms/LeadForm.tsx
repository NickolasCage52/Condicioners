"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { siteConfig } from "@/content/site-content";
import { getLeadApiUrl } from "@/lib/lead-api";

const schema = z.object({
  name: z.string().min(2, "Введите имя"),
  phone: z.string().min(10, "Введите корректный телефон"),
  area: z.string().optional(),
  consent: z.boolean().refine((v) => v === true, "Необходимо согласие"),
});

type FormData = z.infer<typeof schema>;

interface LeadFormProps {
  source?: string;
  tag?: string;
  onSuccess?: () => void;
  buttonText?: string;
  showArea?: boolean;
}

export function LeadForm({
  source = "final_cta",
  tag,
  onSuccess,
  buttonText = "Хочу расчёт",
  showArea = true,
}: LeadFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    setError,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { consent: false },
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch(getLeadApiUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          source,
          tag,
          comment: data.area ? `Площадь: ${data.area}` : undefined,
          consent: data.consent,
        }),
      });
      if (!res.ok) throw new Error("Ошибка");
      onSuccess?.();
      if (typeof window !== "undefined" && (window as unknown as { ym?: (id: string, goal: string) => void }).ym) {
        (window as unknown as { ym: (id: string, goal: string) => void }).ym(
          process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID || "",
          "form_submit"
        );
      }
    } catch {
      setError("root", { message: "Не удалось отправить. Попробуйте позже или позвоните нам." });
    }
  };

  if (isSubmitSuccessful) {
    return (
      <div className="text-center py-6">
        <p className="text-lg font-semibold text-accent-dark mb-2">Спасибо!</p>
        <p className="text-sand-600">Мы перезвоним в течение нескольких часов.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-sand-700 mb-1">Имя *</label>
        <input
          {...register("name")}
          className="w-full px-4 py-2 rounded-lg border border-sand-200 focus:ring-2 focus:ring-accent"
          placeholder="Ваше имя"
        />
        {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-sand-700 mb-1">Телефон *</label>
        <input
          {...register("phone")}
          type="tel"
          className="w-full px-4 py-2 rounded-lg border border-sand-200 focus:ring-2 focus:ring-accent"
          placeholder="+7 (999) 123-45-67"
        />
        {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
      </div>
      {showArea && (
        <div>
          <label className="block text-sm font-medium text-sand-700 mb-1">Площадь (м²) — необязательно</label>
          <input
            {...register("area")}
            className="w-full px-4 py-2 rounded-lg border border-sand-200 focus:ring-2 focus:ring-accent"
            placeholder="25"
          />
        </div>
      )}
      <div className="flex items-start gap-2">
        <input type="checkbox" {...register("consent")} id="consent-cta" className="mt-1" />
        <label htmlFor="consent-cta" className="text-sm text-sand-600">
          Соглашаюсь на{" "}
          <Link href="/privacy#pd" className="text-accent hover:underline">
            обработку персональных данных
          </Link>
        </label>
      </div>
      {errors.consent && <p className="text-red-600 text-sm">{errors.consent.message}</p>}
      {errors.root && <p className="text-red-600 text-sm">{errors.root.message}</p>}
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Отправка..." : buttonText}
      </Button>
      <p className="text-xs text-sand-500 text-center">Мастер перезвонит в течение 2 часов</p>
    </form>
  );
}
