import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import Method from "constants/method";
import IStorageService from "interfaces/storage.service";
import Collection from "models/requester/collection";
import Endpoint from "models/requester/endpoint";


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

export interface EndpointState {
    collections: Collection[],
    endpointTabs: {isEdit?: boolean, collectionId: string, endpoint: Endpoint}[],
    currentEndpoint: {isEdit?: boolean, collectionId: string, endpoint: Endpoint},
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
      if (state.currentEndpoint && state.currentEndpoint?.endpoint?.id == payload.endpoint?.id)
        return;

      if (!state.endpointTabs.find(x => x.endpoint.id == payload.endpoint.id))
        state.endpointTabs = [...state.endpointTabs, payload];

      state.endpointTabs = state.endpointTabs.map(x => 
        x.endpoint?.id == state.currentEndpoint?.endpoint?.id ? state.currentEndpoint : x
      )

      state.currentEndpoint = payload;
    },
    closeEndpoint(state:EndpointState, {payload}: PayloadAction<Endpoint>) {
      if (state.currentEndpoint?.endpoint.id == payload.id)
        state.currentEndpoint = null;
      
      state.endpointTabs = [...state.endpointTabs.filter(x => x.endpoint.id != payload.id)]
    },
    editCurrentEndpoint(state:EndpointState, {payload}: PayloadAction<Endpoint>) {
      state.currentEndpoint = {...state.currentEndpoint, endpoint: payload, isEdit: true, }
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

      const endpointTab = state.endpointTabs.find(x => x.endpoint.id == payload.endpointId)
      if (endpointTab) endpointTab.endpoint.name = payload.name

      state.collections = [...state.collections]
      state.endpointTabs = [...state.endpointTabs]
    })
    .addCase(removeEndpoint.fulfilled, (state, {payload}) => {
      const collection = state.collections.find(x => x.id == payload.collectionId);
      collection.endpoints = collection.endpoints.filter(x => x.id != payload.endpointId)
      state.collections = [...state.collections]
    })

});

export const {openEndpoint, closeEndpoint, editCurrentEndpoint} = endpointSlice.actions;
