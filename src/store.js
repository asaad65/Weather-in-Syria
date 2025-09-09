import { configureStore } from "@reduxjs/toolkit";
import WitherSlice from "./redux/WitherSlice";
export default configureStore({
  reducer: {
    wither:WitherSlice
  }
})