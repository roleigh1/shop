const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const emailServices = require("./emailService");
const moment = require("moment");
const { User } = require("../models/models");



const register = async (req, res) => {
    try {
        const formData = req.body;

        console.log(formData);

        const saltRounds = 10;


        const userExists = await User.findOne({
            where: {
                email: formData.email,
            },
        });

        if (userExists) {
            return res.status(409).json({
                message: "E-Mail bereits vergeben",
            });
        }

        const hashedPassword = await bcrypt.hash(formData.password, saltRounds);

        const newUser = await User.create({
            email: formData.email,
            password: hashedPassword,

            firstName: formData.firstName,
            lastName: formData.lastName,

            street: formData.street,
            plz: formData.plz,
            city: formData.city,
            country: formData.country,
            phone: formData.phone || null,

            newsletter: formData.newsletter,

        });
        const token = jwt.sign(
            {
                id: newUser.id,
                email: newUser.email,
            },
            process.env.JWT_TOKEN,
            {
                expiresIn: "7d",
            }
        );

        return res.status(201).json({
            message: "User created successfully",
            token: token
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Error creating user",
            error: err.message,
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Bitte Email und Passwort eingeben.",
            });
        }

        const user = await User.findOne({
            where: {
                email: email,
            },
        });

        if (!user) {
            return res.status(404).json({
                message: "Wir konnten kein Konto mit dieser E-Mail-Adresse finden.",
            });
        }

        const passwordIsValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordIsValid) {
            return res.status(401).json({
                message: "Das Passwort ist nicht korrekt. Bitte versuche es erneut.",
            });
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_TOKEN,
            {
                algorithm: "HS256",
                expiresIn: "24h",
            }
        );

        return res.status(200).json({
            id: user.id,
            token,
        });

    } catch (err) {
        console.error("Login error:", err);

        return res.status(500).json({
            message: "Leider ist etwas schiefgelaufen. Bitte versuche es später erneut.",
        });
    }
};
const signout = async (req, res) => {
    try {
        req.session = null;
        return res.status(200).send({
            message: "You've been signed out!"
        });
    } catch (err) {
        this.next(err);
    }
};
const changePassword = async (req, res) => {
    try {
        const cid = req.userId;
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message: "Current and new password are required."
            });
        }

        const user = await User.findOne({
            where: {
                id: cid
            },
            attributes: ["password"],
            raw: true
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        const correctPassword = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!correctPassword) {
            return res.status(401).json({
                message: "Current password is incorrect."
            });
        }

        const samePassword = await bcrypt.compare(
            newPassword,
            user.password
        );

        if (samePassword) {
            return res.status(400).json({
                message: "New password must be different from the old password."
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        const [updated] = await User.update(
            {
                password: hashedPassword
            },
            {
                where: {
                    id: cid
                }
            }
        );

        if (!updated) {
            return res.status(500).json({
                message: "Password could not be updated."
            });
        }

        return res.status(200).json({
            message: "Password updated successfully."
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Error changing password."
        });
    }
};
const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "No Token available"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_TOKEN
        );

        req.userId = decoded.id;
        console.log(req.userId);
        next();
    } catch (err) {
        console.error(err);
        return res.status(401).json({
            message: "Ungültiger Token"
        });

    }
};
const passwordForgotten = async (req, res) => {
    try {
        const { mail } = req.body;


        if (!mail || typeof mail !== "string" || !mail.trim()) {
            return res.status(400).json({
                message: "E-Mail-Adresse fehlt."
            });
        }

        const email = mail.trim().toLowerCase();


        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Bitte gib eine gültige E-Mail-Adresse ein."
            });
        }


        const userExists = await User.findOne({
            where: {
                email
            },
            attributes: ["id", "email", "firstName"]
        });


        if (!userExists) {
            return res.status(400).json({
                message: "Zu dieser E-Mail-Adresse wurde kein Kundenkonto gefunden."
            });
        }


        const urlToken = crypto.randomBytes(32).toString("hex");


        const tokenHash = crypto
            .createHash("sha256")
            .update(urlToken)
            .digest("hex");


        const resetPasswordExpires = moment()
            .add(10, "minutes")
            .format("YYYY-MM-DD HH:mm:ss");
        console.log(resetPasswordExpires)
        await userExists.update({
            resetPasswordToken: tokenHash,
            resetPasswordExpires
        });

        const link = `https://grtnereileitner.store/#/reset-password?token=${urlToken}`;


        const mailSent = await emailServices.sendPasswordForgottenMail({
            mail: userExists.email,
            firstName: userExists.firstName,
            link: link
        });

        if (!mailSent) {

            await userExists.update({
                resetPasswordToken: null,
                resetPasswordExpires: null
            });

            return res.status(500).json({
                message: "Die E-Mail konnte nicht gesendet werden. Bitte versuche es später erneut."
            });
        }
        console.log("Password forgotten mail sent!");
        return res.status(200).json({
            message: "E-Mail zum Zurücksetzen des Passworts wurde gesendet."
        });

    } catch (error) {
        console.error("passwordForgotten error:", error);

        return res.status(500).json({
            message: "Beim Zurücksetzen des Passworts ist ein interner Fehler aufgetreten."
        });
    }
};

const passwordForgottenReset = async (req, res) => {
    try {
        const { token, newPassword, repeatNewPassword } = req.body;
        console.log("password reset body", req.body)
        if (!token || !newPassword || !repeatNewPassword) {
            return res.status(400).json({
                message: "Bitte fülle alle Felder aus."
            });
        }

        if (newPassword !== repeatNewPassword) {
            return res.status(400).json({
                message: "Die eingegebenen Passwörter stimmen nicht überein."
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                message: "Das Passwort muss mindestens 8 Zeichen lang sein."
            });
        }

        const tokenHash = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await User.findOne({
            where: {
                resetPasswordToken: tokenHash
            },
            attributes: [
                "id",
                "password",
                "resetPasswordExpires"
            ]
        });

        if (!user) {
            return res.status(400).json({
                message: "Der Reset-Link ist ungültig oder wurde bereits verwendet."
            });
        }

        if (
            !user.resetPasswordExpires ||
            moment().isSameOrAfter(moment(user.resetPasswordExpires))
        ) {
            return res.status(400).json({
                message: "Der Link ist abgelaufen. Bitte fordere einen neuen an."
            });
        }

        const isSamePassword = await bcrypt.compare(
            newPassword,
            user.password
        );

        if (isSamePassword) {
            return res.status(400).json({
                message: "Das neue Passwort muss sich vom alten unterscheiden."
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);


        await user.update({
            password: hashedPassword,
            resetPasswordToken: null,
            resetPasswordExpires: null
        });


        await user.reload();

        const savedPasswordIsValid = await bcrypt.compare(
            newPassword,
            user.password
        );

        if (!savedPasswordIsValid) {
            console.error("Reset password verification failed for user:", user.id);

            return res.status(500).json({
                message: "Das neue Passwort konnte nicht korrekt gespeichert werden."
            });
        }

        return res.status(200).json({
            message: "Dein Passwort wurde erfolgreich geändert."
        });

    } catch (error) {
        console.error("Error resetting password:", error);

        return res.status(500).json({
            message: "Das Passwort konnte nicht zurückgesetzt werden."
        });
    }
};
module.exports = {
    register,
    login,
    signout,
    verifyToken,
    changePassword,
    passwordForgotten,
    passwordForgottenReset


}