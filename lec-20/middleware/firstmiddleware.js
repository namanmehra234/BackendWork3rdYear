function m1(req,res,next){
    console.log("running middlware1....")
    req.userId="4"
    next()
}
function m2(req,res,next){
    console.log("middleware 2 is running...")
    console.log(req.userId)
    req.isAdmin=true;
    next()
}
module.exports.m1=m1;
module.exports.m2=m2;
//middlware will run in the order it is called