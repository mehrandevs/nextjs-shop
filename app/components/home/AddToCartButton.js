"use client";
import { useCart } from "@/app/context/CartContext";
import React, { useState } from "react";
import { Button } from "react-bootstrap";

const AddToCartButton = ({ productId }) => {
  const { addToCart } = useCart();

  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState(null);

  const handleAddToCart = async () => {
    setLoading(true);
    setLocalError(null);

    try {
      const result = await addToCart(productId, 1);

      if (!result.success) {
        setLocalError(result.error);
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="">
      <Button variant="danger" onClick={handleAddToCart} disabled={loading}>
        {loading ? "در حال افزودن...." : "افزودن به سبد خرید "}
      </Button>
      {localError && <p className="text-danger mt-2">{localError}</p>}
    </section>
  );
};

export default AddToCartButton;
