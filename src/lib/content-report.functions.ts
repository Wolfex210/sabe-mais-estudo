import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { validateContentReport, type ContentReportInput } from "@/lib/content-report";

export const submitContentReport = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: ContentReportInput) => validateContentReport(input))
  .handler(async ({ data, context }) => {
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await context.supabase
      .from("content_reports")
      .select("id", { count: "exact", head: true })
      .gte("created_at", since);
    if (countError) throw new Error("Não foi possível validar o envio agora.");
    if ((count ?? 0) >= 10) return { ok: false as const, error: "Você enviou muitos avisos em pouco tempo. Aguarde uma hora e tente novamente." };
    const { data: report, error } = await context.supabase
      .from("content_reports")
      .insert({ user_id: context.userId, subject_slug: data.subjectSlug, content_id: data.contentId, category: data.category, message: data.message, page_path: data.pagePath })
      .select("id")
      .single();
    if (error) throw new Error("Não foi possível registrar o aviso agora.");
    return { ok: true as const, id: report.id };
  });
