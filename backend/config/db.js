import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://preetidutta:db1234@cluster0.ees1m0f.mongodb.net/food-del"
    )
    .then(() => console.log("MongoDB Connected"));
};

// add your mongoDB connection string above.
// Do not use '@' symbol in your databse user's password else it will show an error.
