import Link from "next/link";

export async function getStaticProps({ params }) {
  const res = await fetch(
    `https://fakestoreapi.com/products/category/${params.category}`,
  );
  const products = await res.json();

  return {
    props: {
      products,
      category: params.category,
    },
  };
}

export async function getStaticPaths() {
  const res = await fetch("https://fakestoreapi.com/products/categories");
  const categories = await res.json();

  const paths = categories.map((category) => ({
    params: { category },
  }));

  return {
    paths,
    fallback: false,
  };
}

export default function CategoryPage({ products, category }) {
  return (
    <div className="p-8">
      <Link href="/categories" className="text-blue-600 mb-4 block">
        ← Back to Categories
      </Link>

      <h1 className="text-2xl font-bold mb-6 capitalize">{category}</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="border-2 p-4 rounded-lg">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-40 object-contain mb-4"
            />
            <h2 className="font-bold mb-2">{product.title}</h2>
            <p className="text-green-600 font-bold">${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
