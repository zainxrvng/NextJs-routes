import Link from "next/link";
import React from "react";

const Products = ({ productsdata }) => {
  return (
    // ✅ Use grid for 2-row layout, or flex with proper structure
    <div className="grid grid-cols-4 gap-4 p-4">
      {productsdata.map((item) => (
        <div
          key={item.id}
          className="border-2 p-4 flex flex-col items-center gap-2"
        >
          {item.image && (
            <Link href="/item/[id]" as={`/item/${item.id}`}>
              <img
                src={item.image.trim()}
                alt={item.title}
                width={200}
                height={200}
                className="object-cover"
              />{" "}
            </Link>
          )}

          <h3 className="font-bold text-lg">{item.title}</h3>
          <p className="text-green-600 font-semibold">${item.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Products;
