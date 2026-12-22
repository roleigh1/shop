import Navbar from "../../Nav/Navbar";
import Form from "./Components/form";
import Footer from "../../Footer/Footer";
import NewsletterBanner from "../../Newsletter/NewsletterBanner";
import { useState } from "react";
import AccountInterface from "../Dashboard/Account";

export default function Login() {
    const [token] = useState(() => {
        return localStorage.getItem("token") || "";
    });
    return (
        <div className="container flex flex-col gap-5">


            {token ? (
                <AccountInterface />
            ) : (
                <div >
                    <Navbar />
                    <Form />
                    <NewsletterBanner />
                    <Footer />
                </div>
            )}
        </div>
    );
}