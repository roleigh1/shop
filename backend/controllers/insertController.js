const emailService = require('./emailService');
const {
    Order,
    ProductsDB,
    Voucher,
    VoucherUsage,
    VoucherLink
} = require('../models/models');

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

async function insertRecord(session, totalAmount, profile, userId, voucherToken) {
    try {

        stripe.checkout.sessions.listLineItems(session.id, async function (err, lineItems) {

            if (err) {
                console.error("Error retrieving line items:", err);
                return;
            }

            const itemsDescription = lineItems.data
                .map(item =>
                    `${item.description}:${item.quantity}:${item.amount_total}`
                )
                .join(", ");

            const itemsCart = lineItems.data.map(item => ({
                name: item.description,
                quantity: item.quantity,
                amount_total: item.amount_total
            }));

            for (const item of itemsCart) {
                await ProductsDB.increment(
                    { sales: item.quantity },
                    {
                        where: {
                            name: item.name
                        }
                    }
                );
            }

            const order = await Order.create({
                email: profile.email,
                firstName: profile.firstName,
                lastName: profile.lastName,
                street: profile.street,
                plz: profile.plz,
                country: profile.country,
                phone: profile.phone,
                cid: userId,
                item: itemsDescription,
                total: totalAmount,
                shipped: 0,
                city: profile.city
            });

            emailService.sendConfirmationEmail(
                profile.email,
                order,
                lineItems
            );

            if (voucherToken) {
                try {

                    const voucherLink = await VoucherLink.findOne({
                        where: {
                            redeemToken: voucherToken
                        },
                        attributes: ["voucherId"],
                        raw: true
                    });

                    if (!voucherLink) {
                        console.error(
                            "Voucher link not found:",
                            voucherToken
                        );
                        return;
                    }

                    const { voucherId } = voucherLink;

                    await Voucher.increment("CURRENTREDEMPTIONS", {
                        by: 1,
                        where: {
                            id: voucherId
                        }
                    });

                    await VoucherUsage.create({
                        voucherID: voucherId,
                        mailAdress: profile.email
                    });

                    console.log("Voucher use recorded.");

                } catch (error) {
                    console.error(
                        "Error recording voucher use:",
                        error
                    );
                }
            }

        });

    } catch (error) {
        console.error("Error when inserting:", error);
    }
}

module.exports = { insertRecord };