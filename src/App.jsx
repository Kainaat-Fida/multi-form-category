import { useSelector } from "react-redux";
import StepCategory from "./components/steps/StepCategory";
import StepDetails from "./components/steps/StepDetails";
import StepImages from "./components/steps/StepImages";
import StepPricing from "./components/steps/StepPricing";
import StepReview from "./components/steps/StepReview";
import ProductList from "./components/ProductList";

export default function App() {
  const step = useSelector((state) => state.form.step);

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 flex flex-col items-center py-10">

      {/* Page Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-white tracking-wide">🛒 Add New Product</h1>
     </div>

      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-xl mb-10">
        {step === 1 && <StepCategory />}
        {step === 2 && <StepDetails />}
        {step === 3 && <StepImages />}
        {step === 4 && <StepPricing />}
        {step === 5 && <StepReview />}
      </div>

      {/* Show ProductList ONLY on Step 1 */}
      {step === 1 && (
        <div className="w-full max-w-6xl px-4">
          <ProductList />
        </div>
      )}
    </div>
  );
}
