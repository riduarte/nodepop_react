import LoginPage from "./pages/nodepop/auth/login-page";
import AdvertsPage from "./pages/nodepop/adverts-page";
import { Navigate, Route, Routes } from "react-router";
import NewAdvertsPage from "./pages/new-advert-page";
import NotFoundPage from "./pages/not-found";
import Layout from "./components/layout.ts/layout";
import RequiereAuth from "./pages/nodepop/auth/require-auth";
import AdvertPage from "./pages/nodepop/adverts-detail";


function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/adverts" element={<Layout />}>
        <Route index element={<AdvertsPage />} />
        <Route path=":advertsId" element={<AdvertPage />} />
        <Route path="new" element={<RequiereAuth><NewAdvertsPage /></RequiereAuth>} />
      </Route>
      <Route path="/" element={<Navigate to="/adverts" />} />
      <Route path="/not-found" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/not-found" />} />
    </Routes>
  );
}

export default App;
