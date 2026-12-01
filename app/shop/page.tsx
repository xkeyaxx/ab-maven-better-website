'use client';
import { useMemo, useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { products } from "@/lib/catalog";
import { useSite } from "@/components/SiteProvider";
import ProductIllustration from "@/components/ProductIllustration";

export default function ShopPage() {
  const [category, setCategory] = useState("All");
  const [added, setAdded] = useState("");
  const { addToCart } = useSite();
  const categories = ["All", ...Array.from(new Set(products.map(p=>p.category)))];
  const visible = useMemo(()=>category==="All"?products:products.filter(p=>p.category===category),[category]);
  return <div className="page-shell"><section className="page-hero compact"><span className="eyebrow">THE AB MAVEN BEAUTY EDIT</span><h1>Little luxuries.<br/><em>Everyday essentials.</em></h1><p>Beauty favourites to help you create a look that feels like you.</p></section>
    <section className="section-wrap shop-section"><div className="shop-toolbar"><div><span className="eyebrow">SHOP THE COLLECTION</span><h2>Beauty essentials</h2></div><div className="filter-pills">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?"selected":""}>{c}</button>)}</div></div>
      <div className="product-grid">{visible.map(p=><article className="product-card" key={p.id}><div className="product-image"><ProductIllustration product={p}/><span>{p.category}</span></div><div className="product-info"><h3>{p.name}</h3><p>{p.description}</p><div className="product-buy"><strong>₦{p.price.toLocaleString("en-NG")}</strong><button aria-label={`Add ${p.name} to cart`} onClick={()=>{addToCart(p);setAdded(p.id);setTimeout(()=>setAdded(""),1500)}}>{added===p.id?<><Check size={15}/> Added</>:<><ShoppingBag size={15}/> Add to cart</>}</button></div></div></article>)}</div>
      <p className="fine-print">Illustrations are generic visual guides, not photographs or depictions of a specific manufacturer’s product. Confirm actual stock, specifications and prices before launch.</p>
    </section>
  </div>;
}
