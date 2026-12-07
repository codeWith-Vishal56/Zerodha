require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;

app.use(
  cors({
    origin: [
      "https://zerodha-dashboard-virid-nine.vercel.app/",
      "https://zerodha-three-indol.vercel.app",
      "https://zerodha-pale-gilt.vercel.app",
    ],
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 8080;

const Holding = require("./Model/holdings");
const Position = require("./Model/positions");
const Orders = require("./Model/Orders");
const User = require("./Model/user");

app.listen(PORT, () => {
  console.log(`app is listening for port ${PORT}`);
});

const mongoose = require("mongoose");
mongoose.connect(process.env.MONGO_URL);

const addData = async () => {
  const res = await Position.deleteMany({});
  console.log(res);
  positions.forEach((position) => {
    const newpositions = new Position(position);
    newpositions.save();
  });
};

// Local Strategy
passport.use(new LocalStrategy(User.authenticate()));

// Serialization
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.set("trust proxy", 1);

// express session

const sessionOptions = {
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URL,
    collectionName: "sessions",
    crypto: {
      secret: process.env.SESSION_SECRET,
    },
  }),
  cookie: {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    secure: true,
    sameSite: "none",
  },
};

app.use(session(sessionOptions));

app.use(passport.initialize());
app.use(passport.session());

const getHoldings = async (req, res) => {
  const holdings = await Holding.find({});
  res.json(holdings);
};

const getPosition = async (req, res) => {
  const positions = await Position.find({});
  res.json(positions);
};

const newOrder = async (req, res) => {
  console.log(req.body);
  res.send("done");
  const newOrder = new Orders({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });
  newOrder.save();
};

const getOrders = async (req, res) => {
  const orders = await Orders.find({});
  res.json(orders);
};

// USer

const signup = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const newUser = new User({
      username,
      email,
    });

    const registeredUser = await User.register(newUser, password);

    req.login(registeredUser, function (err) {
      if (err) {
        return next(err);
      }

      return res.status(201).json({
        message: "User registered successfully",
        user: {
          id: registeredUser._id,
          username: registeredUser.username,
          email: registeredUser.email,
        },
      });
    });
  } catch (err) {
    return res.status(400).json({
      err: err.name,
      errMsg: err.message,
    });
  }
};

const login = (req, res, next) => {
  try {
    passport.authenticate("local", (err, user, info, status) => {
      if (err) {
        console.dir(err);
        return next(err);
      }

      if (!user) {
        console.log("Authentication failed:", info);

        return res.status(401).json({
          success: false,
          errMsg: "Invalid username or password",
        });
      }

      req.login(user, (err) => {
        if (err) {
          return next(err);
        }

        return res.status(200).json({
          success: true,
          message: "Welcome back!",
        });
      });

      console.log(user);
      console.log("after no err");
      console.log("user", user);
      console.log("info", info);
      console.log("statusr", status);
    })(req, res, next);
  } catch (err) {
    console.log("some err", err.mes);
    return res.status(400).json({
      err: err.name,
      errMsg: err.message,
    });
  }
};

const authenticate = (req, res) => {
  if (req.isAuthenticated()) {
    console.log("User", req.user);
    return res.status(200).json({
      authenticated: true,
      user: {
        username: req.user.username,
        email: req.user.email,
      },
    });
  }

  return res.status(401).json({
    authenticated: false,
    errMsg: "User not authenticated",
  });
};

const getOrder = async (req, res) => {
  const { uid } = req.params;
  const order = await Orders.findOne({ name: uid });
  console.log("product", order);
};

app.post("/signup", signup);
app.post("/login", login);
app.get("/auth/status", authenticate);
app.get("/holdings", getHoldings);
app.get("/positions", getPosition);
app.post("/newOrder", newOrder);
app.get("/Orders", getOrders);
app.get("/Order/:uid", getOrder);
