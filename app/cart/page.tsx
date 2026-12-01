'use client';
import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useSite } from "@/components/SiteProvider";
import ProductIllustration from "@/components/ProductIllustration";

export default function CartPage() {
  const {cart,updateQty,removeFromCart,clearCart}=useSite();
  const [complete,setComplete]=useState(false);
  const subtotal=cart.reduce((n,x)=>n+x.product.price*x.quantity,0);
  function checkout(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();const form=new FormData(e.currentTarget);
    const orders=JSON.parse(localStorage.getItem("abmaven-orders")||"[]");
    orders.unshift({id:`AM-${Date.now()}`,items:cart,subtotal,customer:Object.fromEntries(form.entries()),status:"Pending",createdAt:new Date().toISOString()});
    localStorage.setItem("abmaven-orders",JSON.stringify(orders));clearCart();setComplete(true);
  }
  return <div className="page-shell"><section className="page-hero compact"><span className="eyebrow">YOUR BEAUTY BAG</span><h1>A few lovely<br/><em>things for you.</em></h1><p>Review your picks and tell us how you’d like to receive them.</p></section>
    <section className="section-wrap cart-layout"><div className="cart-items"><div className="section-title-row"><h2>Your cart <span>({cart.length} items)</span></h2><Link href="/shop" className="text-link">Continue shopping</Link></div>
      {complete&&<div className="success-note">Your demo order has been saved in this browser. No payment has been taken and no order was sent to AB Maven.</div>}
      {!cart.length?<div className="empty-cart"><ShoppingBag size={34}/><h3>Your beauty bag is waiting.</h3><p>It looks like you haven’t added anything just yet.</p><Link className="btn btn-gold" href="/shop">Explore the shop</Link></div>:
      <>{cart.map(x=><div className="cart-row" key={x.product.id}><ProductIllustration product={x.product} compact/><div className="cart-detail"><h3>{x.product.name}</h3><span>₦{x.product.price.toLocaleString("en-NG")}</span><div className="quantity-control"><button onClick={()=>updateQty(x.product.id,x.quantity-1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{x.quantity}</span><button onClick={()=>updateQty(x.product.id,x.quantity+1)} aria-label="Increase quantity"><Plus size={13}/></button></div></div><strong>₦{(x.product.price*x.quantity).toLocaleString("en-NG")}</strong><button className="icon-button" onClick={()=>removeFromCart(x.product.id)} aria-label="Remove item"><Trash2 size={17}/></button></div>)}<button className="clear-cart" onClick={clearCart}>Clear cart</button></>}
    </div>
    {cart.length>0&&<aside className="checkout-card"><span className="eyebrow">CHECKOUT</span><h2>Almost yours.</h2><div className="subtotal-line"><span>Subtotal</span><strong>₦{subtotal.toLocaleString("en-NG")}</strong></div><p className="fine-print">Delivery fees, if applicable, will be confirmed by the business.</p><form onSubmit={checkout} className="form-grid">
      <label className="full">Full name<input name="name" required placeholder="Your name"/></label><label className="full">Email address<input name="email" type="email" required placeholder="you@example.com"/></label>
      <label className="full">How would you like to receive your order?<select name="fulfillment" required><option value="">Choose one</option><option>Delivery</option><option>Pickup</option></select></label>
      <label className="full">Payment method<select name="payment" required><option value="">Choose one</option><option>Bank transfer (details to be confirmed)</option><option>Pay on pickup</option><option>Pay on delivery</option></select></label>
      <button className="btn btn-gold full" type="submit">Place demo order</button><p className="form-disclaimer full">Demo only — no payment is processed. Do not enter card details.</p>
    </form></aside>}
    </section></div>;
}
