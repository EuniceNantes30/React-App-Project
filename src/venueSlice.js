// venueSlice.js
import { createSlice } from "@reduxjs/toolkit";

export const venueSlice = createSlice({
  name: "venue",
  initialState: [
    {
      img: "https://davincilive.blob.core.windows.net/files/Blog/2023/conference.jpg",
      name: "Conference Room (Capacity:15)",
      cost: 1500,
      quantity: 0,
    },
    {
      img: "https://www.wbdg.org/images/auditorium_05.jpg",
      name: "Auditorium Hall (Capacity:200)",
      cost: 5500,
      quantity: 0,
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2021/3/ZP/OW/HK/5582809/conference-hall-1000x1000.jpg",
      name: "Presentation Room (Capacity:50)",
      cost: 3500,
      quantity: 0,
    },
    {
      img: "https://intersect.au/wp-content/uploads/2023/05/Intersect_Jack_Fenby_HRDSC_2076-1536x1024.jpg",
      name: "Large Meeting Room (Capacity:10)",
      cost: 1000,
      quantity: 0,
    },
    {
      img: "https://archieapp.co/blog/wp-content/uploads/2022/04/typical-office-size-square-feet-1536x1035.jpg",
      name: "Small Meeting Room (Capacity:5)",
      cost: 800,
      quantity: 0,
    },
  
  ],
  reducers: {
   
    incrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index]) {
        if (state[index].name === " Auditorium Hall (Capacity:200)" && state[index].quantity >= 3) {
          return;        }
        state[index].quantity++;
      }
    },
    decrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index] && state[index].quantity > 0) {
        state[index].quantity--;
      }
    },
  },
});

export const { incrementQuantity, decrementQuantity } = venueSlice.actions;
export default venueSlice.reducer;