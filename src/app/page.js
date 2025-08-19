"use client"; // if using App Router
import useSWR from "swr";
import Header from "../components/Header";
import { CartProvider } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

// SWR fetcher function
const fetcher = (url) => fetch(url).then((res) => res.json());

function MyApp() {
  const { data: products, error, isLoading } = useSWR("/api/products", fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 5 * 60 * 1000, 
  });
   
  console.log(products);

  if (error) return <div>Failed to load products</div>;
  if (isLoading) return <div>Loading...</div>;

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Welcome to MyStore</h1>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </CartProvider>
  );
}

export default MyApp;
