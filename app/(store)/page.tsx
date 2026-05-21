import ProductCard from "@/components/product-card"

export default function Page() {
  return (
    <div className="mt-8 px-4 sm:mt-16 sm:px-6">
      <h1 className="text-2xl font-semibold sm:text-3xl">EL Shop</h1>
      <h2 className="mt-2 text-lg font-medium sm:text-xl">
        Browse Our Products
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
        {Array.from({ length: 10 }).map((_, index) => (
          <ProductCard key={index} />
        ))}
      </div>
    </div>
  )
}
