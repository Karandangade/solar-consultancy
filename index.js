require("dotenv").config()

var express = require("express");
var bodyparser = require("body-parser");
var session = require("express-session");
var upload = require("express-fileupload");
var exe = require("./connection")


var app = express();

/* ROUTES */
var admin_route = require("./routes/admin_route");
var user_route = require("./routes/user_route");

/* BODY PARSER */
app.use(bodyparser.urlencoded({ extended: true }));
app.use(bodyparser.json());

/* SESSION */
app.use(session({
    secret: "asdfghjklasdfasdf",
    resave: true,
    saveUninitialized: true
}));

/* FILE UPLOAD */
app.use(upload());

/* STATIC FILES (VERY IMPORTANT FOR LOGO, CSS, JS) */
app.use(express.static("public"));

// Fetch and make company settings available to all routes and views
app.use(async (req, res, next) => {
    const company_logo = await exe("SELECT * FROM company_logo LIMIT 1");
    const admin = await exe("SELECT * FROM admin");
    const contact = await exe(`SELECT * FROM contact LIMIT 1`);
    res.locals.company_logo = company_logo[0] || {}; // Make it available in EJS
    res.locals.admin = admin || {}; // Make it available in EJS
    res.locals.contact = contact[0] || {}; // Make it available in EJS

    next();
});


/* ROUTE USE */
app.use("/admin", admin_route);
app.use("/", user_route);

/* SERVER */
app.listen(process.env.PORT, function () {
    console.log("Server running on http://localhost:1000");
});
