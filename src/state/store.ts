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
})

requesterService.setStore(store);

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
export type StoreType = typeof store;