import { createAsyncThunk, createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
import Method from "constants/method";
import IRequesterService from "interfaces/requester.service";
import IStorageService from "interfaces/storage.service";
import Collection from "models/requester/collection";
import Endpoint from "models/requester/endpoint";
import EndpointTab from "models/requester/tab";
import { RootState } from "./store";

export const getCollections = createAsyncThunk('collections/get', async (_, thunkApi) => {
  try {
    const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
    const collections = await storageService.getCollections();
    return collections;
  } catch (error) {
    thunkApi.rejectWithValue(null);
  }
})

export const removeCollection = createAsyncThunk('collection/remove', 
  async ({collectionId}: {collectionId: string}, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      await storageService.removeCollection(collectionId)
      return {collectionId};
    } catch (error) {
      thunkApi.rejectWithValue(null);
    }
})

export const renameCollection = createAsyncThunk('collection/rename', 
  async ({collectionId, name}: {collectionId: string, name: string}, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      await storageService.renameCollection(collectionId, name)
      return {collectionId, name};
    } catch (error) {
      thunkApi.rejectWithValue(null);
    }
})

export const addCollection = createAsyncThunk('collection/add', 
  async (_, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      const newCollection =  {
        name: "New Collection " + Math.random().toString().slice(3,6),
      } as Collection
      await storageService.addCollection(newCollection)
      return { newCollection };
    } catch (error) {
      thunkApi.rejectWithValue(null);
    }
})

export const addEndpoint = createAsyncThunk('endpoint/add', 
  async ({collectionId}: {collectionId:string}, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      const newEndpoint =  {
          method: Method.GET, 
          name: 'New Request ' + Math.random().toString().slice(3,6),
      } as Endpoint;
      await storageService.addEndpoint(collectionId, newEndpoint)
      return { newEndpoint, collectionId };
    } catch (error) {
      thunkApi.rejectWithValue(null);
    }
})

export const saveEndpoint = createAsyncThunk('endpoint/save', 
  async ({collectionId, endpoint}: {collectionId: string, endpoint: Endpoint}, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      await storageService.editEndpoint(collectionId, endpoint)
      return {collectionId, endpoint};
    } catch (error) {
      thunkApi.rejectWithValue(null);
    }
})

export const renameEndpoint = createAsyncThunk('endpoint/rename', 
  async ({collectionId, endpointId, name}: {collectionId: string, endpointId: string, name: string}, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      await storageService.renameEndpoint(collectionId, endpointId, name)
      return {collectionId, endpointId, name};
    } catch (error) {
      thunkApi.rejectWithValue(null);
    }
})

export const removeEndpoint = createAsyncThunk('endpoint/remove', 
  async ({collectionId, endpointId}: {collectionId: string, endpointId: string}, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      await storageService.removeEndpoint(collectionId, endpointId)
      return {collectionId, endpointId};
    } catch (error) {
      thunkApi.rejectWithValue(null);
    }
})

export const performHttpRequest = createAsyncThunk('request/http', 
  async ({endpoint}: {endpoint: Endpoint}, thunkApi) => {
    try {
      const { requesterService } = thunkApi.extra as { requesterService: IRequesterService }; 
      const response = await requesterService.performRequest(endpoint)
      return { endpoint, response };
    } catch (error) {
      thunkApi.rejectWithValue(null);
    }
})

export interface EndpointState {
    collections: Collection[],
    tabs: EndpointTab[],
    currentTab: string,
}

export const endpointSlice = createSlice({
  name: "endpoint",
  initialState: {
    collections:[],
    tabs:[],
    
  } as EndpointState,
  reducers: {
    openTab(state:EndpointState, {payload}: PayloadAction<{collectionId: string, endpoint: Endpoint}>) {
      if (state.currentTab && state.currentTab == payload.endpoint?.id)
        return;

      if (!state.tabs.find(x => x.endpoint.id == payload.endpoint.id))
        state.tabs = [...state.tabs, payload];


      state.currentTab = payload.endpoint.id;
    },
    closeTab(state:EndpointState, {payload}: PayloadAction<Endpoint>) {

      
      state.tabs = [...state.tabs.filter(x => x.endpoint.id != payload.id)]

      if (state.currentTab == payload.id)
        state.currentTab = state.tabs[0].endpoint.id
    },
    editCurrentTab(state:EndpointState, {payload}: PayloadAction<Endpoint>) {
      state.tabs = state.tabs.map(x => x.endpoint.id == payload.id ? {...x, endpoint: payload} : x)
    }
  },
  extraReducers: builder => builder
    .addCase(getCollections.fulfilled, (state, action) => {
      state.collections = action.payload;
    })
    .addCase(removeCollection.fulfilled, (state, {payload}) => {
      state.collections = state.collections.filter(x => x.id != payload.collectionId)
    })
    .addCase(addCollection.fulfilled, (state, {payload}) => {
      state.collections = [...state.collections, payload.newCollection]
    })
    .addCase(renameCollection.fulfilled, (state, {payload}) => {
      const collection = state.collections.find(x => x.id == payload.collectionId)
      collection.name = payload.name;
      state.collections = [...state.collections]
    })
    .addCase(addEndpoint.fulfilled, (state, {payload}) => {
      const collection = state.collections.find(x => x.id == payload.collectionId);
      collection.endpoints = [...collection?.endpoints ?? [], payload.newEndpoint]
      state.collections = [...state.collections]
    })
    .addCase(saveEndpoint.fulfilled, (state, {payload}) => {
      const collection = state.collections.find(x => x.id == payload.collectionId);
      collection.endpoints = collection.endpoints.map(x => x.id == payload.endpoint.id ? payload.endpoint : x)
      state.collections = [...state.collections]
    })
    .addCase(renameEndpoint.fulfilled, (state, {payload}) => {
      const collection = state.collections.find(x => x.id == payload.collectionId);
      const endpoint = collection.endpoints.find(x => payload.endpointId ==  x.id)
      endpoint.name = payload.name;

      const endpointTab = state.tabs.find(x => x.endpoint.id == payload.endpointId)
      if (endpointTab) endpointTab.endpoint.name = payload.name

      state.collections = [...state.collections]
      state.tabs = [...state.tabs]
    })
    .addCase(removeEndpoint.fulfilled, (state, {payload}) => {
      const collection = state.collections.find(x => x.id == payload.collectionId);
      collection.endpoints = collection.endpoints.filter(x => x.id != payload.endpointId)
      state.collections = [...state.collections]
    })
    .addCase(performHttpRequest.pending, (state, action) => {
      const id = action.meta.arg.endpoint?.id
      state.tabs = state.tabs.map(x => 
        x.endpoint.id == id ? {...x, loading: true } : x)
    })
    .addCase(performHttpRequest.fulfilled, (state, {payload}) => {
      const {endpoint, response} = payload ?? {};
      state.tabs = state.tabs.map(x => 
        x.endpoint.id == endpoint.id ? {...x, response: {...response }, loading: false} : x)
    })

});


export const selectCurrentTab = createSelector(
  [(x: RootState) => x.endpoint.tabs, (x: RootState) => x.endpoint.currentTab],
  (tabs, currentTab) => {
    // Logic to filter items based on the filter value
    return tabs.find(tab => tab.endpoint.id == currentTab);
  }
);

export const {openTab, closeTab, editCurrentTab } = endpointSlice.actions;
