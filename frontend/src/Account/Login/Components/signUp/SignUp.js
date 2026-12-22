import Navbar from "../../../../Nav/Navbar"
import Footer from "../../../../Footer/Footer"
import FormReg from "./form"
export default function SignUP() {

    return (
        <div className="container">
            <div>
                <Navbar />
            </div>
            <div className="pt-5">
                <FormReg />
            </div>
            <div className="pt-16">
                <Footer />
            </div>
        </div>
    )
} 