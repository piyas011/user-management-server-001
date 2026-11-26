import express from "express";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT;

const users = [
  {
    name: "Rahim",
    email: "rahim@gmail.com",
    age: 25,
    city: "Dhaka",
  },
  {
    name: "Karim",
    email: "karim@gmail.com",
    age: 28,
    city: "Chittagong",
  },
  {
    name: "Sakib",
    email: "sakib@gmail.com",
    age: 22,
    city: "Netrokona",
  },
  {
    name: "Hasan",
    email: "hasan@gmail.com",
    age: 30,
    city: "Sylhet",
  },
  {
    name: "Nayeem",
    email: "nayeem@gmail.com",
    age: 24,
    city: "Mymensingh",
  },
];

app.get("/", (req, res) => {
  res.send({ massage: `server is running on port ${PORT}` });
});

app.get("/users", (req, res) => {
  res.send(users);
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
