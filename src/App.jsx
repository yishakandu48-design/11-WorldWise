import { BrowserRouter, Route, Routes } from "react-router-dom";
import Product from "./assets/pages/product";
import Pricing from "./assets/pages/pricing";
import HomePage from "./assets/pages/HomePage";
import PageNotFound from "./assets/pages/PageNotFound";
import AppLayout from "./assets/pages/AppLayout";
function App() {
  return (
    <BrowserRouter>
      <h1>Hello Router</h1>
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="product" element={<Product />}></Route>
        <Route path="Pricing" element={<Pricing />}></Route>
        <Route path="app" element={<AppLayout />}></Route>
        <Route path="*" element={<PageNotFound />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
