const [, , action, ...args] = process.argv;
import fs from "fs/promises";

const data = await fs.readFile("./users.json", "utf-8");
let parsedData = JSON.parse(data);
console.log("🚀 ~ parsedData:", parsedData);
// const [,, action, id] = process.argv;
// function getOne(id){
//     console.log(parsedData.find((user)=> user.id === parseInt(id)));
// }

// switch (action) {
//     case 'getone':
//         getOne(id)
//         break;

//     default:
//         break;
// }
// const newUser = {
//   id: 3,
//   Name: "Mona",
// };
// let arr = [];
// if (Array.isArray(parsedData)) parsedData.push(newUser);
// else parsedData = [parsedData, newUser];
// console.log("🚀 ~ parsedData:", parsedData);

// await fs.writeFile("./users.json", JSON.stringify(parsedData, null, 2));

switch (action) {
  case "add":
  parsedData.push({ id: Date.now(), Name: args[0] });
  await fs.writeFile("./users.json", JSON.stringify(parsedData, null, 2));
  break;

case "remove":
  const i = parsedData.findIndex(u => u.id === +args[0]);
  if (i < 0) return console.log("User not found");
  parsedData.splice(i, 1);
  await fs.writeFile("./users.json", JSON.stringify(parsedData, null, 2));
  break;

 case "getall":
  console.log("All users:");
  parsedData.forEach(user => {
    console.log(`ID: ${user.id} | Name: ${user.Name}`);
  });
  break;

  case "getone":
  const id = parseInt(args[0]);
  const user = parsedData.find(u => u.id === id);

  if (!user) {
    console.log("user not found.");
    break;
  }

  console.log(`User Found: ID: ${user.id} | Name: ${user.Name}`);
  break;

 case "edit":
  const [editId, newName] = args;
  const u = parsedData.find(u => u.id === +editId);

  if (!u) return console.log("User not found");

  u.Name = newName;
  await fs.writeFile("./users.json", JSON.stringify(parsedData, null, 2));
  break;

    default:
        break;
}

// add name -> unique id 
// remove id 
// edit id www