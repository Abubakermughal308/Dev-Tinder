const AuthAdmin = (req , res , next)=> {
const authorizedToken = "1234567890";
  const AuthorizedUser = authorizedToken === "1234567890";
  if(!AuthorizedUser) {
    res.status(401).send("Unauthorized");
    return;
  }
  next();
}



module.exports = {
    AuthAdmin
};