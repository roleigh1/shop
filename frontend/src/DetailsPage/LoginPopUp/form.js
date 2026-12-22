import { useState } from "react";
import { useMessage } from "../../Context";
import { useNavigate, Link } from "react-router-dom";
import { TextField } from "@mui/material";
import { apiConfig } from "../../config"
export default function Form({ setOpen, addToWishlist }) {
    const navigate = useNavigate();
    const { message, setMessage } = useMessage();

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
                setMessage(data.message);
                return
            }

            setOpen(false)
            addToWishlist()
            localStorage.setItem("token", data.token)
        } catch (error) {
            setMessage("Login failed.");
            console.error(error);
        }
    };
    return (
        <div className="h-full">
            <div className="flex justify-center items-center flex-col">
                {message && <span className="text-green-600">{message}</span>}

                <h1>Anmelden</h1>

                <p className="text-center">
                    Bitte melde dich an, um dieses Produkt auf deine Merkliste zu setzen.
                </p>


                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-2 w-[15rem] lg:w-[25rem]"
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
                    <Link to="/PasswordForgotten" className="underline text-gray-600 hover:text-gray-600  cursor-pointer">
                        Passwort vergessen?
                    </Link>

                    <button
                        type="submit"
                        className="rounded bg-gray-700  text-white text-2xl w-full h-[2.5rem] hover:bg-gray-600 mt-3"
                    >
                        Anmelden
                    </button>
                </form>

                <div className="w-full flex justify-center flex-col items-center">
                    <div className="flex flex-col">
                        <hr />
                        <span>Registriere dich, um Produkte auf deiner Merkliste zu speichern.</span>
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
    )
}