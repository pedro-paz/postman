import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Collection from "models/requester/collection";
import Endpoint from "models/requester/endpoint";

export interface EndpointState {
    collections: Collection[],
    endpointTabs: {collectionId: string, endpoint: Endpoint}[],
    currentEndpoint: {collectionId: string, endpoint: Endpoint},
}

export const endpointSlice = createSlice({
  name: "endpoint",
  initialState: {
    collections:[],
    endpointTabs:[],
    currentEndpoint: null,
  } as EndpointState,
  reducers: {
    openEndpoint(state:EndpointState, {payload}: PayloadAction<{collectionId: string, endpoint: Endpoint}>) {
        if (!state.endpointTabs.find(x => x.endpoint.id == payload.endpoint.id))
            state.endpointTabs = [...state.endpointTabs, payload];

        state.currentEndpoint = payload;
    },
    closeEndpoint(state:EndpointState, {payload}: PayloadAction<Endpoint>) {
        if (state.currentEndpoint?.endpoint.id == payload.id)
          state.currentEndpoint = null;
        
        state.endpointTabs = [...state.endpointTabs.filter(x => x.endpoint.id != payload.id)]
    },
  }
});

export const {openEndpoint, closeEndpoint} = endpointSlice.actions;
