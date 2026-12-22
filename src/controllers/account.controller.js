const accountModel = require("../model/account.model");


async function createAccountController(req, res) {
    const userId = req.user._id;

    const account = await accountModel.create({
        user: userId
        
    });

    res.status(201).json({
        message: "Account created successfully",
        account
    });
};



module.exports = { createAccountController };