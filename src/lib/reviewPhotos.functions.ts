import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export interface ReviewPhoto {
  id: string;
  productKey: string;
  url: string;
}

/**
 * Public read-only listing of review photos with short-lived signed URLs.
 * The bucket is private, so URLs are minted server-side.
 */
export const listReviewPhotos = createServerFn({ method: "GET" }).handler(
  async (): Promise<ReviewPhoto[]> => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data, error } = await supabaseAdmin
        .from("review_photos")
        .select("id, product_key, image_path")
        .order("created_at", { ascending: true });
      if (error || !data?.length) return [];

      const { data: signed } = await supabaseAdmin.storage
        .from("review-photos")
        .createSignedUrls(
          data.map((row) => row.image_path),
          60 * 60 * 12,
        );

      return data
        .map((row, i) => ({
          id: row.id,
          productKey: row.product_key,
          url: signed?.[i]?.signedUrl ?? "",
        }))
        .filter((p) => p.url);
    } catch {
      return [];
    }
  },
);

/** Admin-only: remove a review photo row and its stored file. */
export const deleteReviewPhoto = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data, context }) => {
    const { data: roleRow } = await context.supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", context.userId)
      .eq("role", "admin")
      .maybeSingle();
    if (!roleRow) throw new Error("Forbidden");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("review_photos")
      .select("image_path")
      .eq("id", data.id)
      .maybeSingle();
    if (error) throw error;
    if (!row) return { ok: true };

    await supabaseAdmin.storage.from("review-photos").remove([row.image_path]);
    await supabaseAdmin.from("review_photos").delete().eq("id", data.id);
    return { ok: true };
  });