import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setImages, nextStep, prevStep } from "../../features/form/formSlice";
import { openCloudinaryWidget } from "../../utils/cloudinary";

export default function StepImages() {
  const dispatch = useDispatch();
  const uploadedImages = useSelector((state) => state.form.images);

  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    setLoading(true);

    const addImage = (url) => {
      // Merge new uploaded image with existing ones
      dispatch(setImages([...uploadedImages, url]));
    };

    await openCloudinaryWidget(addImage, true, "products");

    setLoading(false);
  };

  const handleRemove = (index) => {
    const updated = [...uploadedImages];
    updated.splice(index, 1);
    dispatch(setImages(updated));
  };

  const handleNext = () => {
    if (uploadedImages.length === 0) {
      alert("Please upload at least one image");
      return;
    }
    dispatch(nextStep());
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mb-6">Upload Product Images</h2>

      <button
        type="button"
        onClick={handleUpload}
        className={`px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 mb-4 ${
          loading ? "opacity-50 cursor-not-allowed" : ""
        }`}
        disabled={loading}
      >
        {loading ? "Opening Upload Widget..." : "Upload Images"}
      </button>

      {/* Preview uploaded images */}
      <div className="flex flex-wrap gap-4 mb-4">
        {uploadedImages.map((url, index) => (
          <div
            key={index}
            className="relative w-32 h-32 border rounded-lg overflow-hidden"
          >
            <img src={url} alt="preview" className="w-full h-full object-cover" />
            <button
              onClick={() => handleRemove(index)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Navigation buttons */}
      <div className="flex justify-between">
        <button
          onClick={() => dispatch(prevStep())}
          className="px-4 py-2 rounded-lg border border-gray-400 hover:bg-gray-100"
        >
          Back
        </button>

        <button
          onClick={handleNext}
          className="px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
        >
          Next
        </button>
      </div>
    </div>
  );
}
