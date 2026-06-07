import { useDispatch, useSelector } from "react-redux";
import { setDetails, nextStep, prevStep } from "../../features/form/formSlice";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function StepDetails() {
  const dispatch = useDispatch();
  const { category, details } = useSelector((state) => state.form);

  // Dynamic Yup Schema based on category
  const getValidationSchema = () => {
    const baseSchema = {
      name: Yup.string().required("Product name is required"),
    };

    if (category === "electronics") {
      return Yup.object({
        ...baseSchema,
        brand: Yup.string().required("Brand is required"),
        model: Yup.string().required("Model is required"),
        warranty: Yup.string().required("Warranty is required"),
      });
    }

    if (category === "clothing") {
      return Yup.object({
        ...baseSchema,
        size: Yup.string().required("Size is required"),
        color: Yup.string().required("Color is required"),
        fabric: Yup.string().required("Fabric is required"),
      });
    }

    if (category === "books") {
      return Yup.object({
        ...baseSchema,
        author: Yup.string().required("Author is required"),
        publisher: Yup.string().required("Publisher is required"),
        isbn: Yup.string().required("ISBN is required"),
      });
    }

    return Yup.object(baseSchema);
  };

  // Initial values based on category
  const getInitialValues = () => {
    const baseValues = {
      name: details.name || "",
    };

    if (category === "electronics") {
      return {
        ...baseValues,
        brand: details.brand || "",
        model: details.model || "",
        warranty: details.warranty || "",
      };
    }

    if (category === "clothing") {
      return {
        ...baseValues,
        size: details.size || "",
        color: details.color || "",
        fabric: details.fabric || "",
      };
    }

    if (category === "books") {
      return {
        ...baseValues,
        author: details.author || "",
        publisher: details.publisher || "",
        isbn: details.isbn || "",
      };
    }

    return baseValues;
  };

  const renderFields = () => {
    return (
      <>
      
        <InputField name="name" label="Product Name" />

        {category === "electronics" && (
          <>
            <InputField name="brand" label="Brand" />
            <InputField name="model" label="Model" />
            <InputField name="warranty" label="Warranty (e.g. 1 year)" />
          </>
        )}

        {category === "clothing" && (
          <>
            <InputField name="size" label="Size (S, M, L, XL)" />
            <InputField name="color" label="Color" />
            <InputField name="fabric" label="Fabric" />
          </>
        )}

        {category === "books" && (
          <>
            <InputField name="author" label="Author" />
            <InputField name="publisher" label="Publisher" />
            <InputField name="isbn" label="ISBN Number" />
          </>
        )}
      </>
    );
  };

  return (
    <>
      <h2 className="text-2xl font-bold text-center mb-6 capitalize">
        {category} Details
      </h2>

      <Formik
        initialValues={getInitialValues()}
        validationSchema={getValidationSchema()}
        onSubmit={(values) => {
          dispatch(setDetails(values));
          dispatch(nextStep());
        }}
      >
        <Form className="space-y-4">{renderFields()}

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
      </Formik>
    </>
  );
}

// Reusable Premium Input Component
function InputField({ name, label }) {
  return (
    <div>
      <label className="block mb-1 font-medium">{label}</label>
      <Field
        name={name}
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
