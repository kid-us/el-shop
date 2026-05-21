import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ShoppingCart, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface ProductCardProps {
  name: string
  description: string
  rating: number
  image: string
  price: number
  id: number | string
}

const ProductCard = () => {
  return (
    <Link href="/product/29">
      <Card className="rounded shadow-none transition-transform duration-300 hover:scale-102">
        <CardContent>
          <Image
            src="/images/miles.jpg"
            alt="Product"
            width={300}
            height={300}
            className="h-48 w-full rounded object-cover sm:h-72"
          />
        </CardContent>

        <CardHeader className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold">Product Name</CardTitle>
            <CardDescription>Description of the product</CardDescription>
          </div>
          <ShoppingCart className={`size-5.5`} />
        </CardHeader>

        <CardFooter className="flex justify-between">
          <p className="text-base font-bold">$19.99</p>
          <div className="flex items-center gap-px">
            <Star className="size-4 fill-amber-600 text-zinc-300" />
            <Star className="size-4 fill-amber-600 text-zinc-300" />
            <Star className="size-4 fill-amber-600 text-zinc-300" />
            <Star className="size-4 fill-amber-600 text-zinc-300" />
            <Star className="size-4 fill-amber-600 text-zinc-300" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  )
}

export default ProductCard
