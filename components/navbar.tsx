"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, ShoppingBag, ShoppingCart } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <div className="sticky top-0 z-10 flex items-center justify-between bg-white px-2 py-4 dark:bg-black sm:py-6">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 sm:gap-4">
        <div className="grid h-9 w-10 place-items-center rounded bg-primary text-primary-foreground sm:h-10 sm:w-11">
          <ShoppingBag className="size-4 sm:size-5" />
        </div>
        <p className="text-base font-semibold sm:text-lg">EL Shop</p>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden items-center gap-x-8 md:flex">
        <ShoppingCart className="cursor-pointer" />
        <p className="font-semibold">Jon Doe</p>
        <Link
          href="/login"
          className="border border-primary px-6 py-1.5 text-sm hover:bg-primary/90 hover:text-white"
        >
          Login
        </Link>
      </div>

      {/* Mobile Navigation - Sheet */}
      <div className="md:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="size-9">
              <Menu className="size-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>

          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle>
                <Link
                  href="/"
                  className="flex items-center gap-3"
                  onClick={() => setOpen(false)}
                >
                  <div className="grid h-9 w-10 place-items-center rounded bg-primary text-primary-foreground">
                    <ShoppingBag className="size-4" />
                  </div>
                  <span className="text-base font-semibold">EL Shop</span>
                </Link>
              </SheetTitle>
            </SheetHeader>

            <Separator />

            <nav className="flex flex-col gap-1 px-4">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                Home
              </Link>

              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                <ShoppingCart className="size-4" />
                Cart
              </Link>

              <Separator className="my-2" />

              <div className="px-3 py-2">
                <p className="text-sm font-semibold">Jon Doe</p>
                <p className="text-xs text-muted-foreground">
                  jon@example.com
                </p>
              </div>

              <Separator className="my-2" />

              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="mx-3 mt-2 block border border-primary px-6 py-2 text-center text-sm font-medium transition-colors hover:bg-primary/90 hover:text-white"
              >
                Login
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}

export default Navbar
