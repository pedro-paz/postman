import RequesterPage from "pages/requester";
import SettingsPage from "pages/settings";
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