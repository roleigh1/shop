
const { User, Order, BillingAddress, ShippingAddress, Wishlist, ProductsDB, ProfileImg } = require("../models/models");
const { literal, Op } = require("sequelize");



const getProfilData = async (req, res) => {
    try {
        const userId = req.userId;

        const user = await User.findByPk(userId, {
            attributes: {
                exclude: ["password"]
            }
        });
        let img = await ProfileImg.findOne({
            where: {
                cid: userId
            },
            attributes: ["image"],
            raw: true
        })
        if (!user) {
            return res.status(500).json({
                message: "User not found"
            })
        }
        if (!img) {
            img = process.env.PROFILEIMG;
            return res.status(200).json({
                profileImg: img,
                user: user
            })
        }


        return res.status(200).json({
            user: user,
            profileImg: img
        });

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Server error while fetching user"
        });
    }
};
const getDashBoard = async (req, res) => {
    try {
        const userId = req.userId;
        console.log(userId)


        const orders = await Order.findAll({
            where: {
                cid: userId
            },
            raw: true
        })
        const shippedOrders = orders.filter(item => item.shipped === 1);
        const newOrders = orders.filter(item => item.shipped === 0);
        const lastThreeOrders = orders
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 3);


        return res.status(200).json({
            allOrdersCounter: orders.length,
            shippedOrdersCounter: shippedOrders.length,
            newOrdersCounter: newOrders.length,
            lastThreeOrders: lastThreeOrders,
            orders: orders
        })

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Server error while fetching user", error
        });
    }
}
const getOrdersPagination = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const nav = req.query.nav;
        const limit = 4;
        const cid = req.userId;
        const sort = req.query.sort;
        const offset = (page - 1) * limit;
        const where = {
            cid,
        };

        if (nav === "inWork") {
            where.shipped = 0;
        } else if (nav === "finished") {
            where.shipped = 1;
        }

        const { count, rows } = await Order.findAndCountAll({
            where,
            limit,
            offset,
            order: [["createdAt", sort]],
            raw: true


        })
        const newRows = await Promise.all(
            rows.map(async (order) => {
                const firstProduct = order.item.split(",")[0].split(":")[0];

                const imgUrl = await ProductsDB.findOne({
                    where: {
                        name: firstProduct
                    },
                    attributes: ["firstimage"],
                    raw: true
                });

                return {
                    ...order,
                    firstProductImage: imgUrl?.firstimage || null
                };
            })
        );

        return res.json({
            orders: newRows,
            count: count,
            totalPages: Math.ceil(count / limit),
        });
    } catch (error) {
        console.error("Error fetching Order");
        return res.status(400).json({ message: "Error at orders pagination", error });
    }
}
const getOrderDetails = async (req, res) => {
    try {
        const orderId = req.query.detailsId;
        const orderDetails = await Order.findOne({
            where: {
                id: orderId
            },
            raw: true
        })
        console.log(orderDetails)
        return res.status(200).json({
            orderDetails: orderDetails
        })
    } catch (error) {
        console.error("error getting Order details");
        return res.status(400).json({ message: "error getting Order details", error });
    }
}
const profileUpload = async (req, res) => {
    try {
        const { firstName, lastName, email, phone } = req.body;

        const firstNameUpper = firstName
            ? firstName.charAt(0).toUpperCase() + firstName.slice(1)
            : "";

        const lastNameUpper = lastName
            ? lastName.charAt(0).toUpperCase() + lastName.slice(1)
            : "";

        const cid = req.userId;

        const [updated] = await User.update(
            {
                firstName: firstNameUpper,
                lastName: lastNameUpper,
                email,
                phone
            },
            {
                where: {
                    id: cid
                }
            }
        );


        if (!updated) {
            return res.status(404).json({
                message: "User nicht gefunden"
            });
        }


        return res.status(200).json({
            message: "Profil erfolgreich aktualisiert"
        });


    } catch (error) {
        console.error("error submitting profile data", error);

        return res.status(500).json({
            message: "Error submitting profile",
            error: error.message
        });
    }
};
const getNewsletterInfos = async (req, res) => {
    try {
        const cid = req.userId;
        const newsletterData = await User.findOne({
            where: {
                id: cid
            },
            attributes: ["newsletter"],
            raw: true
        })
        if (!newsletterData) {
            return res.status(404).json({
                message: "Newsletter infos not found"
            });
        }

        return res.status(200).json({
            newsletter: newsletterData.newsletter
        });
    } catch (error) {
        console.error("error getting Newsletter data", error);
        return res.status(400).json({
            message: "Error getting Newsletter data",
            error
        });
    }
}

const updateNewsletter = async (req, res) => {
    try {
        const newsletterStatus = req.body.newsletterStatus;
        const cid = req.userId;
        console.log("newsLetterStatus", newsletterStatus)
        const [updated] = await User.update(
            {
                newsletter: newsletterStatus

            },
            {
                where: {
                    id: cid
                }
            }
        )
        if (!updated) {
            return res.status(404).json({
                message: "User nicht gefunden"
            });
        }
        return res.status(200).json({
            updated
        })
    } catch (error) {
        console.error("Error updating newsletter", error);
        res.status(400).json({
            message: "Error updating newsletter",
            error
        })
    }
}
const getAddresses = async (req, res) => {
    try {
        const cid = req.userId;
        const standardAdress = await User.findOne({
            where: {
                id: cid
            },
            attributes: ["firstName", "lastName", "city", "street", "plz", "country", "phone", [literal("'Standard-Adresse'"), "type"]],
            raw: true
        })
        const newBillingAddress = await BillingAddress.findOne({
            where: {
                cid: cid
            },
            attributes: ["firstName", "lastName", "street", "city", "plz", "country", "phone", [literal("'Rechnungs-Adresse'"), "type"]],
            raw: true
        })
        const shippingAdress = await ShippingAddress.findOne({
            where: {
                cid: cid
            },
            attributes: ["firstName", "lastName", "street", "city", "plz", "country", "phone", [literal("'Versand-Adresse'"), "type"]],
            raw: true
        })
        console.log(standardAdress)
        return res.status(200).json({
            addresses: [
                standardAdress,
                newBillingAddress,
                shippingAdress
            ].filter(Boolean)
        })

    } catch (error) {
        console.error("error getting profil adressses", error);
        return res.status(200).json({
            message: "error getting profil adressses",
            error
        })
    }
}
const addressUpdate = async (req, res) => {
    try {
        const cid = req.userId;
        const { newAddresses } = req.body;
        let updatedRows = 0;

        if (newAddresses.type === "Standard-Adresse") {
            [updatedRows] = await User.update(
                {
                    street: newAddresses.street,
                    city: newAddresses.city,
                    plz: newAddresses.plz,
                    phone: newAddresses.phone,
                    country: newAddresses.country
                },
                {
                    where: {
                        id: cid
                    }
                }
            );
        } else if (newAddresses.type === "Rechnungs-Adresse") {
            [updatedRows] = await BillingAddress.update(
                {
                    street: newAddresses.street,
                    city: newAddresses.city,
                    plz: newAddresses.plz,
                    phone: newAddresses.phone,
                    country: newAddresses.country
                },
                {
                    where: {
                        cid: cid
                    }
                }
            );
        } else if (newAddresses.type === "Versand-Adresse") {
            [updatedRows] = await ShippingAddress.update(
                {
                    street: newAddresses.street,
                    city: newAddresses.city,
                    plz: newAddresses.plz,
                    phone: newAddresses.phone,
                    country: newAddresses.country
                },
                {
                    where: {
                        cid: cid
                    }
                }
            );
        } else {
            return res.status(400).json({
                message: "Ungültiger Adresstyp."
            });
        }

        return res.status(200).json({
            message: "Adresse erfolgreich aktualisiert.",
            updatedRows
        });

    } catch (error) {
        console.error("Error updating address:", error);

        return res.status(500).json({
            message: "Error updating address",
            error: error.message
        });
    }
};
const addAddress = async (req, res) => {
    try {
        const { newAddress } = req.body;
        const cid = req.userId;

        if (!newAddress) {
            return res.status(400).json({
                message: "Keine Adresse bereitgestellt"
            });
        }

        const addressData = {
            cid: cid,
            firstName: newAddress.firstName,
            lastName: newAddress.lastName,
            street: newAddress.street,
            country: newAddress.country,
            city: newAddress.city,
            plz: newAddress.plz,
            phone: newAddress.phone
        };


        let createdAddress;


        if (newAddress.type === "Versand-Adresse") {

            createdAddress = await ShippingAddress.create(addressData);

        } else if (newAddress.type === "Rechnungs-Adresse") {

            createdAddress = await BillingAddress.create(addressData);

        } else {

            return res.status(400).json({
                message: "Falscher Adressen-type"
            });

        }


        return res.status(201).json({
            message: "Die Adresse wurde gespeichert",
            newAddress: createdAddress
        });


    } catch (error) {

        console.error("Ein fehler ist aufgeteten", error);

        return res.status(500).json({
            message: "Error occurred adding a new Address",
            error: error.message
        });

    }
}
const deleteAddress = async (req, res) => {
    try {
        const cid = req.userId;
        const whichAddress = req.query.type;
        console.log(whichAddress)
        if (whichAddress === "Rechnungs-Adresse") {
            await BillingAddress.destroy({
                where: {
                    cid: cid
                }
            })
            return res.status(200).json({
                message: "Deine Versand-Adresse wurde erfolgreich gelöscht."
            })
        } else if (whichAddress === "Versand-Adresse") {
            await ShippingAddress.destroy({
                where: {
                    cid: cid
                }
            })
            return res.status(200).json({
                message: "Deine Versand-Adresse wurde erfolgreich gelöscht."
            })
        } else {
            return res.status(400).json({
                message: "Ungültiger Adress-typ"
            })
        }
    } catch (error) {
        console.error("Ein fehler ist bei Löschen der Adresse aufgetreten.", error);
        res.status(400).json({
            message: "Ein fehler ist bei Löschen der Adresse aufgetreten.",
            error
        })
    }
}

const addToWishlist = async (req, res) => {
    try {
        const cid = req.userId;
        const { itemId } = req.body;

        if (!itemId) {
            return res.status(400).json({
                message: "Keine Produkt-ID angegeben."
            });
        }

        const addToList = await Wishlist.create({
            cid: cid,
            productId: itemId
        });
        if (addToList) {
            return res.status(200).json({
                message:
                    "Das Produkt wurde zur Merkliste hinzugefügt. Du findest sie später in deinem Profil."
            });
        }
    } catch (error) {
        console.error("Error adding product to wishlist:", error);

        return res.status(500).json({
            message: "Fehler beim Hinzufügen des Produktes zur Merkliste."
        });
    }
};
const isOnWishlist = async (req, res) => {
    try {
        const cid = req.userId;
        const { itemId } = req.query;


        const wishlist = await Wishlist.findOne({
            where: {
                cid: cid,
                productId: Number(itemId)
            }
        });

        if (wishlist) {
            return res.status(200).json({
                isOnWishlist: true
            });
        }

        return res.status(200).json({
            isOnWishlist: false
        });

    } catch (error) {
        console.error("Error getting wishlist status", error);

        return res.status(500).json({
            message: "Fehler beim Abrufen des Wishlist-Status", error
        });
    }
};
const deleteFromWishlist = async (req, res) => {
    try {
        const cid = req.userId;
        const itemId = req.query.itemId;

        await Wishlist.destroy({
            where: {
                cid: cid,
                productId: Number(itemId)
            }
        })
        return res.status(200).json({
            message: "Deleted"
        })

    } catch (error) {
        console.error("Error deleting from Wishlist", error);
        return res.status(500).json({
            message: "Fehler beim löschen von der Wishlist", error
        })
    }
}
const getProfileWishlist = async (req, res) => {
    try {
        const cid = req.userId;

        const wishlistData = await Wishlist.findAll({
            where: {
                cid: cid
            },
            attributes: ["productId"],
            raw: true
        });

        if (!wishlistData || wishlistData.length === 0) {
            return res.status(200).json({
                productData: [],
                message: "Du hast noch kein Produkt in deiner Merkliste."
            });
        }

        const productIds = wishlistData.map(item => item.productId);

        const productData = await ProductsDB.findAll({
            where: {
                id: {
                    [Op.in]: productIds
                }
            },
            attributes: ["id", "name", "price", "unit", "firstImage", "wishlistText"],
            raw: true
        });

        return res.status(200).json({
            productData
        });

    } catch (error) {
        console.error("Error getting all wishlistdata", error);

        return res.status(500).json({
            message: "Error getting wishlistdata"
        });
    }
};


const uploadProfileImg = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Es wurde kein Bild hochgeladen."
            });
        }

        const imgUrl = req.file.location;
        const cid = req.userId;

        const profileImgExist = await ProfileImg.findOne({
            where: {
                cid: cid
            }
        });

        if (profileImgExist) {
            await ProfileImg.update(
                {
                    image: imgUrl
                },
                {
                    where: {
                        cid: cid
                    }
                }
            );

            return res.status(200).json({
                message: "Profilbild wurde erfolgreich aktualisiert."
            });
        }

        const uploadNewProfileImg = await ProfileImg.create({
            cid: cid,
            image: imgUrl
        });

        if (uploadNewProfileImg) {
            return res.status(201).json({
                message: "Profilbild wurde erfolgreich hochgeladen."
            });
        }

        throw new Error("Profilbild konnte nicht gespeichert werden.");

    } catch (error) {
        console.error("Fehler beim Hochladen des Profilbilds:", error);

        return res.status(500).json({
            message: "Beim Hochladen des Profilbilds ist ein Fehler aufgetreten."
        });
    }
};
const getProfileImage = async (req, res) => {
    try {
        const cid = req.userId;

        let img = await ProfileImg.findOne({
            where: {
                cid: cid
            },
            attributes: ["image"],
            raw: true
        })
        if (!img) {
            img = process.env.PROFILEIMG;
            return res.status(200).json({
                profileImg: img
            })
        }
        return res.status(200).json({
            profileImg: img
        })
    } catch (error) {
        console.error("error getting ProfileImage", error);
        return res.status(400).json({
            message: "Error gettig Profile img"
        })
    }
}

module.exports = {
    getProfilData,
    getDashBoard,
    getOrdersPagination,
    getOrderDetails,
    profileUpload,
    getNewsletterInfos,
    updateNewsletter,
    getAddresses,
    addressUpdate,
    addAddress,
    deleteAddress,
    addToWishlist,
    isOnWishlist,
    deleteFromWishlist,
    getProfileWishlist,
    uploadProfileImg,
    getProfileImage
} 