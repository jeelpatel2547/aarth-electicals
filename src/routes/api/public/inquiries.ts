import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const InquirySchema = z.object({
  name: z.string().trim().min(1).max(100),
  company_name: z.string().trim().max(150).optional().nullable(),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(4).max(30),
  whatsapp: z.string().trim().max(30).optional().nullable(),
  city: z.string().trim().max(80).optional().nullable(),
  state: z.string().trim().max(80).optional().nullable(),
  product_service: z.string().trim().max(150).optional().nullable(),
  capacity: z.string().trim().max(80).optional().nullable(),
  quantity: z.string().trim().max(50).optional().nullable(),
  project_requirement: z.string().trim().max(2000).optional().nullable(),
  message: z.string().trim().min(1).max(3000),
  preferred_contact: z.string().trim().max(30).optional().nullable(),
  attachment_url: z.string().trim().max(500).optional().nullable(),
  attachment_name: z.string().trim().max(200).optional().nullable(),
});

function getClientIp(request: Request): string | null {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    null
  );
}

export const Route = createFileRoute("/api/public/inquiries")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON" }, { status: 400 });
        }
        const parsed = InquirySchema.safeParse(payload);
        if (!parsed.success) {
          return Response.json(
            { error: "Validation failed", details: parsed.error.flatten() },
            { status: 400 },
          );
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin
          .from("inquiries")
          .insert({
            ...parsed.data,
            ip_address: getClientIp(request),
            user_agent: request.headers.get("user-agent")?.slice(0, 500) ?? null,
          })
          .select("id, created_at")
          .single();

        if (error) {
          console.error("inquiry insert failed", error);
          return Response.json({ error: "Failed to save inquiry" }, { status: 500 });
        }

        return Response.json({ ok: true, id: data.id, created_at: data.created_at });
      },
    },
  },
});
