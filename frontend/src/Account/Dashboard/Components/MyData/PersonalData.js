import { Pencil, Camera } from "lucide-react";
import { useState, useEffect } from "react";
import { apiFetch } from "../../../../Auth/authApi";
import { apiConfig } from "../../../../config";

const Input = ({ label, value, onChange, edit, name }) => (
    <div className="w-full">
        <label className="block text-sm font-medium mb-2">
            {label}
        </label>

        <input
            name={name}
            value={value || ""}
            disabled={!edit}
            onChange={onChange}
            className="w-full h-12 rounded-xl border border-zinc-200 px-4 outline-none focus:border-[#6BA539] disabled:bg-zinc-100"
        />
    </div>
);


export default function PersonalData() {
    const [preview, setPreview] = useState("");
    const [profileData, setProfileData] = useState(null);
    const [edit, setEdit] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({
        type: "",
        text: ""
    });
    const [image, setImage] = useState()
    const defaultProfilePicture = process.env.REACT_APP_DEFAULTPROFILE;

    useEffect(() => {
        const getProfileData = async () => {
            try {
                const data = await apiFetch("/api/profile/profile");
                setProfileData(data.user);
                setPreview(data.profileImg);
            } catch (error) {
                setMessage({
                    type: "error",
                    text: "Profil konnte nicht geladen werden"
                });
                console.error(error);
            }
        };

        getProfileData();

    }, []);


    const handleChange = (e) => {
        setProfileData({
            ...profileData,
            [e.target.name]: e.target.value
        });
    };

    const handleFile = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;
        setImage(file);
        setPreview(URL.createObjectURL(file));
    }

    const uploadImage = async () => {
        try {
            console.log("UPLOAD BUTTON GEDRÜCKT");

            if (!image) return;

            const formData = new FormData();

            formData.append("image", image);

            const response = await apiFetch(
                `${apiConfig.BASE_URL}${apiConfig.endpoints.profilePicture}`,
                {
                    method: "POST",
                    body: formData
                }
            );

            console.log(response);
        } catch (error) {
            console.error("error uploading Profile Image", error);
        }

    };
    const saveProfile = async () => {
        setLoading(true);
        setMessage({
            type: "",
            text: ""
        });
        try {
            console.log(profileData)
            const response = await apiFetch(`${apiConfig.BASE_URL}${apiConfig.updateProfile}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    firstName: profileData.firstName,
                    lastName: profileData.lastName,
                    email: profileData.email,
                    phone: profileData.phone
                }),
            });
            setMessage({
                type: "success",
                text: response.message || "Profil erfolgreich aktualisiert"
            });
            setEdit(false);
            setTimeout(() => {
                setMessage({
                    text: "",
                    type: ""
                });
            }, 5000);
        } catch (error) {
            setMessage({
                type: "error",
                text: error.message || "Fehler beim Aktualisieren"
            });
            setTimeout(() => {
                setMessage({
                    text: "",
                    type: ""
                });
            }, 5000);
            console.error("Update failed:", error);
        } finally {

            setLoading(false);

        }
    };



    if (!profileData) {
        return (
            <div>
                {message.type === "error"
                    ? message.text
                    : "Laden..."
                }
            </div>
        );
    }


    return (
        <section className="rounded-2xl border border-zinc-200 bg-white p-8">


            <div className="flex justify-between items-center">

                <div>
                    <h2 className="text-2xl font-semibold">
                        Persönliche Informationen
                    </h2>

                    <p className="text-sm text-zinc-500">
                        Ihre Kontakt- und Profildaten
                    </p>
                </div>


                {!edit ? (

                    <button
                        onClick={() => {
                            setEdit(true);
                            setMessage({
                                type: "",
                                text: ""
                            });
                        }}
                        className="flex items-center gap-2 text-[#6BA539] font-medium"
                    >
                        <Pencil size={18} />
                        Bearbeiten
                    </button>

                ) : (

                    <button
                        onClick={saveProfile}
                        disabled={loading}
                        className="text-[#6BA539] font-medium disabled:opacity-50"
                    >
                        {loading ? "Speichern..." : "Speichern"}
                    </button>

                )}

            </div>


            {message.text && (
                <div
                    className={`mt-5 rounded-xl p-3 text-sm ${message.type === "success"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                        }`}
                >
                    {message.text}
                </div>
            )}
            <div className="flex flex-col xl:flex-row gap-5 mt-6">


                <div className="flex flex-col items-center ">
                    <div className="w-32 h-32 rounded-full overflow-hidden bg-blue-200">
                        <img
                            src={preview?.image || defaultProfilePicture }
                            alt="profil"
                            className=" h-full w-full object-cover rounded-full"
                        />
                    </div>

                    <div className="max-w-sm w-[2rem] h-[2rem] flex justify-center mt-4 bg-gray-200 rounded-3xl items-center relative bottom-[5rem] left-[3.3rem]">
                        <label className="cursor-pointer">
                            <Camera />

                            <input
                                onChange={handleFile}
                                type="file"
                                accept="image/png, image/jpeg"
                                className="hidden"
                            />
                        </label>
                    </div>

                    <div>
                        <button onClick={uploadImage} >Upload</button>
                    </div>
                </div>



                <div className="flex flex-col gap-4 w-full">
                    <div className="flex gap-2">

                        <Input
                            label="Vorname"
                            value={profileData.firstName}
                            edit={edit}
                            onChange={handleChange}
                            name="firstName"
                        />


                        <Input
                            label="Nachname"
                            value={profileData.lastName}
                            edit={edit}
                            onChange={handleChange}
                            name="lastName"
                        />

                    </div>



                    <div className="flex gap-2">

                        <Input
                            label="E-Mail"
                            value={profileData.email}
                            edit={edit}
                            onChange={handleChange}
                            name="email"
                        />


                        <Input
                            label="Telefonnummer"
                            value={profileData.phone}
                            edit={edit}
                            onChange={handleChange}
                            name="phone"
                        />

                    </div>


                </div>

            </div>

        </section>
    );
}