import Link from "next/link";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import { BUSINESS_EMAIL, BUSINESS_PHONE } from "@/lib/config";
import BrandMark from "./BrandMark";

export default function Footer() {
  return <footer className="footer">
    <div className="footer-main">
      <div className="footer-brand"><div className="brand footer-logo"><BrandMark/><span><strong>AB MAVEN</strong><small>BEAUTY STUDIO</small></span></div>
        <p>The makeup of you. Thoughtful artistry, personal expression, and a little everyday luxury.</p>
      </div>
      <div><h4>Explore</h4><Link href="/">Home</Link><Link href="/shop">Shop</Link><Link href="/booking">Book an Appointment</Link><Link href="/about">About Us</Link></div>
      <div><h4>Get in touch</h4><a href={`mailto:${BUSINESS_EMAIL}`}><Mail size={15}/> {BUSINESS_EMAIL}</a><a href={`tel:${BUSINESS_PHONE}`}><Phone size={15}/> {BUSINESS_PHONE}</a><span><MapPin size={15}/> Nigeria</span><a href="https://instagram.com/" target="_blank" rel="noreferrer"><Instagram size={15}/> Instagram</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} AB Maven. All rights reserved.</span><span>Designed by Keya Patel | keyapatel0324@gmail.com </span></div>
  </footer>;
}
