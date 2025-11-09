import { BrowserRouter, Routes, Route } from "react-router-dom";
import Glava from "./components/glava";
import Detal from "./components/detal";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Glava />} />
        <Route path="/country/:name" element={<Detal />} />
      </Routes>
    </BrowserRouter>
  );
}
