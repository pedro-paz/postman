import RequesterPage from "components/requester/requester.page";
import SettingsPage from "components/settings/settings.page";
import { HashRouter, Route, Routes } from "react-router-dom";

const AppRouter = () => {
  return (
    <HashRouter >
      <Routes >
        <Route path="/" element={<RequesterPage/>} />
        <Route path="/settings" element={<SettingsPage/>} />
      </Routes>
    </HashRouter>
  );
};

export default AppRouter;