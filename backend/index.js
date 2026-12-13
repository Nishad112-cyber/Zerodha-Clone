require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const bodyParser = require("body-parser");
const cors= require("cors");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UserModel } = require("./models/UserModel");

const authMiddleware = require("./middleware/authMiddleware");
const cookieParser = require("cookie-parser");

const { HoldingSchema } = require("./schemas/holdingSchema");
const { HoldingModel } = require("./models/HoldingModel");

const { PositionSchema } = require("./schemas/PositionSchema");
const { PositionModel } = require("./models/PositionModel");

const { OrderSchema } = require("./schemas/OrderSchema");
const { OrderModel } = require("./models/OrderModel");


const PORT = process.env.PORT || 3000;
const URL = process.env.MONG_URL;


const app = express();

  app.use(cors({
      origin: [
          "http://localhost:5173",
          "http://localhost:5174",
          "https://zerodha-clone-5-jddr.onrender.com",
          "https://zerodha-clone-6-0ivl.onrender.com"
          

       ],
       credentials: true
  }));

app.use(bodyParser.json());
app.use(cookieParser());

app.get("/addHoldings", async(req,res) =>{
    let tepmHoldings= [
  {
    name: "BHARTIARTL",
    qty: 2,
    avg: 538.05,
    price: 541.15,
    net: "+0.58%",
    day: "+2.99%",
  },
  {
    name: "HDFCBANK",
    qty: 2,
    avg: 1383.4,
    price: 1522.35,
    net: "+10.04%",
    day: "+0.11%",
  },
  {
    name: "HINDUNILVR",
    qty: 1,
    avg: 2335.85,
    price: 2417.4,
    net: "+3.49%",
    day: "+0.21%",
  },
  {
    name: "INFY",
    qty: 1,
    avg: 1350.5,
    price: 1555.45,
    net: "+15.18%",
    day: "-1.60%",
    isLoss: true,
  },
  {
    name: "ITC",
    qty: 5,
    avg: 202.0,
    price: 207.9,
    net: "+2.92%",
    day: "+0.80%",
  },
  {
    name: "KPITTECH",
    qty: 5,
    avg: 250.3,
    price: 266.45,
    net: "+6.45%",
    day: "+3.54%",
  },
  {
    name: "M&M",
    qty: 2,
    avg: 809.9,
    price: 779.8,
    net: "-3.72%",
    day: "-0.01%",
    isLoss: true,
  },
  {
    name: "RELIANCE",
    qty: 1,
    avg: 2193.7,
    price: 2112.4,
    net: "-3.71%",
    day: "+1.44%",
  },
  {
    name: "SBIN",
    qty: 4,
    avg: 324.35,
    price: 430.2,
    net: "+32.63%",
    day: "-0.34%",
    isLoss: true,
  },
  {
    name: "SGBMAY29",
    qty: 2,
    avg: 4727.0,
    price: 4719.0,
    net: "-0.17%",
    day: "+0.15%",
  },
  {
    name: "TATAPOWER",
    qty: 5,
    avg: 104.2,
    price: 124.15,
    net: "+19.15%",
    day: "-0.24%",
    isLoss: true,
  },
  {
    name: "TCS",
    qty: 1,
    avg: 3041.7,
    price: 3194.8,
    net: "+5.03%",
    day: "-0.25%",
    isLoss: true,
  },
  {
    name: "WIPRO",
    qty: 4,
    avg: 489.3,
    price: 577.75,
    net: "+18.08%",
    day: "+0.32%",
  },
];

await HoldingModel.insertMany(tepmHoldings);
res.send("Holdings added successfully");


});

app.get("/addPositions", async(req,res) =>{
    let tepmPositions= [
  {
    product: "CNC",
    name: "EVEREADY",
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: "+0.58%",
    day: "-1.24%",
    isLoss: true,
  },
  {
    product: "CNC",
    name: "JUBLFOOD",
    qty: 1,
    avg: 3124.75,
    price: 3082.65,
    net: "+10.04%",
    day: "-1.35%",
    isLoss: true,
  },
];
  

await PositionModel.insertMany(tepmPositions);
res.send("Positions added successfully");


});

app.get("/addOrders", async(req,res) =>{
    let tepmOrders= [
  {
    name: "INFY",
    price: 1555.45,
    percent: "-1.60%",
    isDown: true,
  },
  {
    name: "ONGC",
    price: 116.8,
    percent: "-0.09%",
    isDown: true,
  },
  {
    name: "TCS",
    price: 3194.8,
    percent: "-0.25%",
    isDown: true,
  },
  {
    name: "KPITTECH",
    price: 266.45,
    percent: "3.54%",
    isDown: false,
  },
  {
    name: "QUICKHEAL",
    price: 308.55,
    percent: "-0.15%",
    isDown: true,
  },
  {
    name: "WIPRO",
    price: 577.75,
    percent: "0.32%",
    isDown: false,
  },
  {
    name: "M&M",
    price: 779.8,
    percent: "-0.01%",
    isDown: true,
  },
  {
    name: "RELIANCE",
    price: 2112.4,
    percent: "1.44%",
    isDown: false,
  },
  {
    name: "HUL",
    price: 512.4,
    percent: "1.04%",
    isDown: false,
  },
];


await OrderModel.insertMany(tepmOrders);
res.send("Orders added successfully");
});


app.post("/newOrder",authMiddleware, async (req, res) => {
    try {
        const qty = Number(req.body.qty);
        const price = Number(req.body.price);

        if (!Number.isFinite(qty) || qty <= 0 ||
            !Number.isFinite(price) || price < 0) {
            return res.status(400).json({
                message: "Invalid quantity or price"
            });
        }

        let existingStock = await HoldingModel.findOne({
            name: req.body.name,
            userId: req.userId
        });

        // SELL quantity validation
        if (req.body.mode === "SELL") {
            if (!existingStock || existingStock.qty < qty) {
                return res.status(400).json({
                    message: "Insufficient stock quantity"
                });
            }

            existingStock.qty -= qty;
            existingStock.price = price;

            if (existingStock.qty === 0) {
                await HoldingModel.deleteOne({
                    name: req.body.name,
                    userId: req.userId
                    
                });
            } else {
                await existingStock.save();
            }
        }

        // BUY logic
        else if (req.body.mode === "BUY") {
            if (existingStock) {
                let totalQty = existingStock.qty + qty;

                existingStock.avg =
                    ((existingStock.avg * existingStock.qty) +
                    (price * qty)) / totalQty;

                existingStock.qty = totalQty;
                existingStock.price = price;

                await existingStock.save();

            } else {
                let newHolding = new HoldingModel({
                    name: req.body.name,
                    qty: qty,
                    avg: price,
                    price: price,
                    net: "0%",
                    day: "0%",
                    isLoss: false,
                    userId: req.userId
                });

                await newHolding.save();
            }
        } else {
            return res.status(400).json({
                message: "Invalid order mode"
            });
        }
           

// Update Positions after BUY
if (req.body.mode === "BUY") {
    let existingPosition = await PositionModel.findOne({
        name: req.body.name,
         userId: req.userId
    });

    if (existingPosition) {
        let totalQty = existingPosition.qty + qty;

        existingPosition.avg =
            ((existingPosition.avg * existingPosition.qty) +
            (price * qty)) / totalQty;

        existingPosition.qty = totalQty;
        existingPosition.price = price;

        await existingPosition.save();

    } else {
        let newPosition = new PositionModel({
            product: "CNC",
            name: req.body.name,
            qty: qty,
            avg: price,
            price: price,
            net: "0%",
            day: "0%",
            isLoss: false,
            userId: req.userId
        });

        await newPosition.save();
    }
}

        // Save order after successful holding update
        let newOrder = new OrderModel({
            name: req.body.name,
            qty: qty,
            price: price,
            mode: req.body.mode,
            userId: req.userId
        });

        await newOrder.save();

        res.status(201).json({
            message: "New order saved successfully",
            order: newOrder
        });

    } catch (err) {
        res.status(500).json({
            message: "Error saving order",
            error: err.message
        });
    }
});





mongoose.connect(URL)



.then(() => {

      

    console.log("MongoDB Connected");


app.post("/signup", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const existingUser = await UserModel.findOne({
            $or: [{ username }, { email }]
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Username or email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new UserModel({
            username,
            email,
            password: hashedPassword
        });

        await newUser.save();
        

        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: "Signup failed",
            error: err.message
        });
    }
});

app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );


            res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000
    });

        res.status(200).json({
            message: "Login successful",
            username: user.username
        });

    } catch (err) {
        res.status(500).json({
            message: "Login failed",
            error: err.message
        });
    }
});

app.get("/profile", authMiddleware, async (req, res) => {
    try {
        const user = await UserModel.findById(req.userId).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);

    } catch (err) {
        res.status(500).json({
            message: "Error fetching profile"
        });
    }
});

   app.post("/logout", (req, res) => {
     res.clearCookie("token", {
         httpOnly: true,
         secure: false,
         sameSite: "lax"
     });

     res.status(200).json({
         message: "Logout successful"
     });
 });


    app.listen(PORT, () => {
        console.log("Server start ho gaya");
    });
})
.catch((err) => {
    console.log("MongoDB Connection Error:", err);
});


app.get("/allHoldings",authMiddleware, async(req,res) =>{
    let allHoldings= await  HoldingModel.find({
        userId: req.userId
    });
    res.json(allHoldings);
});

app.get("/allPositions",authMiddleware, async(req,res) =>{
    let allPositions= await PositionModel.find({
        userId: req.userId
    });
    res.json(allPositions);
});

app.get("/allOrders",authMiddleware, async (req, res) => {
    let allOrders = await OrderModel.find({
        userId: req.userId
    });
    res.json(allOrders);
});

