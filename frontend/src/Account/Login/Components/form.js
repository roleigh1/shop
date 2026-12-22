import TextField from "@mui/material/TextField";
import { useNavigate , Link} from "react-router-dom";
import { CircleAlert } from "lucide-react";
import { useState } from "react";
import { KeyRound } from "lucide-react";
import { apiConfig } from "../../../config";
export default function Form() {
    const navigate = useNavigate();
    const [message, setMessage] = useState({
        state: false,
        text: ""
    });

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(`${apiConfig.BASE_URL}${apiConfig.endpoints.profileLogin}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                setMessage({
                    state: true,
                    text: data.message
                });


                setTimeout(() => {
                    setMessage({
                        state: false,
                        text: "",

                    });
                }, 5000);
                return;
            }

            navigate("/Dashboard")
            localStorage.setItem("token", data.token)
        } catch (error) {
            setMessage({
                state: true,
                message: "Beim Login versuch ist etwas Schiefgelaufen"
            });
            setTimeout(() => {
                setMessage({
                    state: false,
                    text: "",

                });
            }, 5000);
            console.error(error);
        }
    };

    return (
        <div className="h-full mt-5">
            <div className="flex justify-center items-center flex-col">

                <div className="flex flex-row gap-2 ">
                    <KeyRound className="mt-[3px]" />
                    <h1 className="text-2xl ">Anmelden</h1>
                </div>


                <p className="text-center">
                    Melde dich an, um deine Bestellungen und persönlichen Daten zu verwalten.
                </p>


                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-2 w-[15rem] lg:w-[25rem] mt-4"
                >
                    <TextField
                        label="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        size="small"
                    />

                    <TextField
                        label="Password"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        size="small"
                    />

                    <div
                        className={`rounded-xl p-3 text-sm bg-red-100 text-red-700 ${message.state ? "flex" : "hidden "} flex flex-row gap-1 `}
                    >
                        <span><CircleAlert color="#b91c1c" /></span>
                        <span>{message.text}</span>
                    </div>
                    <Link to="/PasswordForgotten" className="underline text-gray-600 hover:text-gray-600  cursor-pointer">
                        Passwort vergessen?
                    </Link>

                    <button
                        type="submit"
                        className="rounded bg-gray-700  text-white text-2xl w-full h-[2.5rem] hover:bg-gray-600 mt-3"
                    >
                        Login
                    </button>
                </form>

                <div className="w-full flex justify-center flex-col items-center">
                    <div className="flex flex-col">
                        <hr />
                        <span>Du hast noch kein Kundenkonto ? </span>
                        <hr />
                    </div>

                    <button
                        type="button"
                        className="rounded bg-white  text-center text-black border-2 border-black text-2xl w-[15rem] lg:w-[25rem] h-[2.5rem] mt-3 hover:bg-black hover:text-white"
                        onClick={() => navigate("/SignUP")}
                    >
                        Registrieren
                    </button>
                </div>
            </div>
        </div>
    );
}