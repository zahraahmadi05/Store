import React from "react";

function ProductItem() {
  return (
    <div className="shadow border rounded-2xl">
      <img
        src="src/assets/img/Messi and Anto ❤️.jpg"
        alt=""
        className="shrink rounded-t-2xl"
      />

      <div className="flex justify-between flex-row-reverse px-4 mt-3">
        <h1>عنوان محصول</h1>
        <span>55$</span>
      </div>

      <div className="px-4 mt-2 mb-2">
        <p className="line-clamp-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. In odit
          molestias itaque assumenda adipisci placeat cum iure accusantium,
          cupiditate quam at, fuga ipsum unde, dignissimos totam eligendi.
          Tempora, nesciunt nisi?
        </p>
      </div>
    </div>
  );
}

export default ProductItem;
