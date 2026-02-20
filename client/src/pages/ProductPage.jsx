import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ProductPage() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(null);

  useEffect(() => {
    axios
      .get(`/api/products/${slug}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [slug]);

  if (!product) {
    return <div className="p-10 text-center text-lg">Loading...</div>;
  }

  const variant = product.variants[selectedVariantIndex];

  return (
    <div className="max-w-5xl mx-auto mt-16 px-4 grid md:grid-cols-2 gap-16">

      <div>

        <p className="text-xs text-red-500 font-semibold mb-1">NEW</p>
        <h1 className="text-3xl font-semibold">{product.name}</h1>
        <p className="text-gray-500 mb-6">{variant.storage}</p>

        <img
          src={variant.image}
          alt={product.name}
          className="w-full max-h-[450px] object-contain"
        />

        <p className="text-sm text-gray-500 mt-6">
          Available in {product.variants.length} finishes
        </p>

        <div className="flex gap-3 mt-3">
          {product.variants.map((v, index) => (
            <div
              key={index}
              onClick={() => setSelectedVariantIndex(index)}
              className={`w-8 h-8 rounded-full cursor-pointer transition ring-offset-2 ${
                selectedVariantIndex === index
                  ? "ring-2 ring-black"
                  : "ring-1 ring-gray-200"
              }`}
              style={{ backgroundColor: v.hex }}
            />
          ))}
        </div>
      </div>

      <div>

        <div className="mb-6">
          <p className="text-3xl font-bold">
            ₹{variant.price.toLocaleString()}
          </p>
          <p className="text-gray-400 line-through text-sm">
            ₹{product.mrp.toLocaleString()}
          </p>
        </div>

        <p className="font-medium text-gray-700 mb-4">
          EMI plans backed by mutual funds
        </p>

        <div className="space-y-4">
          {product.emiPlans.map((plan, index) => (
            <div
              key={index}
              onClick={() => setSelectedPlanIndex(index)}
              className={`p-4 border rounded-md cursor-pointer transition ${
                selectedPlanIndex === index
                  ? "border-black bg-gray-50"
                  : "border-gray-200"
              }`}
            >
              <div className="flex justify-between items-center">
                <p className="font-semibold">
                  ₹{plan.monthlyAmount.toLocaleString()} × {plan.tenure} months
                </p>
                <p
                  className={`text-sm font-medium ${
                    plan.interestRate === 0
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {plan.interestRate}% interest
                </p>
              </div>

              {plan.cashback > 0 && (
                <p className="text-xs text-gray-500 mt-1">
                  Additional cashback of ₹
                  {plan.cashback.toLocaleString()}
                </p>
              )}
            </div>
          ))}
        </div>

        <button
          disabled={selectedPlanIndex === null}
          className="mt-8 w-full bg-blue-600 text-white py-3 rounded-md font-medium disabled:bg-gray-400"
        >
          Proceed with Selected Plan
        </button>

      </div>
    </div>
  );
}