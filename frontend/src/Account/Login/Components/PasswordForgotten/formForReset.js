import { useState } from "react";
import {
    KeyRound,
    CircleAlert,
    CircleCheck,
    Circle,
    Eye,
    EyeOff
} from "lucide-react";
import { TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { apiConfig } from "../../../../config";

export default function ResetForm({ token }) {
    const navigate = useNavigate();

    const [message, setMessage] = useState({
        state: false,
        text: "",
        type: "error"
    });

    const [password, setPassword] = useState("");
    const [passwordRepeat, setPasswordRepeat] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordRepeat, setShowPasswordRepeat] = useState(false);
    // Passwort überprüfen
    const passwordChecks = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password)
    };

    const passwordValid =
        passwordChecks.length &&
        passwordChecks.uppercase &&
        passwordChecks.lowercase &&
        passwordChecks.number;

    const passwordsMatch =
        password.length > 0 &&
        password === passwordRepeat;

    const formValid = passwordValid && passwordsMatch;


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!token) {
            setMessage({
                state: true,
                text: "Du bist nicht berechtigt für diese Seite.",
                type: "error"
            });
            navigate("/Login")
        }
        if (!passwordValid) {
            setMessage({
                state: true,
                text: "Das Passwort entspricht nicht den Anforderungen.",
                type: "error"
            });
            return;
        }

        if (!passwordsMatch) {
            setMessage({
                state: true,
                text: "Die Passwörter stimmen nicht überein.",
                type: "error"
            });
            return;
        }
        try {
            console.log("Reset token:", token);
            const req = await fetch(`${apiConfig.BASE_URL}${apiConfig.endpoints.resetPasswordS}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    token: token,
                    newPassword: password,
                    repeatNewPassword: passwordRepeat
                }),
            })
            const data = await req.json();
            if (req.ok) {
                console.log(req)
                setMessage({
                    state: true,
                    text: data.message,
                    type: "success"
                })
                setTimeout(() => {
                    setMessage({
                        state: false,
                        text: "",
                        type: ""
                    })
                }, 5000)
                navigate("/Login")
            } else {
                setMessage({
                    state: true,
                    text: data.message,
                    type: "error"
                })
                setTimeout(() => {
                    setMessage({
                        state: false,
                        text: "",
                        type: ""
                    })
                }, 5000)
            }
        } catch (error) {
            console.log("Error changing Password", error);
            setMessage({
                state: true,
                text: "Es gab ein Problem beim versuch das Passwort zu ändern.",
                type: "Error"
            });
        }

    };


    const PasswordCheck = ({ valid, children }) => {
        const hasPassword = password.length > 0;

        return (
            <div className="flex items-center gap-2 text-sm text-black">
                <Circle
                    size={11}
                    fill={
                        !hasPassword
                            ? "#d1d5db"
                            : valid
                                ? "#16a34a"
                                : "#ef4444"
                    }
                    stroke={
                        !hasPassword
                            ? "#d1d5db"
                            : valid
                                ? "#16a34a"
                                : "#ef4444"
                    }
                    strokeWidth={3}
                />

                <span>{children}</span>
            </div>
        );
    };


    return (
        <div>
            <div className="flex flex-col">

                <main className="flex-1">

                    <div className="flex flex-col items-center mt-8 justify-center">

                        <div className="text-center">

                            <div className="flex flex-row items-center justify-center gap-2 mt-4">

                                <KeyRound
                                    size={24}
                                    className="shrink-0 relative top-[10px] lg:top-[-5px]"
                                />

                                <h1 className="text-xl text-center">
                                    Neues Passwort festlegen
                                </h1>

                            </div>

                            <p className="mt-3">
                                Bitte gib dein neues Passwort ein. Verwende ein
                                sicheres Passwort, das du nicht bereits für
                                andere Konten verwendest.
                            </p>

                        </div>

                        <div className={`${message.state ? "flex" : "hidden"}`}>

                            {message.type === "error" ? (

                                <div className="rounded-xl p-3 text-sm bg-red-100 text-red-700 flex flex-row gap-1">

                                    <CircleAlert
                                        size={20}
                                        color="#b91c1c"
                                    />

                                    <span>
                                        {message.text}
                                    </span>

                                </div>

                            ) : message.type === "success" ? (

                                <div className="rounded-xl p-3 text-sm bg-green-100 text-green-700 flex flex-row gap-1">

                                    <CircleCheck
                                        size={20}
                                        color="#15803d"
                                    />

                                    <span>
                                        {message.text}
                                    </span>

                                </div>

                            ) : null}

                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="w-[20rem] flex flex-col mt-3"
                        >
                            <div className="flex flex-col gap-3">



                                <TextField
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    label="Neues Passwort"
                                    size="small"
                                    required
                                    fullWidth
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        setMessage({
                                            state: false,
                                            text: "",
                                            type: "error"
                                        });
                                    }}
                                    InputProps={{
                                        endAdornment: (
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="flex items-center justify-center text-[#899499] hover:text-[#3f4859] transition"
                                                aria-label={
                                                    showPassword
                                                        ? "Passwort ausblenden"
                                                        : "Passwort anzeigen"
                                                }
                                            >
                                                {showPassword ? (
                                                    <EyeOff size={20} />
                                                ) : (
                                                    <Eye size={20} />
                                                )}
                                            </button>
                                        )
                                    }}
                                />

                                <TextField
                                    name="passwordRepeat"
                                    type={showPasswordRepeat ? "text" : "password"}
                                    label="Passwort wiederholen"
                                    size="small"
                                    required
                                    fullWidth
                                    value={passwordRepeat}
                                    onChange={(e) => {
                                        setPasswordRepeat(e.target.value);
                                        setMessage({
                                            state: false,
                                            text: "",
                                            type: "error"
                                        });
                                    }}
                                    InputProps={{
                                        endAdornment: (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowPasswordRepeat(!showPasswordRepeat)
                                                }
                                                className="flex items-center justify-center text-[#899499] hover:text-[#3f4859] transition"
                                                aria-label={
                                                    showPasswordRepeat
                                                        ? "Passwort ausblenden"
                                                        : "Passwort anzeigen"
                                                }
                                            >
                                                {showPasswordRepeat ? (
                                                    <EyeOff size={20} />
                                                ) : (
                                                    <Eye size={20} />
                                                )}
                                            </button>
                                        )
                                    }}
                                />



                            </div>
                            <div className="mt-2  ml-1 flex flex-col gap-1">

                                <PasswordCheck
                                    valid={passwordChecks.length}
                                >
                                    Mindestens 8 Zeichen
                                </PasswordCheck>

                                <PasswordCheck
                                    valid={passwordChecks.uppercase}
                                >
                                    Mindestens ein Großbuchstabe
                                </PasswordCheck>

                                <PasswordCheck
                                    valid={passwordChecks.lowercase}
                                >
                                    Mindestens ein Kleinbuchstabe
                                </PasswordCheck>

                                <PasswordCheck
                                    valid={passwordChecks.number}
                                >
                                    Mindestens eine Zahl
                                </PasswordCheck>

                            </div>

                            {passwordRepeat.length > 0 && (
                                <div className="mt-1 ml-1">

                                    <PasswordCheck
                                        valid={passwordsMatch}
                                    >
                                        Passwörter stimmen überein
                                    </PasswordCheck>

                                </div>
                            )}

                            <button
                                type="submit"
                                className={`
                                    rounded
                                    text-white
                                    text-xl
                                    w-full
                                    h-[2.5rem]
                                    mt-4
                                    transition
                                    ${formValid
                                        ? "bg-gray-700 hover:bg-gray-600"
                                        : "bg-gray-400 cursor-not-allowed"
                                    }
                                `}
                                disabled={!formValid}
                            >
                                Passwort ändern
                            </button>

                        </form>


                        <div className="w-full max-w-[20rem] border-t border-b border-[#d5d5d5] mt-3">

                            <button
                                type="button"
                                onClick={() => navigate("/Login")}
                                className="
                                    w-full
                                    py-2
                                    text-sm
                                    text-[#899499]
                                    hover:text-[#3f4859]
                                    transition
                                "
                            >
                                Zurück zum Login
                            </button>

                        </div>

                    </div>

                </main>

            </div>
        </div>
    );
}