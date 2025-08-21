import {connect, getDB} from "./config.js"

async function seed() {
    let users = [
        { id: 1, name: 'Ana', email: 'ana@example.com', createdAt: new Date() },
        { id: 2, name: 'Luis', email: 'luis@example.com', createdAt:new Date() }
      ];

    await connect()
    await getDB().collection("usuarios").deleteMany();
    await getDB().collection("usuarios").insertMany(users);

    console.log("Dataset creado");
    process.exit()
}

seed()