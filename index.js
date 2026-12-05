import express from "express";
import fs, { readFileSync } from "fs";
const app = express();
app.use(express.json());
// /*\/a/  => بديل ل ("/users") فكرة تانية
//   "{/*x}" => بديل ل ("/users") لما اكون عايز اقوله ايا كان الي هيجيلك حطه في الاكس x
// const getData = (req,res,next)=>{
//     let data =""
//     req.on("data",(chunk)=>{
//         data += chunk
//     })
//     req.on("end",()=>{
//         data = JSON.parse(data)
//         req.body = data
//         next()
//     })
// }
// app.get("/users"
//     ,(req,res)=>{
//     console.log(req.body);
//     res.json({msg:"hello"})

// }
// )

//=> taskONE

app.post("/user", (req, res) => {
  const post = req.body;
  const data = fs.readFileSync("./users.json", "utf-8");
  const users = JSON.parse(data);
  for (let key in users) {
    if (users[key].email == post.email) {
      return res.json({ msg: "email already exists" });
    }
  }
  users[post.id] = post;
  fs.writeFileSync("./users.json", JSON.stringify(users, 2, null));
  console.log(users);
  res.json({ msg: "user added successfully" });
});

//=> taskTWO
app.patch("/user/:id", (req, res) => {
  const patch = req.body;
  const id = req.params.id;
  const data = fs.readFileSync("./users.json", "utf-8");
  const users = JSON.parse(data);
  if (!users[id]) {
    return res.json({ msg: "User ID not found." });
  }
  users[id].age = patch.age;
  fs.writeFileSync("./users.json", JSON.stringify(users, null, 2));
  res.json({ msg: "User age updated successfully." });
});

//=> taskTHREE
app.delete("/user{/:id}", (req, res) => {
  const id = req.params.id || req.body.id;
  const data = fs.readFileSync("./users.json", "utf-8");
  const users = JSON.parse(data);
  if (!users[id]) {
    return res.json({ msg: "User ID not found." });
  }
  delete users[id];
  fs.writeFileSync("./users.json", JSON.stringify(users, null, 2));
  res.json({ msg: "User deleted successfully." });
});

//=> taskFOUR
app.get("/user/getByName", (req, res) => {
  const get = req.query.name;
  const data = fs.readFileSync("./users.json", "utf-8");
  const users = JSON.parse(data);
  for (let key in users) {
    if (get == users[key].name) {
      return res.json(users[key]);
    }
  }
});

//=> taskSEX
app.get("/user", (req, res) => {
  const data = fs.readFileSync("./users.json", "utf-8");
  const users = JSON.parse(data);
  res.json(users);
  console.log(users);
});

//=> taskSEVEN
app.get("/user/filter", (req, res) => {
  const get = Number(req.query.minAge);
  const data = fs.readFileSync("./users.json", "utf-8");
  const users = JSON.parse(data);
  const x = {};
  for (let key in users) {
    if (users[key].age >= get) {
      x[key] = users[key];
    }
  }

  if (Object.keys(x).length == 0) {
    res.json({ msg: "no user found" });
  } else {
    return res.json(x);
  }
});

//=> taskEIGHT
app.get("/user/:id", (req, res) => {
  const id = req.params.id;
  const data = fs.readFileSync("./users.json", "utf-8");
  const users = JSON.parse(data);
  if (!users[id]) {
    return res.json({ message: "User not found." });
  }
  res.json(users[id]);
});

app.listen(3000, () => {
  console.log("server is running 👌");
});
