import Link from "next/link";
import { site } from "@/content/site";
import { DotGrid } from "@/components/ui/DotGrid";
import { Led } from "@/components/ui/Led";
import { Logo } from "./Logo";

const { footer } = site;

export function Footer() {
  return (
    <DotGrid as="footer" tone="dark" className="bg-espresso text-cream">
      <div className="wrap grid grid-cols-2 gap-x-[30px] gap-y-10 border-t border-bark pt-14 pb-12 text-[14.5px] leading-[normal] lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" aria-label={site.nav.homeLabel} className="flex w-fit rounded-full">
            <Logo className="-ml-1 h-16" />
          </Link>
          <p className="mt-3.5 max-w-[280px] leading-[1.6] text-tan">{footer.blurb}</p>
          <p className="mt-[18px] flex items-center gap-2 font-mono text-[12px] uppercase text-dust">
            <Led tone="live" size={7} pulse />
            {footer.status}
          </p>
        </div>

        {footer.columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="font-mono text-[12px] font-normal uppercase text-dust">{column.title}</h2>
            <ul className="mt-3 flex flex-col gap-3 text-oat">
              {column.links.map((link) => (
                <li key={link.label}>
                  {link.external || link.href === "#" ? (
                    <a href={link.href} className="rounded-sm transition-colors hover:text-cream">
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className="rounded-sm transition-colors hover:text-cream">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </DotGrid>
  );
}
