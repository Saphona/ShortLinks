import clientPromise from "@/lib/mongodb"

export async function POST(request) {
   
    const body = await request.json()
    const client = await clientPromise
    const db=client.db("shortylink")
    const collection = db.collection("url")

   const doc = await collection.findOne({shorturl:body.shorturl})
   if(doc){
    console.log(JSON.stringify(body.url)) 
    return Response.json({success:false, error:true,message:'url already exists'})
   
   }


   const result = await collection.insertOne({
      url: body.url,
      shorturl:body.shorturl
    })

  return Response.json({success:true, error:false,message:'url created'})
}