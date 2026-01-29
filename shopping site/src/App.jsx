import { Mouse } from "lucide-react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import BaseButton from "./components/BaseButton";
import Counter from "./components/Counter";
import Header from "./components/shared/Header";
import Layout from "./Layout";
import About from "./pages/About";
import Home from "./pages/Home";
import SingleProduct from "./pages/SingleProduct";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/products/:productId" element={<SingleProduct />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </>
  )
}