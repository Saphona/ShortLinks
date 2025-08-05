import clientPromise from "@/lib/mongodb";



export default async function handler(req, res) {
  if (req.method === 'POST') {

    const {url}=req.body;
    const client= await clientPromise;
    const db = client.db("shortylink");
    const collection=db.collection("url");

    const doc= await collection.findOne({url});

    if(doc){
        res.status(200).json({ shorturl: doc.shorturl });
    }
  } else {
    res.status(404).json({ message: "Short link not found for the given URL" });
  }
}
