import Link from "next/link"
import Image from "next/image"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Minus, Plus, ShoppingCart } from "lucide-react"
import { Input } from "@/components/ui/input"
import ReviewsSection from "@/components/review"

type PageProps = {
  params: Promise<{
    id: string
  }>
}

const page = async ({ params }: PageProps) => {
  const { id } = await params

  return (
    <div className="mt-10">
      <div className="mx-auto max-w-5xl">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Samsung Galaxy S21 {id} </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-10 md:grid-cols-2">
          <div>
            <Image
              src="/images/miles.jpg"
              alt="Product"
              width={300}
              height={300}
              className="w-full rounded object-cover"
            />
          </div>

          <div className="space-y-6 sm:space-y-10">
            <h1 className="mb-2 text-2xl font-bold sm:mb-4 sm:text-4xl">Samsung Galaxy S21 {id}</h1>

            <p className="text-gray-500 dark:text-gray-300">
              The Magnet Wireless Battery Pack is compatible with Qi2-supported
              devices, including the Galaxy S25 series, Galaxy Z Fold7, Z Flip7,
              Galaxy S26 series or later models. For Galaxy devices, ensure your
              device or case supports Qi2 for optimal charging performance.
            </p>

            <p className="text-2xl font-bold sm:text-3xl">$19.99</p>

            <div className="flex w-full items-center sm:w-auto">
              <Button className="h-10 w-10 shrink-0 rounded">
                <Minus />
              </Button>
              <Input className="h-10 rounded-none" />
              <Button className="h-10 w-10 shrink-0 rounded">
                <Plus />
              </Button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-x-5">
              <Button
                variant={"outline"}
                className="flex h-11 w-full items-center gap-x-3 rounded text-sm sm:text-base"
              >
                <ShoppingCart className="size-5" />
                Add to Cart
              </Button>
              <Button className="h-11 w-full rounded text-sm sm:text-base">Buy Now</Button>
            </div>
          </div>
        </div>
      </div>

      <ReviewsSection />
    </div>
  )
}

export default page
