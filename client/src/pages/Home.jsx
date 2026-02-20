import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("/api/products").then(res => setProducts(res.data));
  }, []);

  return (
    <div className="max-w-6xl mx-auto mt-10 grid md:grid-cols-3 gap-8">
      {products.map(product => (
        <Link
          key={product._id}
          to={`/products/${product.slug}`}
          className="border rounded-lg p-4 hover:shadow-lg"
        >
          <img
            src={product.variants[0].image}
            className="w-full h-48 object-contain"
          />
          <h2 className="mt-4 font-semibold">{product.name}</h2>
          <p className="text-blue-600 font-bold">
            ₹{product.variants[0].price.toLocaleString()}
          </p>
        </Link>
      ))}
    </div>
  );
}