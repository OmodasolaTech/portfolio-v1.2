import Image from "next/image";
import Link from "next/link";
import logo from "@/Brand/logo.svg";
import { siteContent } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="site-header" aria-label="Site header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__brand" aria-label="Dasola home">
          <Image
            src={logo}
            alt="Dasola logo"
            width={140}
            height={40}
            priority
            className="site-header__logo"
          />
        </Link>

        <nav className="site-header__nav" aria-label="Primary navigation">
          <ul>
            {siteContent.navigation.items.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="#contact" className="site-header__cta">
          {siteContent.navigation.cta}
        </Link>
      </div>
    </header>
  );
}
