import { configureStore } from "@reduxjs/toolkit";
import { endpointSlice } from "./slices";
import ElectronStoreService from "services/electron-store.service";

const storageService = new ElectronStoreService();

export const store = configureStore({
  reducer: {
    [endpointSlice.reducerPath]: endpointSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware({
      thunk: {
        extraArgument: { storageService }
      }
    })
  // Adding the api middleware enables caching, invalidation, polling,
  // and other useful features of `rtk-query`.
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(usersApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
