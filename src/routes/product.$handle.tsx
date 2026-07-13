import { createFileRoute, Link, useRouter, notFound } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { Suspense, useState } from "react";
import { ArrowLeft, Loader2, Plus } from "lucide-react";
import { PRODUCT_BY_HANDLE_QUERY, storefrontApiRequest } from "@/lib/shopify";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { useCartSync } from "@/hooks/useCartSync";

const productQueryOptions = (handle: string) =>
  queryOptions({
    queryKey: ["product", handle],
    queryFn: async () => {
      const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
      const product = data?.data?.product;
      if (!product) throw notFound();
      return product;
    },
    staleTime: 60_000,
  });

export const Route = createFileRoute("/product/$handle")({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(productQueryOptions(params.handle)),
  head: ({ params, loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Product"} — Adult Money` },
      { name: "description", content: (loaderData?.description ?? "").slice(0, 155) || "Adult Money product" },
      { property: "og:title", content: loaderData?.title ?? "Adult Money" },
      { property: "og:type", content: "product" },
      { property: "og:url", content: `/product/${params.handle}` },
      ...(loaderData?.images?.edges?.[0]?.node?.url
        ? [{ property: "og:image", content: loaderData.images.edges[0].node.url }]
        : []),
    ],
    links: [{ rel: "canonical", href: `/product/${params.handle}` }],
  }),
  component: ProductPage,
  notFoundComponent: () => (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-pixel text-primary mb-4">NOT FOUND</h1>
        <p className="text-muted-foreground mb-6">This product doesn't exist.</p>
        <Link to="/" className="text-primary underline">Back to shop</Link>
      </div>
    </div>
  ),
  errorComponent: ({ reset }) => {
    const router = useRouter();
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="text-xl font-pixel text-primary mb-4">SOMETHING BROKE</h1>
          <Button variant="pixel" onClick={() => { router.invalidate(); reset(); }}>Try again</Button>
        </div>
      </div>
    );
  },
});

function ProductPage() {
  useCartSync();
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<div className="p-10 text-center"><Loader2 className="animate-spin mx-auto" /></div>}>
          <ProductDetail />
        </Suspense>
      </main>
    </div>
  );
}

function ProductDetail() {
  const { handle } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQueryOptions(handle));
  const variants = product.variants.edges;
  const [variantIndex, setVariantIndex] = useState(0);
  const variant = variants[variantIndex]?.node;
  const image = product.images.edges[0]?.node;

  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);

  const onAdd = async () => {
    if (!variant) return;
    await addItem({
      product: { node: product },
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions ?? [],
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-4">
        <ArrowLeft className="w-4 h-4" /> Back
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
        <div className="aspect-square rounded-lg border-2 border-border bg-card overflow-hidden">
          {image ? (
            <img src={image.url} alt={image.altText ?? product.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">No image</div>
          )}
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl text-foreground mb-3">{product.title}</h1>
          <p className="font-pixel text-primary text-lg mb-6">
            {variant?.price.currencyCode ?? product.priceRange.minVariantPrice.currencyCode}{" "}
            {parseFloat(variant?.price.amount ?? product.priceRange.minVariantPrice.amount).toFixed(2)}
          </p>
          {variants.length > 1 && (
            <div className="mb-6">
              <p className="text-xs uppercase text-muted-foreground mb-2">Variant</p>
              <div className="flex flex-wrap gap-2">
                {variants.map((v: { node: { id: string; title: string } }, i: number) => (
                  <button
                    key={v.node.id}
                    onClick={() => setVariantIndex(i)}
                    className={`px-3 py-1.5 rounded-md border-2 text-sm transition-colors ${
                      i === variantIndex ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50"
                    }`}
                  >
                    {v.node.title}
                  </button>
                ))}
              </div>
            </div>
          )}
          <Button variant="coin" size="lg" className="w-full sm:w-auto" onClick={onAdd} disabled={isLoading || !variant?.availableForSale}>
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Plus className="w-4 h-4 mr-1" /> Add to Cart</>}
          </Button>
          {product.description && (
            <div className="prose prose-invert mt-8 text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
              {product.description}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
