"use client";

import {
  Call02Icon,
  Message01Icon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { siteConfig } from "@/config/site";
import { BrandButton } from "../BrandButton/BrandButton";

export interface InquiryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  itemName?: string;
}

export function InquiryDialog({
  open,
  onOpenChange,
  itemName,
}: InquiryDialogProps) {
  const { shop } = siteConfig;
  const message = itemName
    ? `Hello ${shop.firmName}, I would like to enquire about: ${itemName}. Please confirm availability.`
    : `Hello ${shop.firmName}, I would like to check medicine availability.`;
  const whatsappUrl = `https://wa.me/${shop.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl p-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-medium tracking-[-0.02em] text-foreground">
            {itemName ? `Enquire: ${itemName}` : `Contact ${shop.firmName}`}
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
            No account or checkout needed. Message us on WhatsApp or call our
            pharmacy counter directly to confirm availability and pickup.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <BrandButton
              type="button"
              className="h-11 w-full rounded-xl text-sm font-semibold"
            >
              <HugeiconsIcon
                icon={Message01Icon}
                strokeWidth={2}
                className="size-4"
              />
              <span>Send Message on WhatsApp</span>
            </BrandButton>
          </a>

          <a href={shop.phoneHref} className="block">
            <BrandButton
              type="button"
              variant="outline"
              className="h-11 w-full rounded-xl text-sm font-semibold"
            >
              <HugeiconsIcon
                icon={Call02Icon}
                strokeWidth={2}
                className="size-4"
              />
              <span>Call {shop.phoneDisplay}</span>
            </BrandButton>
          </a>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl bg-muted/80 p-3.5 text-xs leading-relaxed text-muted-foreground">
          <HugeiconsIcon
            icon={Shield01Icon}
            strokeWidth={1.8}
            className="mt-0.5 size-4 shrink-0 text-primary"
          />
          <p>{shop.prescriptionPolicy}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
