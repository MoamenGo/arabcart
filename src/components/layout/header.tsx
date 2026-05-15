"use client";

import Link from "next/link";
import { Menu, Search, ShoppingCart, UserRound, X } from "lucide-react";
import { useState } from "react";
import { navLinks, storeConfig } from "@/config/store";
import { useCartStore } from "@/stores/cart-store";
import { Button } from "@/components/ui/button";

export function Header() {
  const [open, setOpen] = useState(false);
  const count = useCartStore((state) => state.count());

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-black text-slate-950">
          <span className="grid size-10 place-items-center rounded-md bg-primary-600 text-white">AC</span>
          <span>{storeConfig.logoText}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-md px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100">
              {link.label}
            </Link>
          ))}
        </nav>

        <form action="/search" className="hidden min-w-72 items-center rounded-md border border-slate-200 bg-slate-50 px-3 lg:flex">
          <Search className="size-4 text-slate-400" aria-hidden />
          <input name="q" placeholder="ابحث عن منتج..." className="h-10 flex-1 bg-transparent px-2 text-sm outline-none" />
        </form>

        <div className="flex items-center gap-2">
          <Link href="/account" className="focus-ring grid size-10 place-items-center rounded-md border border-slate-200 bg-white" aria-label="حسابي">
            <UserRound className="size-5" />
          </Link>
          <Link href="/cart" className="focus-ring relative grid size-10 place-items-center rounded-md border border-slate-200 bg-white" aria-label="السلة">
            <ShoppingCart className="size-5" />
            {count > 0 ? (
              <span className="absolute -left-2 -top-2 grid min-w-5 place-items-center rounded-full bg-primary-600 px-1 text-xs font-black text-white">
                {count}
              </span>
            ) : null}
          </Link>
          <Button variant="ghost" className="px-3 lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="القائمة">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="container-page grid gap-2 py-4">
            <form action="/search" className="flex items-center rounded-md border border-slate-200 bg-slate-50 px-3">
              <Search className="size-4 text-slate-400" aria-hidden />
              <input name="q" placeholder="ابحث عن منتج..." className="h-10 flex-1 bg-transparent px-2 text-sm outline-none" />
            </form>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-md px-3 py-2 font-bold text-slate-700 hover:bg-slate-100" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
