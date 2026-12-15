"use client";

import { useState } from "react";
import {
  FiPlus,
  FiMinus,
  FiHeart,
  FiShoppingBag,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useStore } from "@/context/StoreContext";

export default function VapeDetailClient({ item }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [selectedFlavor, setSelectedFlavor] = useState(
    item.flavors?.[0] || "Standard"
  );
  const [quantity, setQuantity] = useState(1);

  const wishlisted = isInWishlist(item.id);
  const total = item.price * quantity;

  const handleAddToBag = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(
        {
          ...item,
          name: `${item.name} (${selectedFlavor})`,
          id: `${item.id}-${selectedFlavor}`,
        },
        i === quantity - 1
      );
    }
  };

  const waText = `Hi Vape Shop Delhi, I want to order ${quantity}x ${item.name} (${selectedFlavor}) - Total ₹${total.toLocaleString(
    "en-IN"
  )}`;
  const waUrl = `https://wa.me/917404563603?text=${encodeURIComponent(waText)}`;

  return (
    <div className="space-y-5">
      {/* Flavor / Option Selector */}
      {item.flavors && item.flavors.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Available Options / Flavors:
          </p>
          <div className="flex flex-wrap gap-2">
            {item.flavors.map((flavor) => {
              const active = selectedFlavor === flavor;
              return (
                <button
                  key={flavor}
                  type="button"
                  onClick={() => setSelectedFlavor(flavor)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#001c5c] text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#001c5c]"
                  }`}
                >
                  {flavor}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quantity, Total & Wishlist Save */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-semibold text-slate-600">Quantity:</span>
        <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-1 py-1">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-700 hover:bg-white hover:text-[#c20117] cursor-pointer"
          >
            <FiMinus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="w-8 text-center text-sm font-bold text-[#001c5c]">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-700 hover:bg-white hover:text-[#001c5c] cursor-pointer"
          >
            <FiPlus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <span className="text-sm font-bold text-[#001c5c]">
          Total: ₹{total.toLocaleString("en-IN")}
        </span>

        <button
          type="button"
          onClick={() => toggleWishlist(item)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
            wishlisted
              ? "border-[#c20117] bg-[#c20117] text-white"
              : "border-slate-200 bg-white text-slate-700 hover:border-[#c20117] hover:text-[#c20117]"
          }`}
        >
          <FiHeart
            className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`}
            aria-hidden="true"
          />
          <span>{wishlisted ? "Saved" : "Save"}</span>
        </button>
      </div>

      {/* Primary Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <a
          href={waUrl}
          data-whatsapp-link=""
          data-whatsapp-text={waText}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#001c5c] px-6 py-3.5 text-sm font-bold text-white shadow-xs hover:bg-[#c20117] transition-colors"
        >
          <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
          <span>Order via WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={handleAddToBag}
          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#001c5c] bg-white px-6 py-3.5 text-sm font-bold text-[#001c5c] hover:bg-[#001c5c] hover:text-white transition-colors cursor-pointer"
        >
          <FiShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>Add to Bag</span>
        </button>
      </div>
    </div>
  );
}
