    import { createSlice } from "@reduxjs/toolkit";

export const avSlice = createSlice({
  name: "av",
  initialState: [
        {
        img: "https://media.wired.com/photos/629feede5da297afa9ff5e6f/3:2/w_1600,c_limit/Home-Theater-Gear-GettyImages-95781853.jpg",
        name: "Projectors",
        cost: 200,
        quantity: 0,
    },
    {
        img: "https://surplustronics.co.nz/product/170.114/35753-medium.jpg?1674177798",
        name: "Speaker",
        cost: 35,
        quantity: 0,
    },
    {
        img: "https://ansons.ph/wp-content/uploads/2024/12/WAM-W400_02.png",
        name: "Microphones",
        cost: 45,
        quantity: 0,
    },
    {
        img: "https://cdn.ios.net.au/processed/500x500/b/BOA0284_2.jpg",
        name: "Whiteboards",
        cost: 80,
        quantity: 0,
    },

    {
        img: "https://i.pinimg.com/736x/12/4d/bd/124dbdb1808bb5b77bb5097e50e70d12.jpg",
        name: "Signage",
        cost: 80,
        quantity: 0,
    },

  ],


  reducers: {
    incrementAvQuantity: (state, action) => {
        const item = state[action.payload];
        if (item) {
            item.quantity++;
        }
    },
    decrementAvQuantity: (state, action) => {
        const item = state[action.payload];
        if (item && item.quantity > 0) {
            item.quantity--;
        }
    },
  },
});

export const { incrementAvQuantity, decrementAvQuantity } = avSlice.actions;

export default avSlice.reducer;