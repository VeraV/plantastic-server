const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/User.model");
const ShoppingListModel = require("../models/ShoppingList.model");
const { isAuthenticated } = require("../middleware/jwt.middleware");
const { tokenSecret } = require("../config/env");
const {
  validateUser,
  isNonEmptyString,
} = require("../services/validation.service");

router.post("/signup", async (req, res) => {
  /*C*/ const { email, password, name } = req.body ?? {};

  /********** validations ********/

  const validationError = validateUser({ email, password, name });
  if (validationError) {
    res.status(400).json({ errorMessage: validationError });
    return;
  }

  try {
    /*M*/ const foundUser = await UserModel.findOne({ email });
    /*S*/ if (foundUser) {
      /*C*/ res.status(400).json({
        errorMessage: "User already exists.",
      });
      return;
    }

    /*S*/ const salt = bcrypt.genSaltSync(12);
    /*S*/ const hashedPassword = bcrypt.hashSync(password, salt);

    /*M*/ const newUser = await UserModel.create({
      name,
      email,
      password: hashedPassword,
    });
    /*S*/ //when the User created a new Shopping List (isTotal = true) automaticaly created too
    /*S-rule that we need to create it here, M-request to DB*/ const newShoppingList =
      await ShoppingListModel.create({
        userId: newUser._id,
        items: [],
        isTotal: true,
      });
    /*C*/ res.status(201).json({
      name: newUser.name,
      email: newUser.email,
      _id: newUser._id,
      totalShoppingListId: newShoppingList._id,
    });
  } catch (error) {
    /*C*/ console.log(error);
    /*C*/ res.status(500).json({ errorMessage: "Internal Server Error" });
  }
});

router.post("/login", async (req, res) => {
  /*C*/ const { email, password } = req.body ?? {};

  if (!isNonEmptyString(email) || !isNonEmptyString(password)) {
    res.status(400).json({ errorMessage: "Provide email and password." });
    return;
  }

  try {
    /*M*/ const foundUser = await UserModel.findOne({ email });

    /*S*/ if (!foundUser) {
      /*C*/ res
        .status(401)
        .json({ errorMessage: "Unable to authenticate the user." });
      return;
    }

    /*S*/ const isPasswordCorrect = bcrypt.compareSync(
      password,
      foundUser.password,
    );
    /*S*/ if (!isPasswordCorrect) {
      /*C*/ res
        .status(401)
        .json({ errorMessage: "Unable to authenticate the user." });
      return;
    }

    // Create an object that will be set as the token payload
    /*S*/ const payload = {
      _id: foundUser._id,
      email: foundUser.email,
      name: foundUser.name,
    };

    // Create and sign the token
    /*S*/ const authToken = jwt.sign(payload, tokenSecret, {
      algorithm: "HS256",
      expiresIn: "6h",
    });

    // Send the token as the response
    /*C*/ res.status(200).json({ authToken });
  } catch (error) {
    console.log(error);
    /*C*/ res.status(500).json({ errorMessage: "Internal Server Error" });
  }
});

router.get("/verify", /*MW*/ isAuthenticated, async (req, res) => {
  // If JWT token is valid the payload gets decoded by the
  // isAuthenticated middleware and made available on `req.payload`
  /*C*/ res.status(200).json(req.payload);
});

module.exports = router;
