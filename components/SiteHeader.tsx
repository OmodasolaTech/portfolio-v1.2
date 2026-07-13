"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/Brand/logo.svg";
import { siteContent } from "@/lib/content";

export function SiteHeader() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.35, rootMargin: "-10% 0px -10% 0px" }
    );

    Array.from(sections).forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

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
            {siteContent.navigation.items.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <li
                  key={item.href}
                  className={`site-header__nav-item${isActive ? " site-header__nav-item--active" : ""}`}
                >
                  <Link href={item.href}>{item.label}</Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link href="#contact" className="site-header__cta-btn">
          <span>Let's talk</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </header>
  );
}
