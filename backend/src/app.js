// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.set('trust proxy', true);

// app.use(cors());
// app.use(express.json());

// const detectRoutes = require("./routes/detect.routes");

// app.use("/api", detectRoutes);

// module.exports = app;
// app.get("/", (req, res) => {
//     res.send("API is running");
// });



const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.set("trust proxy", true);

app.use(cors());
app.use(express.json());

// ====================
// MONGODB
// ====================

mongoose.connect(
    "mongodb://127.0.0.1:27017/wafdb"
)
.then(() => {

    console.log(
        "✅ MongoDB Connected"
    );

})
.catch(err => {

    console.error(
        "❌ MongoDB Error:",
        err
    );

});

// ====================
// ROUTES
// ====================

const detectRoutes =
require("./routes/detect.routes");

app.use(
    "/api",
    detectRoutes
);

app.get(
    "/",
    (req, res) => {

        res.send(
            "API is running"
        );

    }
);

module.exports = app;