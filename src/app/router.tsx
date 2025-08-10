import RequesterPage from "pages/requester";
import SettingsPage from "pages/settings";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"         element={<RequesterPage/>} />
        <Route path="/settings" element={<SettingsPage/>} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;