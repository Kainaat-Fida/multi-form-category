import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setProducts(list);
        setLoading(false);
      },
      (err) => {
        console.error("Failed to fetch products:", err);
        setLoading(false);
      }
    );

    return () => unsubscribe(); // cleanup on unmount
  }, []);

  if (loading) return <p className="text-center mt-4">Loading products...</p>;
  if (products.length === 0) return <p className="text-center mt-4">No products yet.</p>;

  return (
    <div className="mt-8 px-4 md:px-8">
      <h2 className="text-2xl font-bold mb-4">All Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((prod) => (
          <div
            key={prod.id}
            className="bg-white p-4 rounded-lg shadow hover:shadow-xl hover:scale-105 transform transition-all duration-300"
          >
            {prod.images && prod.images.length > 0 && (
              <div className="w-full aspect-square overflow-hidden rounded mb-3">
                <img
                  src={prod.images[0]}
                  alt={prod.details?.name || "product"}
                  className="w-full h-full object-bottom"
                />
              </div>
            )}
            <h3 className="font-semibold text-lg mb-1">
              {prod.details?.name || "Unnamed Product"}
            </h3>
            <p className="text-gray-700 font-medium">
              Price: {prod.pricing?.price?.toLocaleString() || "N/A"} PKR{" "}
              {prod.pricing?.discount && (
                <span className="text-red-600 font-medium">-{prod.pricing.discount}%</span>
              )}
            </p>
            <p className="mb-2 capitalize">Category: {prod.category || "Uncategorized"}</p>
            <p className="text-gray-500 text-sm">
              Stock: {prod.pricing?.stock ?? "N/A"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
