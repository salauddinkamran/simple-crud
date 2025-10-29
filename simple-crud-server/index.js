const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion } = require("mongodb");
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// name: simpleDBUser
// passowrd: cDoMqTJNuNrjDI5l
const uri =
  "mongodb+srv://simpleDBUser:cDoMqTJNuNrjDI5l@cluster0.fvvkm3z.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get("/", (req, res) => {
  res.send("Sinple crud server is running");
});

async function run() {
  try {
    await client.connect();

    const usersDB = client.db('usersDB')
    const usersCollection = usersDB.collection("users")

    // add database related apis here
    app.post('/users', async (req, res) => {
      const newUsers = req.body;
      const result = await usersCollection.insertOne(newUsers)
      res.send(result);
    })

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Simple crud server is running on port ${port}`);
});
