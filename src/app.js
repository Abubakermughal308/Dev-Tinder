const express = require('express');
const app = express();
// const {AuthAdmin} = require("./middlewares/auth");
const database = require("./config/database");
const User = require("./models/user");

app.post("/userRegister" , async (req , res) =>{
  const user = new User({ 
    firstName : "MUGHAL" ,
    lastName : "Mughal" ,
    email : "abubakermughal@gmail.com",
    password : "Abubakar123" ,
    gender : "Male" ,
    dateOfBirth : new Date("2005-08-04") ,
  })
  try{
  user.save();
  res.send("User saved successfully");
  console.log("User saved successfully");
  }catch(err){
    console.log(err.message);
    console.log("User save failed");
  }
})


database().then(()=>{
  console.log("Database connected successfully");
  app.listen(4000 , ()=>{
    console.log('Server is running on port 4000');
} );
}).catch((err)=>{
  console.log(err);
  console.log("Database connection failed");
});



















// // app.use("/", (req, res)=>{
// // //     res.send("Hello World");
// // // });


// // app.use("/api" , (req , res )=>{
// //   res.send("Hello from API");
// // })

// // app.use("/api" , 
// //   (req , res , next)=>{
// //     console.log("Hello from API");
// //     next();
// //     res.send("Hello from API");
// //   },
// //   (req , res )=>{
// //     console.log("Hello from API 2");
// //     res.send("Hello from API 2");
// //   }
// // )

// app.use("/admin" , AuthAdmin );
// app.get("/admin/getUsers" , (req , res)=>{
//   try{
//     throw new Error("Something went wrong");
//     res.send("Hello from Admin");

//   }
//   catch(err){
//     res.status(500).send("Internal Server Error catch error");
//   }
// })
// app.get("/admin/delUser" , (req , res)=>{
// res.send("delete user from Admin");
// })



// app.use("/" , (err, req , res , next)=>{
//   console.log(err);
  
//   if(err){
//     res.status(500).send("Internal Server Error");
//   }
// });