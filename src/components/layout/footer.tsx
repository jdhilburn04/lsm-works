import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig, navigation, services } from "@/content/data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-navy" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          {/* Brand + Contact */}
          <div className="space-y-6">
            <Link href="/" className="inline-block" aria-label="LSM Home">
              <Image
                src="/Primary.svg"
                alt="LSM"
                width={80}
                height={48}
                className="h-8 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-sm text-white/60 leading-relaxed">
              Growth marketing for franchise brands &amp; multi-location businesses.
              Nashville &amp; Las Vegas.
            </p>
            <div className="space-y-3">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2 text-sm text-white/60 hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-sm text-white/60 hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {siteConfig.email}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/60 hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/book-a-call"
                  className="text-sm text-white/60 hover:text-primary transition-colors"
                >
                  Book a Call
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="text-sm text-white/60 hover:text-primary transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Offices</h3>
            <div className="space-y-6">
              {siteConfig.offices.map((office) => (
                <div key={office.city} className="space-y-1">
                  <p className="text-sm font-medium text-white">{office.city}</p>
                  <a
                    href={office.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 text-sm text-white/60 hover:text-primary transition-colors"
                  >
                    <MapPin className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {office.address}
                      <br />
                      {office.cityState}
                    </span>
                  </a>
                  <p className="text-xs text-white/40">{office.hours}</p>
                </div>
              ))}
            </div>

            {/* Calendly Embed Placeholder */}
            <div className="mt-6 p-4 rounded-lg border border-white/10 bg-white/5">
              <p className="text-xs text-white/40 text-center">
                📅 Calendar embed placeholder
                <br />
                <span className="text-xs opacity-60">Replace with Calendly/Cal.com widget</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {currentYear} LSM. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-xs text-white/40 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-white/40 hover:text-white transition-colors"
            >
              Terms & Conditions
            </Link>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {Object.entries(siteConfig.social).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-primary transition-colors"
                  aria-label={`Follow LSM on ${platform}`}
                >
                  <span className="text-xs capitalize">{platform}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
