const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port =8080;
const path = require("path");
const Listing = require("./models/listing.js");

 const ejsMate = require('ejs-mate');
const methodOverride = require("method-override");
app.engine('ejs', ejsMate);
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));


app.use(express.urlencoded({extended:true}));

app.use(methodOverride("_method"));




app.use(express.static(path.join(__dirname,"/public")));
const MONGO_URL ="mongodb://127.0.0.1:27017/wanderlust"
main().then(()=>{
    console.log("connection build successfully");
}).catch(err=>{
console.log(err);
})
async function main(){
    mongoose.connect(MONGO_URL)
}

app.get("/",(req,res)=>{
    res.send("this is route")
})

// 1) index route
app.get("/listings",async(req,res)=>{
    let allListings = await Listing.find({});
    res.render("listings/index.ejs",{allListings}); 
})


// 3) new route
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs");
})

// 2) show route
app.get("/listings/:id",async(req,res)=>{
    let {id}= req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs",{listing});
})
// create route
app.post("/listings",async(req,res)=>{
    let newListing=new  Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
})
// edit route
app.get("/listings/:id/edit",async(req,res)=>{
    let {id}= req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs",{listing});
})
// update route
app.put("/listings/:id",async(req,res)=>{
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect(`/listings/${id}`);
})

app.delete("/listings/:id/delete",async (req,res)=>{
    let{id}=req.params;
let deletedListing =await Listing.findByIdAndDelete(id);
console.log(deletedListing);
res.redirect("/listings");
})
// DELETE ROUTE


/*app.get("/testListing",async(req,res)=>{
    let sampleListing = new Listing({
        title:"this is my villa",
        description:"this is very big and cheep",
        location:"sitapur,jaipur",
        country:"India",
        price:3000
    });
    await sampleListing.save();
    console.log("sample was saved");
    res.send("Successful testing");
})
    */
app.listen(port,()=>{
    console.log(`server is started successfully on port${port}`);
});
