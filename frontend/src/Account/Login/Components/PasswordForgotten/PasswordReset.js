import Footer from "../../../../Footer/Footer"
import Navbar from "../../../../Nav/Navbar"
import ResetForm from "./formForReset"
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
export default function PasswordReset() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const token = searchParams.get("token");
    useEffect(() => {
        if (!token) {
            navigate("/Login")
        }

    }, [token, navigate])
    return (
        <div className="container">
            <div>
                <Navbar />
            </div>
            <div >
                <ResetForm token={token} />
            </div>
            <div className="pt-[7rem]">
                <Footer />
            </div>
        </div>

    )
}