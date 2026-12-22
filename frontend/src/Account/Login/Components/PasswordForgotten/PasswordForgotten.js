import Navbar from "../../../../Nav/Navbar"
import ForgotPasswordForm from "./form"
import Footer from "../../../../Footer/Footer"


export default function PasswordForgotten() {

    return (

        <div className="container">
            <div>
                <Navbar />
            </div>
            <div >
                <ForgotPasswordForm />
            </div>
            <div className="pt-[7rem]">
                <Footer />
            </div>
        </div>

    )
}