import React, { createContext, PropsWithChildren, useContext } from "react";
import IRequesterService from "../interfaces/requester.service";

interface ServicesHook {
  requesterService: IRequesterService;
}

const ServicesContext = createContext<ServicesHook>(null);

const useServices = () => {
  const context = useContext<ServicesHook>(ServicesContext);
  if (!context)
    throw new Error("useServices must be use within a SelectRangeProvider");
  return context;
};

const ServiceProvider: React.FC<PropsWithChildren<ServicesHook>> = (props) => {
  const { children } = props;
  return (
    <ServicesContext.Provider value={props}>
      {children}
    </ServicesContext.Provider>
  );
};

export { ServiceProvider, useServices };