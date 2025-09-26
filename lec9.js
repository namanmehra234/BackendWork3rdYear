
const express = require('express');
const app = express();

 
app.get('/', (req, res) => {
//res.send('Server is running!');
});

app.post("/user", (req, res) => {
const{name,age}=req.body;

res.json({
receivedname:name,
receivedage:age

FileSystem.readfile("./userdata.json" , "utf-8" , function(err,data)){
    if (data && data.length>0){
        allUser = JSON.parse(data);

    }
    allUser.push(user);
   
}
 FileSystem.writeFile("userdata.json" , JSON.stringify(allUser), functio (err){
    
 })
 if(err) return res.send(err);
  });

});
// let name = req.body.name;
// let password=req.body.password;
// res.json({
//     name:name,
//     password:password
// })

app.listen(3000, function() {
      console.log('Server start')

});