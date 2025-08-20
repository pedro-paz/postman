import { ServiceProvider } from "app/providers/service.provider";
import AppRouter from "./router";
import RequesterService from "services/requester.service";
import ElectronStoreService from "services/electron-store.service";
import { Provider } from "react-redux";
import { store } from "state/store";

export const App = () => {
  const services = {
    requesterService: new RequesterService(),
    storageService: new ElectronStoreService()
  };
  
  return <>
      <Provider store={store}>
        <ServiceProvider {...services}>
          <AppRouter />
        </ServiceProvider>
      </Provider>
  </>;
};