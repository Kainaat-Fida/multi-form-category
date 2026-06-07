import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  step: 1,
  category: "",
  details: {}, 
  images: [],
  pricing: {}
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    nextStep: (state) => {
      state.step += 1;
    },
    prevStep: (state) => {
      state.step -= 1;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setDetails: (state, action) => {
      state.details = action.payload; 
    },
    setImages: (state, action) => {
    //   state.images = action.payload;
      state.images = [...state.images, ...action.payload];
    },
    setPricing: (state, action) => {
      state.pricing = action.payload;
    },
    resetForm: () => ({
      step: 1,
      category: "",
      details: {},
      images: [],
      pricing: {}
    })
  }
});

export const {
  nextStep,
  prevStep,
  setCategory,
  setDetails,
  setImages,
  setPricing,
  resetForm
} = formSlice.actions;

export default formSlice.reducer;
