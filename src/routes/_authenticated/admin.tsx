import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, Trash2, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { PRODUCT_KEYS, type ProductKey } from "@/lib/reviews";
import { useReviewPhotos } from "@/hooks/useReviewPhotos";
import { deleteReviewPhoto } from "@/lib/reviewPhotos.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Review photo portal · Adult Money" },
      { name: "description", content: "Upload and manage customer review photos for Adult Money products." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Review photo portal · Adult Money" },
      { property: "og:description", content: "Private tool for managing Adult Money review photos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [productKey, setProductKey] = useState<ProductKey>("chill-lights");
  const [uploading, setUploading] = useState(false);
  const { data: photos, isLoading } = useReviewPhotos();

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return setIsAdmin(false);
      const { data: roleRow } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", data.user.id)
        .eq("role", "admin")
        .maybeSingle();
      setIsAdmin(Boolean(roleRow));
    });
  }, []);

  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const ext = file.name.split(".").pop() ?? "jpg";
        const path = `${productKey}/${crypto.randomUUID()}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from("review-photos")
          .upload(path, file, { contentType: file.type, upsert: false });
        if (upErr) throw upErr;
        const { error: insErr } = await supabase
          .from("review_photos")
          .insert({ product_key: productKey, image_path: path });
        if (insErr) throw insErr;
      }
      await queryClient.invalidateQueries({ queryKey: ["review-photos"] });
      toast.success("Photos uploaded");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const onDelete = async (id: string) => {
    try {
      await deleteReviewPhoto({ data: { id } });
      await queryClient.invalidateQueries({ queryKey: ["review-photos"] });
      toast.success("Photo removed");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not remove photo");
    }
  };

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  const current = (photos ?? []).filter((p) => p.productKey === productKey);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 mx-auto w-full max-w-4xl px-5 py-10">
        <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <div className="min-w-0">
            <h1 className="truncate text-3xl font-bold -tracking-[0.5px]">Review photos</h1>
            <p className="mt-1 text-[14px] text-muted-foreground">
              Upload customer photos. Each product spreads them over 2 to 3 of its reviews.
            </p>
          </div>
          <Button variant="outline" onClick={signOut} className="shrink-0">Sign out</Button>
        </header>

        {isAdmin === false && (
          <div className="mt-8 border border-border rounded-xl p-6 bg-secondary">
            <p className="font-bold">This account is not the store owner.</p>
            <p className="text-sm text-muted-foreground mt-1">
              Only the first account created on this store can manage review photos.
            </p>
          </div>
        )}

        {isAdmin && (
          <>
            <div className="mt-8 flex flex-wrap gap-2">
              {PRODUCT_KEYS.map((p) => (
                <button
                  key={p.key}
                  onClick={() => setProductKey(p.key)}
                  className={`px-3.5 py-2 rounded-lg border text-sm font-semibold ${
                    p.key === productKey
                      ? "border-border bg-primary text-primary-foreground"
                      : "border-border bg-background hover:bg-muted"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <label className="mt-6 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border rounded-2xl bg-background py-12 cursor-pointer hover:bg-muted">
              {uploading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <Upload className="w-6 h-6" />
              )}
              <span className="font-bold text-sm">
                {uploading ? "Uploading..." : "Choose or drop images"}
              </span>
              <span className="text-xs text-muted-foreground">JPG or PNG, multiple allowed</span>
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => onFiles(e.target.files)}
              />
            </label>

            <h2 className="mt-9 text-lg font-bold">Current photos ({current.length})</h2>
            {isLoading ? (
              <Loader2 className="mt-4 w-5 h-5 animate-spin" />
            ) : current.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">No photos for this product yet.</p>
            ) : (
              <div className="mt-4 grid grid-cols-3 sm:grid-cols-5 gap-3">
                {current.map((p) => (
                  <div key={p.id} className="relative border border-border rounded-xl overflow-hidden">
                    <img src={p.url} alt="Review upload" className="aspect-square w-full object-cover" />
                    <button
                      onClick={() => onDelete(p.id)}
                      aria-label="Delete photo"
                      className="absolute top-1.5 right-1.5 bg-background border border-border rounded-lg p-1.5 hover:bg-destructive hover:text-destructive-foreground"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}