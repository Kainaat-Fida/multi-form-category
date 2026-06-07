import { useDispatch, useSelector } from "react-redux";
import { setCategory, nextStep } from "../../features/form/formSlice";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";

const categories = [
  { id: "electronics", name: "Electronics", icon: "📱" },
  { id: "clothing", name: "Clothing", icon: "👕" },
  { id: "books", name: "Books", icon: "📚" },
];

export default function StepCategory() {
  const dispatch = useDispatch();
  const selectedCategory = useSelector((state) => state.form.category);

  const validationSchema = Yup.object({
    category: Yup.string().required("Please select a category"),
  });

  return (
    <>
      <h2 className="text-2xl font-bold text-center mb-6">
        Select Product Category
      </h2>

      <Formik
        initialValues={{ category: selectedCategory || "" }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          dispatch(setCategory(values.category));
          dispatch(nextStep());
        }}
      >
        {({ setFieldValue, values }) => (
          <Form>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => setFieldValue("category", cat.id)}
                  className={`cursor-pointer border rounded-xl p-4 text-center transition-all duration-300
                  ${
                    values.category === cat.id
                      ? "border-indigo-600 bg-indigo-50 shadow-lg scale-105"
                      : "border-gray-300 hover:border-indigo-400"
                  }`}
                >
                  <div className="text-4xl mb-2">{cat.icon}</div>
                  <p className="font-semibold">{cat.name}</p>
                </div>
              ))}
            </div>

            <ErrorMessage
              name="category"
              component="div"
              className="text-red-500 text-sm mb-3"
            />

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Next
            </button>
          </Form>
        )}
      </Formik>
    </>
  );
}
