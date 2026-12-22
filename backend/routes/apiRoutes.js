
const authController = require("../controllers/authController")
const stripeController = require("../controllers/stripeController");
const fetchData = require("../controllers/dataFetchControllers");
const emailSevices = require("../controllers/emailService");
const express = require("express")
const voucherFounder = require("../controllers/voucherController");
const router = express.Router();
const profileData = require("../controllers/profileData");
const upload = require("../multer/upload");

router.get('/content/:whichContent', fetchData.getContent);
router.get('/content/:whichContent/:id', fetchData.getContent);
router.post('/create-checkout-session', express.json(), stripeController.createCheckoutSession);
router.post('/webhook', express.raw({ type: 'application/json' }), stripeController.handleWebhook);
router.post("/contact", express.json(), emailSevices.sendContactMail);
router.post("/voucherFinder", express.json(), voucherFounder.voucherLinkHandler);
router.post("/voucherCart", express.json(), voucherFounder.voucherCart);
router.post("/voucherApply", express.json(), voucherFounder.voucherApply);
router.post("/searchItem", express.json(), fetchData.searchItem);
router.post("/register", express.json(), authController.register);
router.post("/login", express.json(), authController.login);
router.post("/verify", express.json(), authController.verifyToken);
router.get("/profile/profile", authController.verifyToken, profileData.getProfilData);
router.get("/profile/dashboard", authController.verifyToken, profileData.getDashBoard);
router.get("/profile/profileOrders", authController.verifyToken, profileData.getOrdersPagination);
router.get("/profile/orderDetails", authController.verifyToken, profileData.getOrderDetails);
router.post("/profile/update", express.json(), authController.verifyToken, profileData.profileUpload);
router.post("/profile/changePassword", express.json(), authController.verifyToken, authController.changePassword);
router.get("/profile/newsletterInfo", authController.verifyToken, profileData.getNewsletterInfos);
router.post("/profile/updateNewsletter", express.json(), authController.verifyToken, profileData.updateNewsletter);
router.get("/profile/adresses", authController.verifyToken, profileData.getAddresses);
router.put("/profile/adressesUpdate", express.json(), authController.verifyToken, profileData.addressUpdate);
router.post("/profile/addNewAddress", express.json(), authController.verifyToken, profileData.addAddress);
router.delete("/profile/deleteAddress",
    authController.verifyToken,
    profileData.deleteAddress
);
router.delete("/shop/deleteWishlist", authController.verifyToken, profileData.deleteFromWishlist);
router.post("/shop/addtowishlist", express.json(), authController.verifyToken, profileData.addToWishlist);
router.get("/shop/isonwhishlist", express.json(), authController.verifyToken, profileData.isOnWishlist);
router.get("/profile/wishlistdata", express.json(), authController.verifyToken, profileData.getProfileWishlist);
router.post("/profile/profilePicture", authController.verifyToken, (req, res) => {
    upload.single("image")(req, res, function (err) {
        if (err) return res.status(400).json({ error: err.message });
        profileData.uploadProfileImg(req, res)
    })
})
router.post("/newsletterReg", express.json(), emailSevices.newsletterReg);
router.post("/forgottenPassword", express.json(), authController.passwordForgotten);
router.get("/profile/profileImg", express.json(), authController.verifyToken, profileData.getProfileImage);
router.post("/reset-password", express.json(),authController.passwordForgottenReset);
module.exports = router;