import { HashRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./Home/Home";
import CartPage from "./Checkout/CartPage";
import { CartProvider } from "./CartContext";
import { ContextProvider } from "./Context";
import Faq from "./FAQ/Faq";
import "./app.css";
import ProductPage from "./ProductPage/ProductPage";
import DetailsPage from "./DetailsPage/DetailsPage";
import Login from "./Account/Login/Login"
import SignUP from "./Account/Login/Components/signUp/SignUp";
import Dashboard from "./Account/Dashboard/Account";
import PasswordForgotten from "./Account/Login/Components/PasswordForgotten/PasswordForgotten";
import PasswordReset from "./Account/Login/Components/PasswordForgotten/PasswordReset";
import Impressum from "./Footer/Impressum/Impressum";
import PrivacyPolicy from "./Footer/Datenschutz/Datenschutz";
import AGB from "./Footer/AGBs/Allgemeine"
import Widerrufsbelehrung from "./Footer/Wiederruf/Wiederruf";
function App() {
  return (
    <ContextProvider >
      <CartProvider>
        <Router>
          <Routes>

            <Route path="/redeem" element={<Home />} />
            <Route path="/" element={<Home />} />
            <Route path="/cartpage" element={<CartPage />} />
            <Route path="/Shop" element={<ProductPage />} />
            <Route path="/details/:id/:whichProduct" element={<DetailsPage />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/SignUP" element={<SignUP />} />
            <Route path="/Dashboard" element={<Dashboard />} />
            <Route path="/PasswordForgotten" element={<PasswordForgotten />} />
            <Route path="/reset-password" element={<PasswordReset />} />
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<PrivacyPolicy />} />
            <Route path="/allgemeine" element={<AGB />} />
            <Route path="/wiederruf" element={<Widerrufsbelehrung />} />
          </Routes>
        </Router>
      </CartProvider>
    </ContextProvider>

  );
}

export default App;
