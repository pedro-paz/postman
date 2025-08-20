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
        state.endpointTabs = state.endpointTabs.filter(x => x.id != payload.id)
    },
    saveEndpoint(state:EndpointState, {payload}: PayloadAction<Endpoint>) {
        const endpoint = payload;
    },
  }
});

export const {openEndpoint, closeEndpoint} = endpointSlice.actions;
