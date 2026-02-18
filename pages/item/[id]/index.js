export async function getStaticPaths() {
  const res = await fetch("https://fakestoreapi.com/products"); // Fixed: removed space
  const data = await res.json();

  const ids = data.map((item) => item.id); // Fixed: added return

  const paths = ids.map((item) => ({
    params: { id: item.toString() },
  }));

  return {
    paths,
    fallback: false, 
  };
}

export async function getStaticProps(context) {
  const res = await fetch(
    `https://fakestoreapi.com/products/${context.params.id}`, 
  );
  const data = await res.json();

  if (!data) {
    // Fixed: handle no data
    return { notFound: true };
  }

  return { props: { data } };
}

const Item = ({ data }) => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Header with category badge */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
            {data.category}
          </span>
        </div>

        <div className="md:flex">
          {/* Image Section */}
          <div className="md:w-1/2 p-8 flex items-center justify-center bg-gray-100">
            <div className="relative group">
              <img
                src={data.image}
                alt={data.title}
                className="w-full max-w-sm h-64 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 rounded-lg"></div>
            </div>
          </div>

          {/* Content Section */}
          <div className="md:w-1/2 p-8 flex flex-col justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                {data.title}
              </h1>

              <div className="flex items-center mb-6">
                <span className="text-4xl font-bold text-green-600">
                  ${data.price}
                </span>
                <span className="ml-4 text-sm text-gray-500 line-through">
                  ${(data.price * 1.2).toFixed(2)}
                </span>
                <span className="ml-2 text-sm text-red-500 font-semibold">
                  20% OFF
                </span>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                  Description
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {data.description}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-6">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                Add to Cart
              </button>
              <button className="p-3 border-2 border-gray-300 hover:border-red-500 hover:text-red-500 rounded-lg transition-colors duration-200">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Image URL (for debugging) */}
        <div className="px-8 py-4 bg-gray-50 border-t border-gray-200">
          <p className="text-xs text-gray-400 break-all">
            <span className="font-semibold">Image URL:</span> {data.image}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Item;
