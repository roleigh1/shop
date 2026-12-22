import nodemailer from "nodemailer";
import config from "../config.js";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { NewsletterNoneCustomer, User } from "../models/models.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



const voucherToken = process.env.VOUCHER;


const renderTemplate = async (templateName, data = {}) => {

    const templatePath = path.join(
        __dirname,
        "emailTemplates",
        `${templateName}.html`
    );

    let html = await fs.readFile(templatePath, "utf8");

    for (const [key, value] of Object.entries(data)) {
        html = html.replaceAll(
            `{{${key}}}`,
            String(value)
        );
    }

    return html;
};


const sendConfirmationEmail = async ({
    customerEmail,
    order,
    lineItems
}) => {
    try {
        const tableRows = lineItems.data
            .map((item) => {
                return `
            <tr>
                <td>${item.description}</td>
                <td>${item.quantity}</td>
                <td>€ ${(item.price.unit_amount / 100).toFixed(2)}</td>
                <td>€ ${(
                        (item.price.unit_amount / 100) *
                        item.quantity
                    ).toFixed(2)}</td>
            </tr>
        `;
            })
            .join("");

        const transporter = nodemailer.createTransport({
            host: "mail.smtp2go.com",
            port: 2525,
            auth: {
                user: config.smtpUser,
                pass: config.smtpPass,
            },
        });

        const emailText = await renderTemplate("orderConfirmation", {
            orderNumber: order.dataValues.id,
            email: order.dataValues.email,
            tableRows: tableRows,
            total: order.dataValues.total,
        });

        const mailOptions = {
            from: "support@grtnereileitner.store",
            to: email,
            subject: "Danke für deine Bestellung.",
            html: emailText,
            attachments: [
                {
                    filename: "logo.png",
                    path: "./logo.png",
                    cid: "logo",
                },
            ],
        }
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                error;
            } else {
                console.log("Email sent:", info.response);
                return true;
            }
        });

    } catch (error) {
        console.error(
            "Error sending Order confirmation mail",
            error
        );

        return false;
    }
}


function sendContactMail(req, res) {
    try {
        const { name, email, message } = req.body;

        const transporter = nodemailer.createTransport({
            host: "mail.smtp2go.com",
            port: 2525,
            auth: {
                user: config.smtpUser,
                pass: config.smtpPass,
            },
        });
        const mailOptions = {
            from: "support@grtnereileitner.store",
            to: "support@grtnereileitner.store",
            subject: "Contact reqest",
            html: `<p>Name: ${name}</p>
    <p>Email: ${email}</p>
    <p>Message: ${message}</p>`,
            attachments: [
                {
                    filename: "logo.png",
                    path: "./logo.png",
                    cid: "logo",
                },
            ],
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                error;
            } else {
                console.log("Email sent:", info.response);
            }
        });
        res.status(200).json({ message: "sent" });
    } catch (error) {
        res.status(400).json({ message: "not send!" });
        console.error(error, "error in sendContactMail");
    }
}


const sendNewsletterRegMail = async ({
    email,
    link
}) => {
    try {
        const transporter = nodemailer.createTransport({
            host: "mail.smtp2go.com",
            port: 2525,
            auth: {
                user: config.smtpUser,
                pass: config.smtpPass,
            },
        });

        const html = await renderTemplate(
            "newsletterWelcome",
            {
                link,
            }
        );
        const mailOptions = {
            from: "support@grtnereileitner.store",
            to: email,
            subject: "Willkommen! Dein 10% -Gutschein wartet auf dich 🎁",
            html: html,
            attachments: [
                {
                    filename: "logo.png",
                    path: "./logo.png",
                    cid: "logo",
                },
            ],
        }
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                error;
            } else {
                console.log("Email sent:", info.response);
            }
        });

        return true;
    } catch (error) {
        console.error("Error sending Newsletter welcome mail", error);

        return false;
    }
}


const newsletterReg = async (req, res) => {
    try {


        const { mail } = req.body;

        if (!mail) {
            return res.status(400).json({
                message: "Email-Adresse fehlt",
            });
        }
        const hasAccountAndSubscribed = await User.findOne({
            where: {
                email: mail,
            },
            attributes: ["newsletter"],
            raw: true,
        });
        if (hasAccountAndSubscribed) {
            if (hasAccountAndSubscribed.newsletter === 1) {
                return res.status(409).json({
                    message:
                        "Du bist schon für den Newsletter angemeldet, den Status kannst du in deinem Account unter Meine Daten ändern",
                });
            }
            if (hasAccountAndSubscribed.newsletter === 0) {
                await User.update(
                    {
                        newsletter: 1,
                    },
                    {
                        where: {
                            email: mail,
                        },
                    }
                );
                const link = `https://grtnereileitner.store/#/redeem?voucher=${voucherToken}`
                sendNewsletterRegMail({
                    email: mail,
                    link
                });
                return res.status(200).json({
                    message:
                        "Du wurdest erfolgreich für unseren Newsletter angemeldet. Deinen Gutschein erhältst du in Kürze per E-Mail.",
                });


            }
        } else {
            const isNewsletterSubscribed = await NewsletterNoneCustomer.findOne({
                where: {
                    email: mail,
                },
            });
            if (isNewsletterSubscribed) {
                return res.status(409).json({
                    message: "Du bist schon für den Newsletter angemeldet.",
                });
            }

            const registration = await NewsletterNoneCustomer.create({
                email: mail,
                newsletter: 1,
            });
            if (registration) {
                const link = `https://grtnereileitner.store/#/redeem?voucher=${voucherToken}`
                await sendNewsletterRegMail({
                    email: mail,
                    link
                });


                return res.status(200).json({
                    message:
                        "Du wurdest erfolgreich für unseren Newsletter angemeldet. Deinen Gutschein erhältst du in Kürze per E-Mail.",
                });


            }
        }
    } catch (error) {
        console.error("Error at Newsletter reg.", error);
        return res.status(500).json({
            message: error,
        });
    }
};


const sendPasswordForgottenMail = async ({
    mail,
    firstName,
    link
}) => {
    try {
        const transporter = nodemailer.createTransport({
            host: "mail.smtp2go.com",
            port: 2525,
            auth: {
                user: config.smtpUser,
                pass: config.smtpPass,
            },
        });
        const html = await renderTemplate(
            "passwordReset",
            {
                firstName,
                link,
            }
        );

        const mailOptions = {
            from: "support@grtnereileitner.store",
            to: mail,
            subject: "Dein Link zum Zurücksetzen des Passworts",
            html: html,
            attachments: [
                {
                    filename: "logo.png",
                    path: "./logo.png",
                    cid: "logo",
                },
            ],
        }
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                error;
            } else {
                console.log("Email sent:", info.response);
            }
        });


        return true;

    } catch (error) {
        console.error("Error sending password-forgotten mail", error)

        return false;

    }

}


const PasswordChangedMail = async (req, res) => {
    try {

    } catch (error) {
        console.error("Error sending Password-change success Mail.", error);
    }
}
export {
    sendConfirmationEmail,
    sendContactMail,
    newsletterReg,
    sendPasswordForgottenMail

};
