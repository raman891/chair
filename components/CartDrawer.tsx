"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { getImage } from "@/data/imageMap";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeItem,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <h2 className="text-lg font-semibold">
            Cart ({totalItems})
          </h2>

          <button onClick={() => setIsOpen(false)}>
            <X />
          </button>
        </div>

        {/* Empty */}
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <ShoppingBag size={40} />
            <p>Your cart is empty</p>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {items.map((item) => {
                const key = `${item.id}_${item.variant}_${item.size}`;

                return (
                  <div key={key} className="flex gap-4">
                    <Link
                      href={`/products/${item.id}`}
                      onClick={() => setIsOpen(false)}
                      className="w-20 h-24 relative"
                    >
                      <Image
                        src={getImage(item.image)}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex-1">
                      <div className="flex justify-between">
                        <p className="text-sm">{item.name}</p>

                        <button
                          onClick={() =>
                            removeItem(item.id, item.variant, item.size)
                          }
                        >
                          <X size={14} />
                        </button>
                      </div>

                      <p className="text-xs text-gray-500">
                        {[item.variant, item.size]
                          .filter(Boolean)
                          .join(" / ")}
                      </p>

                      {/* Quantity */}
                      <div className="flex justify-between items-center mt-3">
                        <div className="flex border">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity - 1,
                                item.variant,
                                item.size
                              )
                            }
                            className="p-1"
                          >
                            <Minus size={12} />
                          </button>

                          <span className="px-3 text-sm">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity + 1,
                                item.variant,
                                item.size
                              )
                            }
                            className="p-1"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <p className="text-sm">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="border-t p-6 space-y-4">
              <div className="flex justify-between">
                <span>Total</span>
                <span>₹{totalPrice}</span>
              </div>

              <Link
                href="/checkout"
                onClick={() => setIsOpen(false)}
                className="block text-center bg-black text-white py-3"
              >
                Checkout
              </Link>

              <button
                onClick={() => setIsOpen(false)}
                className="w-full border py-3"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}