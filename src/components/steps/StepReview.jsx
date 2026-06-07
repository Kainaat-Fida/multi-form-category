import { useDispatch, useSelector } from "react-redux";
import { prevStep, resetForm } from "../../features/form/formSlice";
import { db } from "../../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useState } from "react";

export default function StepReview() {
  const dispatch = useDispatch();
  const { category, details, images, pricing } = useSelector(
    (state) => state.form || {} // Ensure state.form exists
  );
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Safe arrays/objects
  const safeDetails = details || {};
  const safePricing = pricing || {};
  const safeImages = (images || []).filter(Boolean);

  const handleSubmit = async () => {
    setLoading(true);

    try {
      if (safeImages.length === 0) {
        alert("Please upload at least one image");
        setLoading(false);
        return;
      }

      await addDoc(collection(db, "products"), {
        category: category ?? null,
        details: Object.fromEntries(
          Object.entries(safeDetails).map(([k, v]) => [k, v ?? null])
        ),
        pricing: Object.fromEntries(
          Object.entries(safePricing).map(([k, v]) => [k, v ?? null])
        ),
        images: safeImages,
        createdAt: serverTimestamp(),
      });

      setSuccess(true);
      dispatch(resetForm());
    } catch (err) {
      console.error("StepReview submit error:", err);
      alert("Failed to save product: " + err.message);
    }

    setLoading(false);
  };

  if (success) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Product Submitted!</h2>
        <p className="mb-4">Your product has been successfully saved.</p>
        <button
          onClick={() => dispatch(prevStep())}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700"
        >
          Add Another Product
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mb-6">Review & Submit</h2>

      <div className="space-y-4">
        {/* Category */}
        <div className="p-4 border rounded-lg bg-gray-50">
          <h3 className="font-semibold">Category</h3>
          <p className="capitalize">{category ?? "N/A"}</p>
        </div>

        {/* Details */}
        <div className="p-4 border rounded-lg bg-gray-50">
          <h3 className="font-semibold">Details</h3>
          {Object.entries(safeDetails).length > 0 ? (
            Object.entries(safeDetails).map(([key, value]) => (
              <p key={key}>
                <span className="font-medium capitalize">{key}:</span>{" "}
                {value ?? "N/A"}
              </p>
            ))
          ) : (
            <p>No details provided</p>
          )}
        </div>

        {/* Images */}
        <div className="p-4 border rounded-lg bg-gray-50">
          <h3 className="font-semibold mb-2">Images</h3>
          {safeImages.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {safeImages.map((url, index) => (
                <img
                  key={index}
                  src={url}
                  alt="product"
                  className="w-24 h-24 object-cover rounded-lg border"
                />
              ))}
            </div>
          ) : (
            <p>No images uploaded</p>
          )}
        </div>

        {/* Pricing */}
        <div className="p-4 border rounded-lg bg-gray-50">
          <h3 className="font-semibold">Pricing & Stock</h3>
          <p>
            <span className="font-medium">Price:</span>{" "}
            {safePricing.price ?? "N/A"} PKR
          </p>
          {safePricing.discount !== undefined && safePricing.discount !== null && (
            <p>
              <span className="font-medium">Discount:</span> {safePricing.discount}%
            </p>
          )}
          <p>
            <span className="font-medium">Stock:</span> {safePricing.stock ?? "N/A"}
          </p>
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <button
          onClick={() => dispatch(prevStep())}
          className="px-4 py-2 rounded-lg border border-gray-400 hover:bg-gray-100"
        >
          Back
        </button>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </div>
    </div>
  );
}
