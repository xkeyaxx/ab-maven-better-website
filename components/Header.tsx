'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useSite } from "./SiteProvider";
import BrandMark from "./BrandMark";
const links = [["/", "Home"], ["/shop", "Shop"], ["/booking", "Booking"], ["/about", "About Us"], ["/owner", "Owner"]];
export default function Header() {
  const path = usePathname(); const { cartCount } = useSite(); const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="top-note">THE MAKEUP OF YOU <span>✦</span> BEAUTY, WITH YOUR PERSONALITY AT THE CENTRE</div>
    <div className="nav-wrap">
      <Link href="/" className="brand" onClick={() => setOpen(false)}><BrandMark/><span><strong>AB MAVEN</strong><small>BEAUTY STUDIO</small></span></Link>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav className={open ? "nav-links open" : "nav-links"}>{links.map(([href, label]) => <Link key={href} href={href} className={path === href ? "active" : ""} onClick={() => setOpen(false)}>{label}</Link>)}<Link href="/cart" className="cart-link" onClick={() => setOpen(false)}><ShoppingBag size={17}/> Cart <span className="cart-count">{cartCount}</span></Link></nav>
    </div>
  </header>;
}
