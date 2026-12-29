import Link from "next/link";
import { site, type NavLink } from "@/content/site";
import { Logo } from "./Logo";

const { footer } = site;

const linkClass = "rounded-sm transition-colors hover:text-cream";

function FooterLink({ link }: { link: NavLink }) {
  return link.external || link.href === "#" ? (
    <a href={link.href} className={linkClass}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className={linkClass}>
      {link.label}
    </Link>
  );
}

export function Footer() {
  const { contact } = footer;

  return (
    <footer className="bg-espresso text-cream">
      <div className="wrap border-t border-bark pt-[72px] pb-10 text-[15px] leading-[1.45]">
        <div className="grid grid-cols-2 gap-x-[30px] gap-y-10 pb-14 lg:grid-cols-[285fr_190fr_190fr_190fr_266fr]">
          <div className="max-lg:col-span-2">
            <Link href="/" aria-label={site.nav.homeLabel} className="flex w-fit rounded-md">
              <Logo className="-ml-0.5 h-11" />
            </Link>
            <p className="mt-5 max-w-[260px] leading-[1.5] text-tan">{footer.blurb}</p>
          </div>

          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-[14px] text-dust">{column.title}</h2>
              <ul className="mt-3 flex flex-col gap-2.5 text-[#e6dccb]">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <address aria-labelledby="footer-contact" className="not-italic">
            <h2 id="footer-contact" className="text-[14px] text-dust">
              {contact.title}
            </h2>
            <ul className="mt-3 flex flex-col gap-2.5 text-[#e6dccb]">
              <li>
                <a href={contact.phone.href} className={linkClass}>
                  {contact.phone.label}
                </a>
              </li>
              <li>
                <a href={contact.email.href} className={linkClass}>
                  {contact.email.label}
                </a>
              </li>
              <li>
                <a href={contact.address.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {contact.address.lines[0]}
                  <br />
                  {contact.address.lines[1]}
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-roast pt-6 text-[14px] text-dust">
          <p>{footer.copyright}</p>
          <ul className="flex gap-1.5">
            {footer.legal.map((link, i) => (
              <li key={link.label}>
                {i > 0 && (
                  <span aria-hidden="true" className="mr-1.5">
                    ·
                  </span>
                )}
                <FooterLink link={link} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
