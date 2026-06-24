"use client";

import Image from "next/image";
import { Copy, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { wedding } from "@/lib/wedding-data";

export function GiftSection() {
  return (
    <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
      <div className="rounded-[8px] border border-champagne/30 bg-white/45 p-6 shadow-veil backdrop-blur-xl dark:bg-white/10">
        <p className="font-luxury text-xs uppercase tracking-[0.3em] text-soft-gold">QR DuitNow</p>
        <div className="mt-6 grid place-items-center rounded-[8px] bg-porcelain p-6">
          <Image src={wedding.gift.duitNowQrUrl} alt="QR DuitNow" width={220} height={220} />
        </div>
      </div>
      <div className="rounded-[8px] border border-champagne/30 bg-white/45 p-6 shadow-veil backdrop-blur-xl dark:bg-white/10">
        <Gift className="h-5 w-5 text-soft-gold" />
        <h3 className="mt-5 font-luxury text-4xl text-ink dark:text-porcelain">Gift Details</h3>
        <dl className="mt-6 space-y-4 text-sm">
          <div>
            <dt className="uppercase tracking-[0.22em] text-ink-soft dark:text-white/50">Bank</dt>
            <dd className="mt-1 text-lg text-ink dark:text-porcelain">{wedding.gift.bankName}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.22em] text-ink-soft dark:text-white/50">Account Name</dt>
            <dd className="mt-1 text-lg text-ink dark:text-porcelain">{wedding.gift.accountName}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.22em] text-ink-soft dark:text-white/50">Account Number</dt>
            <dd className="mt-1 flex items-center justify-between gap-3 text-lg text-ink dark:text-porcelain">
              {wedding.gift.accountNumber}
              <Button size="icon" variant="ghost" onClick={() => navigator.clipboard.writeText(wedding.gift.accountNumber)} aria-label="Copy account number">
                <Copy className="h-4 w-4" />
              </Button>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
