
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { shoes } from "@/lib/mock-data";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";

// Mock cart items
const initialCartItems = [
  { ...shoes[0], quantity: 1 },
  { ...shoes[2], quantity: 2 },
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems);

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const shippingFee = 25;
  const total = subtotal + shippingFee;

  return (
    <div className="container mx-auto px-4 py-16">
      <ScrollReveal>
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-center text-primary-foreground">
          Your Shopping Cart
        </h1>
      </ScrollReveal>

      <div className="mt-12 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <ScrollReveal delay={0.1}>
            <div className="space-y-6">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row gap-6 p-4 rounded-lg bg-muted/30">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      width={150}
                      height={150}
                      className="rounded-md object-cover w-full sm:w-[150px] aspect-square"
                      data-ai-hint="shoe"
                    />
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <Link href={`/products/${item.slug}`} className="hover:underline">
                          <h2 className="text-lg font-bold font-headline text-primary-foreground">{item.name}</h2>
                        </Link>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                      </div>
                      <p className="text-lg font-bold text-primary mt-2 sm:mt-0">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex flex-col items-start sm:items-end justify-between">
                       <div className="flex items-center gap-2 border rounded-md">
                          <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>
                              <Minus className="w-4 h-4"/>
                          </Button>
                          <span className="w-8 text-center font-bold">{item.quantity}</span>
                          <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>
                              <Plus className="w-4 h-4"/>
                          </Button>
                      </div>
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive mt-2 sm:mt-0" onClick={() => removeItem(item.id)}>
                        <Trash2 className="w-5 h-5"/>
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-lg">
                  <h2 className="text-2xl font-semibold text-primary-foreground">Your cart is empty</h2>
                  <p className="mt-2 text-muted-foreground">Looks like you haven't added anything to your cart yet.</p>
                  <Button asChild className="mt-6">
                    <Link href="/collection">Continue Shopping</Link>
                  </Button>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
        
        <div className="lg:col-span-1">
          <ScrollReveal delay={0.2}>
            <div className="bg-muted/30 rounded-lg p-6 sticky top-28">
              <h2 className="text-2xl font-bold font-headline text-primary-foreground">Order Summary</h2>
              <div className="mt-6 space-y-4">
                <div className="flex justify-between">
                  <p className="text-muted-foreground">Subtotal</p>
                  <p className="font-semibold text-primary-foreground">${subtotal.toFixed(2)}</p>
                </div>
                 <div className="flex justify-between">
                  <p className="text-muted-foreground">Shipping</p>
                  <p className="font-semibold text-primary-foreground">${shippingFee.toFixed(2)}</p>
                </div>
                 <div className="flex justify-between pb-4">
                  <p className="text-muted-foreground">Promo Code</p>
                  <Link href="#" className="text-primary font-semibold text-sm hover:underline">Add code</Link>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <p className="text-primary-foreground">Total</p>
                  <p className="text-primary">${total.toFixed(2)}</p>
                </div>
              </div>
              <Button size="lg" className="w-full mt-8 text-lg">
                Proceed to Checkout <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </div>
  );
}
