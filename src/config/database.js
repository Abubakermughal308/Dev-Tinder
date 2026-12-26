const mongoose = require("mongoose");
const database = async() => {
    await mongoose.connect("mongodb+srv://abubakermughal7890_db_user:Abubakar123@namastydev.sneeowa.mongodb.net/devTinder")


}

module.exports = database;