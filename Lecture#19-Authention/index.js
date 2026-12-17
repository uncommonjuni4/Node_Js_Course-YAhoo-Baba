const express = require('express');
const app = express();
const session = require('express-session');
// const MongoStore = require('connect-mongo').default;
const bcrypt = require('bcrypt');
const mongose = require('mongoose');
const user = require('./model/model.user');

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Database connection
mongose.connect("mongodb://127.0.0.1:27017/user")
    .then(() => {
        console.log("Database Connected Successfully");
    })
    .catch((err) => console.log(err));

// Session setup
app.use(session({
    secret: "JuniWeb",
    resave: false,
    saveUninitialized: false,
    // store: MongoStore.create({ mongoUrl: "mongodb://127.0.0.1:27017/session" }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 }
}));

// Middleware: Sirf login shuda user ko andar jane dega
const checkuserLogin = (req, res, next) => {
    if (req.session.name) {
        next();
    } else {
        res.redirect('/login');
    }
};

// Protected Home Route (Yahan checkuserLogin lagayein)
app.get('/', checkuserLogin, (req, res) => {
    res.render('home', { user: req.session.name });
});

// Register Page
app.get('/registerUser', (req, res) => {
    res.render('register');
});

// Register Form Submit
app.post('/registerUser', async (req, res) => {
    try {
        const { UserName, UserPassword } = req.body;
        const hashPassword = await bcrypt.hash(UserPassword, 10);

        await user.create({
            UserName: UserName,
            UserPassword: hashPassword
        });

        res.redirect("/login");
    } catch (err) {
        res.status(500).send("Registration Error: " + err.message);
    }
});

// Login Page
app.get('/login', (req, res) => {
    // Agar user pehle se login hai to direct home par bhej dein
    if (req.session.name) {
        return res.redirect('/');
    }else{
        res.render('Login', { error: null });

    }
});

// Login Form Submit (Yahan se checkuserLogin hata diya hai)
app.post('/login', async (req, res) => {
    try {
        const { UserName, UserPassword } = req.body;

        const User = await user.findOne({ UserName: UserName });
        if (!User) {
            return res.render('Login', { error: "User not Found" });
        }

        const isMatch = await bcrypt.compare(UserPassword, User.UserPassword);
        if (!isMatch) {
            return res.render('Login', { error: "Invalid Password" });
        }

        // Session mein username save karein aur home par redirect karein
        req.session.name = UserName;
        res.redirect('/');
    } catch (err) {
        res.status(500).send("Login Error: " + err.message);
    }
});

// Logout Route
app.get('/logout', (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).send("Server Error");
        }
        res.redirect('/login');
    });
});

app.listen(3000, () => {
    console.log('Server successfully Run at Port 3000');
});
