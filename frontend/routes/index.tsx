import { Handlers, PageProps } from "$fresh/server.ts";
import ProductBoard from "../islands/ProductBoard.tsx";
import { Product } from "../utils/api.ts";

export const handler: Handlers<Product[]> = {
  async GET(_, ctx) {
    try {
      const res = await fetch("http://localhost:8000/api/products").catch(() => null);
      if (!res || !res.ok) {
        return ctx.render([]);
      }
      const data = await res.json();
      const products = data.data || data;
      return ctx.render(products);
    } catch {
      return ctx.render([]);
    }
  },
};

export default function Home({ data }: PageProps<Product[]>) {
  return (
    <ProductBoard initialProducts={data} />
  );
}
