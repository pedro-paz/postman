import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Collection from "models/requester/collection";
import Endpoint from "models/requester/endpoint";

export interface EndpointState {
    collections: Collection[],
    endpointTabs: Endpoint[],
    currentEndpoint:Endpoint,
}

export const endpointSlice = createSlice({
  name: "endpoint",
  initialState: {
    collections:[],
    endpointTabs:[],
    currentEndpoint: null,
  } as EndpointState,
  reducers: {
    openEndpoint(state:EndpointState, {payload}: PayloadAction<Endpoint>) {
        if (!state.endpointTabs.find(x => x.id == payload.id))
            state.endpointTabs = [...state.endpointTabs, payload];

        state.currentEndpoint = payload;
    },
    closeEndpoint(state:EndpointState, {payload}: PayloadAction<Endpoint>) {
        if (state.currentEndpoint.id == payload.id)
          state.currentEndpoint = null;
        
        state.endpointTabs = [...state.endpointTabs.filter(x => x.id != payload.id)]
    },
  }
});

export const {openEndpoint, closeEndpoint} = endpointSlice.actions;
