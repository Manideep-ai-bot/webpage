const express=require('express');
const jwt=require('jsonwebtoken');
const key="MySecretKey";
const port=5000;
const dbuser={
    "username":"cse123",
    "password":"cvr123"
};
app.post("/",function(req,res){
var u=req.query.username;
var p=req.query.password;
if(u==dbuser.username&&p==dbuser.password){
    jwt.sign(dbuser,key,function(err,token){
   res.json({token:token});
   });
}
else{
    res.send('Invalid credentials');
    res.end();
}
});
app.listen(port,function(){
    console.log("server started:"+port);
});

