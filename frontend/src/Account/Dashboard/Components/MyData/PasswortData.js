import { Lock } from "lucide-react";
import { useState, useEffect } from "react";
import { apiFetch } from "../../../../Auth/authApi";
import { apiConfig } from "../../../../config";
const Input = ({ label, onChange }) => (
  <div>
    <label className="block text-sm font-medium mb-2">
      {label}
    </label>

    <input
      onChange={onChange}
      type="password"
      className="w-full h-12 rounded-xl border border-zinc-200 px-4 outline-none focus:border-[#6BA539]"
    />
  </div>
);


export default function PasswordCard() {
  const [passwordChange, setPasswordChange] = useState({
    currentPassword: "",
    newPassword: "",
    repeatNewPassword: "",
  })
  const [message, setMessage] = useState({
    type: "",
    message: ""
  });
  const handlePasswordChange = async (req, res) => {
    if (passwordChange.currentPassword.length < 6) {
      setMessage({
        type: "error",
        message: "New password is to short."
      });
      return
    }
    if (passwordChange.newPassword.length < 6) {

      setMessage({
        type: "error",
        message: "New password is to short."
      })
      return
    }
    if (passwordChange.repeatNewPassword.length < 6) {
      setMessage({
        type: "error",
        message: "Repeated password is to short."
      })
      return
    }
    if (passwordChange.currentPassword === passwordChange.newPassword) {
      setMessage({
        type: "error",
        message: "New password is the same as the current password."
      })
      return
    }
    if (passwordChange.newPassword !== passwordChange.repeatNewPassword) {
      setMessage({
        type: "error",
        message: "Passwords are not matching."
      })
      return
    }

    try {
      const response = await apiFetch(`${apiConfig.BASE_URL}${apiConfig.endpoints.changePasswordPost}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentPassword: passwordChange.currentPassword,
          newPassword: passwordChange.newPassword
        })
      })
      setMessage({
        type: "success",
        message: response.message || "Password updated successfully."
      })
    } catch (error) {
      console.error("error at handlePasswordChange");
      setMessage({
        type: "error",
        message: error.response?.message || "Failed to change password."
      })
    }
  }
  useEffect(() => {
    if (!message.message) return;

    const timer = setTimeout(() => {
      setMessage({
        type: "",
        message: "",
      });
    }, 5000);

    return () => clearTimeout(timer);
  }, [message.message]);
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-8">

      <div className="flex justify-between items-center ">

        <div>
          <h2 className="text-2xl font-semibold">
            Sicherheit
          </h2>

          <p className="text-sm text-zinc-500">
            Ändern Sie Ihr Passwort und schützen Sie Ihr Konto.
          </p>
        </div>

        <Lock className="text-[#6BA539]" />

      </div>

      {message.message && (
        <div
          className={` rounded-xl p-3 text-sm ${message.type === "success"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
            }`}
        >
          {message.message}
        </div>
      )}


      <div className="mt-1">

        <Input
          label="Aktuelles Passwort"
          onChange={(event) => {
            setPasswordChange({
              ...passwordChange,
              currentPassword: event.target.value,
            });
          }}
        />
        <Input label="Neues Passwort" onChange={(event) => {
          setPasswordChange({
            ...passwordChange,
            newPassword: event.target.value
          })
        }}
        />
        <Input label="Passwort bestätigen" onChange={(event) => {
          setPasswordChange({
            ...passwordChange,
            repeatNewPassword: event.target.value
          })
        }}
        />

      </div>

      <button className="mt-8 rounded-xl bg-[#6BA539] px-6 py-3 text-white hover:bg-[#5b9330] transition" onClick={handlePasswordChange}>
        Passwort ändern
      </button>

    </section>
  );
}
