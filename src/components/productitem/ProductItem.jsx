import React from "react";

function ProductItem({ title, price, description, image, rating }) {
  return (
    <div className="shadow border rounded-2xl bg-amber-100">
      <img
        src={image}
        alt={title}
        className="w-full h-50 object-contain mt-2 "
      />

      <div className="flex justify-between px-4 mt-3 gap-2">
        <h1 className="font-medium text-amber-700">{title}</h1>
        <span className="text-xl font-medium text-amber-500">{price}$</span>
      </div>

      <div className="px-4 mt-2 mb-2">
        <p className="line-clamp-1 font-medium text-mauve-600">{description}</p>
        <br />
        <span className="text-lg font-medium text-green-600">
          ⭐ {rating.rate} ({rating.count})
        </span>
      </div>
    </div>
  );
}

export default ProductItem;
