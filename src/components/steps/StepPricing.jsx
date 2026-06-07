import { useDispatch, useSelector } from "react-redux";
import { setPricing, nextStep, prevStep } from "../../features/form/formSlice";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function StepPricing() {
  const dispatch = useDispatch();
  const { pricing } = useSelector((state) => state.form);

  const validationSchema = Yup.object({
    price: Yup.number()
      .typeError("Price must be a number")
      .required("Price is required")
      .positive("Price must be greater than 0"),
    discount: Yup.number()
      .typeError("Discount must be a number")
      .min(0, "Discount cannot be less than 0")
      .max(100, "Discount cannot be more than 100")
      .nullable(),
    stock: Yup.number()
      .typeError("Stock must be a number")
      .required("Stock is required")
      .min(0, "Stock cannot be negative")
      .integer("Stock must be an integer"),
  });

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mb-6">Pricing & Stock</h2>

      <Formik
        initialValues={{
          price: pricing.price || "",
          discount: pricing.discount || "",
          stock: pricing.stock || "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          dispatch(setPricing(values));
          dispatch(nextStep());
        }}
      >
        {() => (
          <Form className="space-y-4">
            <InputField name="price" label="Price (in PKR)" type="number" />
            <InputField
              name="discount"
              label="Discount (%)"
              type="number"
              placeholder="Optional"
            />
            <InputField name="stock" label="Stock Quantity" type="number" />

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => dispatch(prevStep())}
                className="px-4 py-2 rounded-lg border border-gray-400 hover:bg-gray-100"
              >
                Back
              </button>

              <button
                type="submit"
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700"
              >
                Next
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}

// Reusable Input Component
function InputField({ name, label, type = "text", placeholder }) {
  return (
    <div>
      <label className="block mb-1 font-medium">{label}</label>
      <Field
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <ErrorMessage
        name={name}
        component="div"
        className="text-red-500 text-sm mt-1"
      />
    </div>
  );
}
