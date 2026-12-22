const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const { ProductsDB, Voucher, VoucherLink } = require("../models/models");
const moment = require("moment");
const inserController = require("./insertController");
const jwt = require("jsonwebtoken");


const Decimal = require("decimal.js");
const YOUR_DOMAIN = "https://grtnereileitner.store/#/";



const calculateDiscountedPrice = async (voucherToken, cart) => {
  try {
    const VoucherLinkData = await VoucherLink.findOne({
      where: {
        redeemToken: voucherToken
      },
      attributes: [
        "voucherId", "validityfrom", "validitytill"]
    })
    if (!VoucherLinkData) {
      return cart
    }
    const dateToday = moment();
    const validityFrom = moment(VoucherLinkData.validityfrom);
    const validityTill = moment(VoucherLinkData.validitytill);

    if (dateToday.isBefore(validityFrom) || dateToday.isAfter(validityTill)) {
      return cart
    }
    const voucherData = await Voucher.findOne({
      where: {
        id: VoucherLinkData.voucherId
      },
      attributes: ["VOUCHERTYPE", "DISCOUNTEDGROUP", "MAXREDEMPTIONS", "CURRENTREDEMPTIONS", "VALUE"]
    })
    const voucher = voucherData.toJSON();
    if (!voucher) {
      return cart

    }

    if (Number(voucher.CURRENTREDEMPTIONS) >= Number(voucher.MAXREDEMPTIONS)) {
      return cart;
    }
    if (voucher.VOUCHERTYPE.trim().toLowerCase() === "total") {
      const cartDiscountWhole = cart.map((item) => {
        const price = new Decimal(item.price);

        const discountedPrice = price.mul(
          new Decimal(1).minus(new Decimal(voucher.VALUE).div(100))
        );
        return {
          ...item,
          price: discountedPrice.toNumber()
        }
      })
      return cartDiscountWhole;
    }

    if (voucher.VOUCHERTYPE.trim().toLowerCase() === "product") {
      const cartDiscountedProduct = cart.map((item) => {
        if (item.name === voucher.DISCOUNTEDGROUP) {
          const price = new Decimal(item.price);

          const discountedPrice = price.mul(
            new Decimal(1).minus(new Decimal(voucher.VALUE).div(100))
          );
          return {
            ...item,
            price: discountedPrice.toNumber()
          }
        }
        return item;
      });


      return cartDiscountedProduct;
    }
    if (voucher.VOUCHERTYPE.trim().toLowerCase() === "category") {
      const cartDiscountedCategory = cart.map((item) => {
        if (item.type === voucher.DISCOUNTEDGROUP) {
          const price = new Decimal(item.price);

          const discountedPrice = price.mul(
            new Decimal(1).minus(new Decimal(voucher.VALUE).div(100))
          );
          return {
            ...item,
            price: discountedPrice.toNumber()
          }
        }
        return item;
      })
      return cartDiscountedCategory;
    }
  } catch (error) {
    console.error("Error calculating discounted price: ", error);
  }
}
const createCheckoutSession = async (req, res) => {
  try {
    const { cart, voucherToken, profile, token } = req.body;

    console.log("cart", cart);



    if (!cart) {
      return res.status(400).json({ error: " Cart not found" });
    }
    if (!profile) {
      return res.status(400).json({ error: "Shopping data not in backend" })
    }

    const cartDb = await ProductsDB.findAll({
      where: {
        name: cart.map((item) => item.name)
      },
      attributes: ["id", "price", "name", "sales", "type"]
    })
    const cartData = cartDb.map(prod => prod.toJSON());


    let newCartWithQantity = cartData.map(item => {
      const product = cart.find(prod => prod.name === item.name);
      return {
        ...item,
        quantity: product ? product.quantity : 0,

      }
    })

    let userId = null;
    if (token) {
      const decoded = jwt.verify(
        token,
        process.env.JWT_TOKEN
      );

      userId = decoded.id;
      console.log(userId);
    }
    if (voucherToken) {
      const discountedPrice = await calculateDiscountedPrice(voucherToken, newCartWithQantity);

      newCartWithQantity = discountedPrice;
    }
    const line_items = newCartWithQantity.map((item) => {
      const unitAmount = new Decimal(item.price).mul(100).toNumber();
      return {
        price_data: {
          currency: "eur",
          product_data: {
            name: item.name,

          },
          unit_amount: unitAmount,
        },
        quantity: item.quantity,
        category: item.type,


      };
    });
    console.log("lineItems", line_items);
    const cleanedLineItems = line_items.map(({ category, ...rest }) => rest);

    const session = await stripe.checkout.sessions.create({
      line_items: cleanedLineItems,


      shipping_address_collection: {
        allowed_countries: ["AT"],
      },

   
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: {
              amount: 490,
              currency: "eur",
            },
            display_name: "Versand",
          },
        },
      ],

      mode: "payment",

      success_url: `${YOUR_DOMAIN}?success=true`,
      cancel_url: `${YOUR_DOMAIN}?canceled=true`,

      metadata: {
        profile: JSON.stringify(profile),
        ...(userId && {
          userId: userId
        }),
        ...(voucherToken && {
          voucherToken: voucherToken
        })
      }
    });
    res.json({ url: session.url });
  } catch (error) {
    console.error(`Error when creating the Checkout-Session `, error);
    return res.status(500).json({ error: error.message });
  }
};

const endpointSecret = process.env.ENDPOINT_SECRET;

const handleWebhook = async (request, response) => {
  const sig = request.headers["stripe-signature"];

  let event;
  try {
    event = stripe.webhooks.constructEvent(request.body, sig, endpointSecret);
    switch (event.type) {
      case "payment_intent.succeeded":
        console.log("payment successfull");
        break;
      case "checkout.session.completed":
        try {
          const session = event.data.object;
          const userId = session.metadata.userId;
          const totalAmount = session.amount_total / 100;
          const profile = JSON.parse(session.metadata.profile);
          const voucherToken = session.metadata.voucherToken;

          inserController.insertRecord(

            session,
            totalAmount,
            profile,
            userId || null,
            voucherToken || null,

          );
          console.log("inserted");
        } catch (error) {
          console.error("Error when inserting", error);
        }
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    response.json({ received: true });
  } catch (err) {
    response.status(400).send(`Webhook Error: ${err.message}`);
    console.error("Error", err);
  }
};

module.exports = { createCheckoutSession, handleWebhook };
