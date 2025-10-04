const express = require("express")
const database = require("./db")
const bodyParser = require('body-parser');
const userRoute = require("./routes/userRoute")
const productRoute = require("./routes/productRoute")
const cors = require('cors');//Farklı kaynaklardan gelen isteklere izin veren bir middleware’dir. Bu, tarayıcıların farklı alan adlarından gelen isteklere izin vermesini sağlar 


const app = express();
database();
app.use(cors());

app.use(bodyParser.json());

app.use("/user",userRoute)
app.use('/product', productRoute);

app.listen(5001,()=>{
    console.log("App Started")
})