import Link from "next/link";

export async function getStaticProps() {
  const res = await fetch("https://fakestoreapi.com/products/categories");
  const categories = await res.json();

  return {
    props: { categories },
  };
}

export default function Categories({ categories }) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Categories</h1>

      <div className="grid grid-cols-2 gap-4">
        {categories.map((category) => (
          <Link
            key={category}
            href={`/categories/${category}`}
            className="p-6 border-2 rounded-lg hover:bg-blue-50 capitalize"
          >
            {category}
          </Link>
        ))}
      </div>
    </div>
  );
}
