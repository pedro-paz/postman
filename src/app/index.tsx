import { ServiceProvider } from "providers/service.provider";
import AppRouter from "./router";
import RequesterService from "services/requester.service";

export const App = () => {
  const services = {
    requesterService: new RequesterService()
  };
  
  return <>
      <ServiceProvider {...services}>
        <AppRouter />
      </ServiceProvider>
  </>;
};