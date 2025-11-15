import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import RegisterPage from "./assets/pages/RegisterPage";
import LoginPage from "./assets/pages/LoginPage";
import TrainSearch from "./assets/pages/TrainSearch";
import Result from "./assets/pages/Result.jsx";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/register-page" element={<RegisterPage />} />
          <Route path="/train-search" element={<TrainSearch />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
