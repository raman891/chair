'use client';

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft, Lock } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { getImage } from "@/data/imageMap";
import { toast } from "sonner";

type Step = "information" | "shipping" | "payment";

const CheckoutPage = () => {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();

  const [step, setStep] = useState<Step>("information");

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    country: "India",
    state: "",
    zip: "",
    phone: "",
    saveInfo: true,
    shippingMethod: "standard",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const update = (field: string, value: any) =>
    setForm((p) => ({ ...p, [field]: value }));

  const shippingCost =
    form.shippingMethod === "express" ? 25 : totalPrice >= 500 ? 0 : 12;

  const tax = Math.round(totalPrice * 0.08 * 100) / 100;
  const orderTotal = totalPrice + shippingCost + tax;

  // ---------- HANDLERS ----------

  const handleSubmitInfo = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.email || !form.firstName || !form.lastName || !form.address || !form.city || !form.zip) {
      toast.error("Please fill in all required fields");
      return;
    }

    setStep("shipping");
  };

  const handleSubmitShipping = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.cardNumber || !form.cardName || !form.expiry || !form.cvv) {
      toast.error("Please fill payment details");
      return;
    }

    clearCart();
    toast.success("Order placed successfully!");
    router.push("/");
  };

  // ---------- EMPTY CART ----------

  if (items.length === 0 && step === "information") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background">
        <p className="text-muted-foreground text-lg">Your cart is empty</p>

        <Link href="/shop" className="text-sm underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  const inputClass =
    "w-full border border-border bg-background text-foreground px-4 py-3 text-sm focus:outline-none";

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row">

        {/* LEFT SIDE */}
        <div className="flex-1 px-6 py-10 lg:border-r border-border">

          <Link href="/" className="text-2xl font-bold">
            shift
          </Link>

          {/* ---------------- FORM ---------------- */}
          {step === "information" && (
            <form onSubmit={handleSubmitInfo} className="space-y-6 mt-6">

              <input
                placeholder="Email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className={inputClass}
              />

              <input
                placeholder="First name"
                value={form.firstName}
                onChange={(e) => update("firstName", e.target.value)}
                className={inputClass}
              />

              <input
                placeholder="Last name"
                value={form.lastName}
                onChange={(e) => update("lastName", e.target.value)}
                className={inputClass}
              />

              <input
                placeholder="Address"
                value={form.address}
                onChange={(e) => update("address", e.target.value)}
                className={inputClass}
              />

              <input
                placeholder="City"
                value={form.city}
                onChange={(e) => update("city", e.target.value)}
                className={inputClass}
              />

              <input
                placeholder="ZIP"
                value={form.zip}
                onChange={(e) => update("zip", e.target.value)}
                className={inputClass}
              />

              <button className="bg-primary text-white px-6 py-3">
                Continue to shipping
              </button>
            </form>
          )}

          {/* ---------------- PAYMENT ---------------- */}
          {step === "payment" && (
            <form onSubmit={handlePlaceOrder} className="space-y-6 mt-6">

              <input
                placeholder="Card number"
                value={form.cardNumber}
                onChange={(e) => update("cardNumber", e.target.value)}
                className={inputClass}
              />

              <input
                placeholder="Name on card"
                value={form.cardName}
                onChange={(e) => update("cardName", e.target.value)}
                className={inputClass}
              />

              <button className="bg-primary text-white px-6 py-3 flex items-center gap-2">
                <Lock size={14} /> Pay ₹{orderTotal.toLocaleString()}
              </button>
            </form>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-[400px] bg-secondary p-6">
          <h2 className="text-lg mb-4">Order Summary</h2>

          {items.map((item) => (
            <div key={item.id} className="flex gap-3 mb-4">

              <div className="relative w-16 h-16">
                <Image
                  src={getImage(item.image)}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <p>{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  ₹{item.price * item.quantity}
                </p>
              </div>
            </div>
          ))}

          <div className="mt-6 space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shippingCost === 0 ? "Free" : `₹${shippingCost}`}</span>
            </div>

            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>₹{orderTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;