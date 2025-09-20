import { createAsyncThunk, createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store";
import IRequesterService from "interfaces/requester.service";
import IStorageService from "interfaces/storage.service";
import Collection from "models/requester/collection";
import Endpoint from "models/requester/endpoint";
import EndpointTab from "models/requester/tab";
import Method from "constants/method";
import Utils from "utils";
import Variable from "models/requester/variable";
import { Authorization } from "models/requester/authorization";


export const getCollections = createAsyncThunk('collections/get', async (_, thunkApi) => {
  try {
    const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
    const collections = await storageService.getCollections();
    return collections;
  } catch (error) {
    return thunkApi.rejectWithValue(null);
  }
})

export const removeCollection = createAsyncThunk('collection/remove', 
  async ({collectionId}: {collectionId: string}, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      await storageService.removeCollection(collectionId)
      return {collectionId};
    } catch (error) {
      return thunkApi.rejectWithValue(null);
    }
})

export const renameCollection = createAsyncThunk('collection/rename', 
  async ({collectionId, name}: {collectionId: string, name: string}, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      await storageService.renameCollection(collectionId, name)
      return {collectionId, name};
    } catch (error) {
      return thunkApi.rejectWithValue(null);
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
      return thunkApi.rejectWithValue(null);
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
      return thunkApi.rejectWithValue(null);
    }
})

export const saveCurrentEndpoint = createAsyncThunk('endpoint/save', 
  async (_, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      const {endpoint: endpointState} = thunkApi.getState() as { endpoint: EndpointState }
      const currentTab = endpointState.tabs?.find(x => x.endpoint.id == endpointState.currentTab)
      if (!currentTab?.isEdit) 
         return thunkApi.rejectWithValue(null);
      await storageService.editEndpoint(currentTab.collectionId, currentTab.endpoint)
      return {collectionId: currentTab.collectionId, endpoint: currentTab.endpoint};
    } catch (error) {
      return thunkApi.rejectWithValue(null);
    }
})

export const renameEndpoint = createAsyncThunk('endpoint/rename', 
  async ({collectionId, endpointId, name}: {collectionId: string, endpointId: string, name: string}, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      await storageService.renameEndpoint(collectionId, endpointId, name)
      return {collectionId, endpointId, name};
    } catch (error) {
      return thunkApi.rejectWithValue(null);
    }
})

export const removeEndpoint = createAsyncThunk('endpoint/remove', 
  async ({collectionId, endpointId}: {collectionId: string, endpointId: string}, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      await storageService.removeEndpoint(collectionId, endpointId)
      return {collectionId, endpointId};
    } catch (error) {
      return thunkApi.rejectWithValue(null);
    }
})

export const cloneEndpoint = createAsyncThunk('endpoint/clone', 
  async ({collectionId, endpoint}: {collectionId: string, endpoint: Endpoint}, thunkApi) => {
    try {
      const clone = {...endpoint, name: `${endpoint.name} - Clone`}
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      await storageService.addEndpoint(collectionId, clone)
      return {collectionId, clone}
    } catch (error) {
      return thunkApi.rejectWithValue(null);
    }
})

export const moveEndpoint = createAsyncThunk('endpoint/move', 
  async ({fromCollectionId, fromEndpoint, toCollectionId, toIndex}: {fromCollectionId: string, fromEndpoint: Endpoint, toCollectionId: string, toIndex: number}, thunkApi) => {
    try {
      const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
      const orderedEndpoints = await storageService.moveEndpoint(fromCollectionId, fromEndpoint, toCollectionId, toIndex);
      return orderedEndpoints
    } catch (error) {
      return thunkApi.rejectWithValue(null);
    }
})

export const performHttpRequest = createAsyncThunk('request/http', 
  async ({endpoint}: {endpoint: Endpoint}, thunkApi) => {
    try {
      const {endpoint: state} = thunkApi.getState() as { endpoint: EndpointState }
      const { requesterService } = thunkApi.extra as { requesterService: IRequesterService }; 
      const variables = Object.keys(state.variables).map(x => state.variables[x]);
      const response = await requesterService.performRequest(endpoint, variables);
      return { endpoint, response };
    } catch (error) {
      return thunkApi.rejectWithValue(endpoint);
    }
})

export const getVariables = createAsyncThunk('variables/get', async (_, thunkApi) => {
  try {
    const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
    const variables = await storageService.getVariables();
    return variables;
  } catch (error) {
    return thunkApi.rejectWithValue(null);
  }
})

export const editVariables = createAsyncThunk('variables/edit', async (payload: Variable, thunkApi) => {
  try {
    const { storageService } = thunkApi.extra as { storageService: IStorageService }; 
    await storageService.editVariable(payload);
    return payload;
  } catch (error) {
    return thunkApi.rejectWithValue(null);
  }
})

export interface EndpointState {
    collections: Collection[],
    tabs: EndpointTab[],
    currentTab: string,
    variables: Record<string, Variable>
}

export const endpointSlice = createSlice({
  name: "endpoint",
  initialState: {
    collections:[],
    tabs:[],
    currentTab: null,
  } as EndpointState,
  reducers: {
    openTab(state:EndpointState, {payload}: PayloadAction<EndpointTab>) {
      if (!state.tabs.find(x => x.endpoint.id == payload.endpoint.id))
        state.tabs = [...state.tabs, payload];
      state.currentTab = payload.endpoint.id;
    },
    selectTab(state:EndpointState, {payload: endpointId}: PayloadAction<string>) {
      if (!state.tabs.find(x => x.endpoint.id == endpointId))
        return;

      state.currentTab = endpointId;
    },
    closeTab(state:EndpointState, {payload}: PayloadAction<string>) {
      state.tabs = [...state.tabs.filter(x => x.endpoint.id != payload)]
      if (state.currentTab == payload)
        state.currentTab = null
    },
    switchTabs(state:EndpointState, {payload}: PayloadAction<{from: number, to: number}>){
      const fromTab = state.tabs[payload.from]
      state.tabs[payload.from] = state.tabs[payload.to]
      state.tabs[payload.to] = fromTab;
    },
    editCurrentTab(state:EndpointState, {payload}: PayloadAction<Endpoint>) {
      const endpoint = state.tabs.find(x => x.endpoint.id == payload.id)
      const isEdit = JSON.stringify(endpoint) != JSON.stringify(payload)
      state.tabs = state.tabs.map(x => x.endpoint.id == payload.id ? {...x, endpoint: payload, isEdit} : x)
    },
    editCurrentAuthorization(state:EndpointState, {payload}: PayloadAction<Authorization>) {
      const currentTab = state.tabs.find(x => x.endpoint.id == state.currentTab);
      const endpoint = currentTab.endpoint;
      endpoint.authorization = {...payload};
      currentTab.isEdit = true

    },
    setEndpointHeaders(state: EndpointState, {payload}: PayloadAction<Endpoint>){
      if (payload && !payload?.headers?.length){
        const endpoint = state.tabs.find(x => x.endpoint.id == payload.id).endpoint
        endpoint.headers = [{key:"", value:"", id: Utils.CreateId()}]
      }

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
    .addCase(cloneEndpoint.fulfilled, (state, {payload}) => {
      const collection = state.collections.find(x => x.id == payload.collectionId);
      collection.endpoints = [...collection?.endpoints ?? [], payload.clone]
      state.collections = [...state.collections]
    })
    .addCase(saveCurrentEndpoint.fulfilled, (state, {payload}) => {
      const collection = state.collections.find(x => x.id == payload.collectionId);
      collection.endpoints = collection.endpoints.map(x => x.id == payload.endpoint.id ? payload.endpoint : x)
      const tab = state.tabs.find(x => x.endpoint.id == payload.endpoint.id)
      tab.endpoint = payload.endpoint;
      tab.isEdit = false;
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
    .addCase(moveEndpoint.fulfilled, (state, {payload}) => {
      state.collections = payload;
    })
    .addCase(performHttpRequest.pending, (state, action) => {
      const id = action.meta.arg.endpoint?.id
      state.tabs = state.tabs.map(x => 
        x.endpoint.id == id ? {...x, loading: true } : x)
    })
    .addCase(performHttpRequest.fulfilled, (state, {payload}) => {
      const {endpoint, response} = payload ?? {};
      state.tabs = state.tabs.map(x => 
        x.endpoint.id == endpoint?.id ? {...x, response: {...response }, loading: false} : x)
    })
    .addCase(performHttpRequest.rejected, (state, {payload}) => {
      const endpoint = payload as Endpoint;
      const tab = state.tabs.find(x => x.endpoint.id == endpoint?.id);
      tab.loading = false;
    })
    .addCase(getVariables.fulfilled, (state, {payload}) => {
      state.variables = payload ?? {}
    })
    .addCase(editVariables.fulfilled, (state, {payload}) => {
      state.variables = {...state.variables, [payload.name]: payload}
    })
});

export const selectCurrentTab = createSelector(
  [(x: RootState) => x.endpoint.tabs, (x: RootState) => x.endpoint.currentTab],
  (tabs, currentTab) => {
    return tabs.find(tab => tab.endpoint.id == currentTab);
  }
);

export const {
  switchTabs, 
  openTab, 
  closeTab, 
  editCurrentTab, 
  setEndpointHeaders, 
  selectTab, 
  editCurrentAuthorization,
} = endpointSlice.actions;
