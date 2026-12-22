import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "./Logo/logo.png";
import Cart from "./Cart/Cart";
import SearchBar from "./Search/Searchbar";
import ContactForm from "../Home/Components/Contact/ContactForm";
import User from "./User/User";
import { Mail, House, ShoppingBag } from "lucide-react";
import Dialog from "@mui/material/Dialog";
import { styled } from "@mui/material/styles";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    "& .MuiDialogContent-root": {
        padding: theme.spacing(2),
    },
    "& .MuiDialogActions-root": {
        padding: theme.spacing(1),
    },
}));

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [contactOpen, setContactOpen] = useState(false);

    const handleClickOpen = () => {
        setContactOpen(true);
        setMobileMenuOpen(false);
    };

    const handleClose = () => {
        setContactOpen(false);
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen((prev) => !prev);
    };

    return (
        <div className="flex justify-center px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white transition-all relative">

            <div className="flex items-center justify-between w-full">

                {/* Logo */}
                <div className="flex">
                    <Link to="/" className="text-white no-underline">
                        <img
                            src={logo}
                            className="w-32"
                            alt="logo"
                        />
                    </Link>
                </div>

                <div className="hidden sm:flex gap-6 items-center justify-center text-black">

                    <Link
                        className="text-black no-underline flex flex-row gap-1"
                        to="/"
                    >
                        <House />
                        Home
                    </Link>

                    <Link
                        className="text-black no-underline flex flex-row gap-1"
                        to="/Shop"
                    >
                        <ShoppingBag />
                        Shop
                    </Link>

                    <button
                        onClick={handleClickOpen}
                        className="text-black bg-transparent border-0 p-0 cursor-pointer flex flex-row gap-1"
                    >
                        <Mail />
                        Contact
                    </button>

                </div>


                <div className="flex items-center gap-4">

                    <SearchBar />

                    <div className="flex flex-row items-center gap-1 cursor-pointer">

                        <Cart />

                        <Link to="/Login">
                            <User />
                        </Link>

                    </div>

                </div>

            </div>


            <button
                onClick={toggleMobileMenu}
                aria-label="Menu"
                className="sm:hidden ml-4"
            >
                <svg
                    width="21"
                    height="15"
                    viewBox="0 0 21 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <rect
                        width="21"
                        height="1.5"
                        rx=".75"
                        fill="#426287"
                    />

                    <rect
                        x="8"
                        y="6"
                        width="13"
                        height="1.5"
                        rx=".75"
                        fill="#426287"
                    />

                    <rect
                        x="6"
                        y="13"
                        width="15"
                        height="1.5"
                        rx=".75"
                        fill="#426287"
                    />
                </svg>
            </button>


            <div
                className={`${mobileMenuOpen ? "flex" : "hidden"
                    } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm z-50`}
            >

                <Link
                    className="text-black no-underline"
                    to="/"
                    onClick={() => setMobileMenuOpen(false)}
                >
                    Home
                </Link>

                <Link
                    className="text-black no-underline"
                    to="/Shop"
                    onClick={() => setMobileMenuOpen(false)}
                >
                    Shop
                </Link>

                <button
                    onClick={handleClickOpen}
                    className="text-black bg-transparent border-0 p-0 cursor-pointer"
                >
                    Contact
                </button>

            </div>


            {contactOpen && (
                <ContactForm onClose={handleClose} />
            )}

        </div>
    );
}