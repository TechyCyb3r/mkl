import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaArrowUp, FaFacebookF, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaWhatsapp, FaYoutube } from "react-icons/fa";
import Icon from "@/components/Icon";
import NavLinks from "@/components/NavLinks";
import { footerLinks, socialMediaLinks } from "@/data/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "MK&L Civil Consultant Services · Sikar", template: "%s · MK&L Sikar" },
  description: "Civil consultancy for homes, commercial buildings and surveys in and around Sikar, Rajasthan.",
  icons: { icon: "/mkl.png" },
};

const socialIcons = { Instagram: FaInstagram, Facebook: FaFacebookF, LinkedIn: FaLinkedinIn, YouTube: FaYoutube };

function FooterSocials({ className = "" }: { className?: string }) {
  return <div className={`footer-socials ${className}`} aria-label="Social media links">{socialMediaLinks.map(({ name, href }) => {
    const SocialIcon = socialIcons[name];
    return <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} title={name}><SocialIcon aria-hidden="true" /></a>;
  })}</div>;
}

function SiteHeader() {
  return <header className="site-header">
    <Link className="brand" href="/" aria-label="MK&L Civil Consultant Services home"><Image src="/mkl.png" alt="MK&L Civil Consultant Services" width={150} height={140} priority /></Link>
    <NavLinks />
    <Link className="header-cta" href="/contact">Talk to us<Icon name="arrow" /></Link>
  </header>;
}

function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><Link className="footer-logo-link" href="/" aria-label="MK&L Civil Consultant Services home"><Image className="footer-logo" src="/mkl.png" alt="MK&L Civil Consultant Services" width={150} height={140} /></Link><span>Civil Consultant Services</span><span className="footer-location"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>Sikar, Rajasthan</span></div>
      <div className="footer-links"><h2>Explore</h2><nav aria-label="Footer navigation">{footerLinks.map(([name, href]) => <Link key={href} href={href}><span className="footer-link-arrow" aria-hidden="true">↘</span><span className="footer-link-label">{name}</span></Link>)}</nav></div>
      <div className="footer-contact"><p className="footer-eyebrow">HAVE A PLOT OR A PLAN?</p><h2>Let’s make your next step clear.</h2><Link className="footer-cta" href="/contact">Talk to our team <Icon name="arrow" /></Link><p className="footer-note">Measured with care.<br />Built for the long term.</p></div>
    </div>
    <div className="footer-follow-row"><div><h3 className="footer-social-heading">Follow MK&amp;L</h3><p className="footer-social-copy">Project updates and ideas from our team.</p></div><FooterSocials /></div>
    <div className="footer-bottom"><span>© MK&amp;L Civil Consultant Services</span><span className="footer-bottom-note">Homes · Commercial · Surveys</span><div className="footer-bottom-actions"><Link className="footer-back-top" href="#top">Back to top <FaArrowUp aria-hidden="true" /></Link></div></div>
  </footer>;
}

function FloatingActions() {
  return <div className="floating-actions" aria-label="Contact shortcuts">
    <Link href="/contact" aria-label="WhatsApp MK&L" className="whatsapp-action"><FaWhatsapp aria-hidden="true" /></Link>
    <Link href="/contact" aria-label="Call MK&L" className="call-action"><FaPhoneAlt aria-hidden="true" /></Link>
  </div>;
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Plus+Jakarta+Sans:wght@400;600;800&family=Source+Serif+4:wght@700&display=swap" rel="stylesheet" /></head><body id="top"><SiteHeader />{children}<SiteFooter /><FloatingActions /></body></html>;
}
