import { Card, CardHeader } from "@/components/ui/card";
import type { MarketplaceProduct } from "@/lib/dashboard/types";

function ProductThumb({ product }: { product: MarketplaceProduct }) {
  if (product.image) {
    // Remote marketplace images are arbitrary hosts, so plain <img> avoids
    // having to allowlist every domain in next.config.
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={product.image}
        alt=""
        className="h-9 w-9 shrink-0 rounded-lg border border-line object-cover"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-subtle text-xs font-semibold uppercase text-muted"
    >
      {product.name.slice(0, 1)}
    </span>
  );
}

export function LatestProducts({ products }: { products: MarketplaceProduct[] }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader title="Latest Marketplace Products" />

      <div className="flex-1 overflow-x-auto px-6 pb-6">
        <table className="w-full min-w-[460px] border-separate border-spacing-0 text-left">
          <thead>
            <tr className="bg-subtle text-[11px] uppercase tracking-[0.06em] text-muted">
              <th scope="col" className="rounded-l-lg px-4 py-3 font-medium">
                Serial No.
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Product
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Popularity
              </th>
              <th scope="col" className="rounded-r-lg px-4 py-3 text-right font-medium">
                Percentage
              </th>
            </tr>
          </thead>

          <tbody>
            {products.map((product, index) => (
              <tr key={product.id}>
                <td className="px-4 py-4 text-sm text-ink-soft">{index + 1}</td>

                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <ProductThumb product={product} />
                    <span className="truncate text-sm text-ink">{product.name}</span>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <div
                    className="h-1.5 w-full max-w-[120px] overflow-hidden rounded-full bg-line"
                    role="img"
                    aria-label={`Popularity ${product.popularity}%`}
                  >
                    <div
                      className="h-full rounded-full bg-brand"
                      style={{ width: `${Math.min(100, Math.max(0, product.popularity))}%` }}
                    />
                  </div>
                </td>

                <td className="px-4 py-4 text-right">
                  <span className="inline-block rounded-md bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand-strong">
                    {product.price}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
