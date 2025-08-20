import { configureStore } from "@reduxjs/toolkit";
import { endpointSlice } from "./slices";

export const store = configureStore({
  reducer: {
    [endpointSlice.reducerPath]: endpointSlice.reducer,
  },
  // Adding the api middleware enables caching, invalidation, polling,
  // and other useful features of `rtk-query`.
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(usersApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>