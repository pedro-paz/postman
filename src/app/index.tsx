import { ServiceProvider } from "app/providers/service.provider";
import AppRouter from "./router";
import RequesterService from "services/requester.service";
import ElectronStoreService from "services/electron-store.service";

export const App = () => {
  const services = {
    requesterService: new RequesterService(),
    storageService: new ElectronStoreService()
  };
  
  return <>
      <ServiceProvider {...services}>
        <AppRouter />
      </ServiceProvider>
  </>;
};