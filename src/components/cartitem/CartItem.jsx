import Button from "../button/Button";

function CartItem() {
  return (
    <div className="flex flex-row-reverse border-b pb-2">
      <img
        className="shrink rounded-2xl h-60 p-2 mt-5"
        src="/src/assets/img/download (17).jpg"
        alt=""
      />

      <div className="mt-6 p-4 flex flex-col gap-4">
        <h3 className="text-right text-lg font-medium">عنوان محصول</h3>

        <div className="flex items-center gap-2 justify-end">
          <Button variant="remove">🗑</Button>
          <Button>+</Button>
          <span className="text-xl font-mono">{10}</span>
          <Button>-</Button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
