import { configureStore } from "@reduxjs/toolkit";
import { endpointSlice } from "./slices";
import ElectronStoreService from "services/electron-store.service";
import RequesterService from "services/requester.service";

const storageService = new ElectronStoreService();
const requesterService = new RequesterService();

export const store = configureStore({
  reducer: {
    [endpointSlice.reducerPath]: endpointSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware({
      thunk: {
        extraArgument: { storageService, requesterService }
      }
    })
  // Adding the api middleware enables caching, invalidation, polling,
  // and other useful features of `rtk-query`.
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(usersApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
