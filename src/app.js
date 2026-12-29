const express = require("express");
const app = express();
const { origin } = require("./config/env");

// ℹ️ Responsible for the messages you see in the terminal as requests are coming in
const logger = require("morgan");

// ℹ️ Needed when we deal with cookies (we will when dealing with authentication)
const cookieParser = require("cookie-parser");

const cors = require("cors");

const recipeRoutes = require("./routes/recipe.routes");
const planRoutes = require("./routes/plan.routes");
const shoppingListRoutes = require("./routes/shoppinglist.routes");
const indexRoutes = require("./routes/index.routes");
const authRoutes = require("./routes/auth.routes");

app.set("trust proxy", 1);

app.use(
  cors({
    origin: [origin],
  }),
);

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use("/api/recipes", recipeRoutes);
app.use("/api/plans", planRoutes);
app.use("/api/shopping-list", shoppingListRoutes);
app.use("/api", indexRoutes);
app.use("/auth", authRoutes);

require("./error-handling")(app);

module.exports = app;
