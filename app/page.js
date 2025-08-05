import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
   <main className="bg-purple-50">
    <section className="grid grid-cols-2 h-[50vh]">
      <div className="flex flex-col  gap-4 items-center justify-center" >
        <p className="text-2xl font-serif ">
        The best url shortner in the market</p>
        <p>
        we are straight to the point. ====</p>
        <div className="flex gap-4">
         <div className='flex gap-3 text-neutral-100 px-4 py-1 bg-purple-500 rounded-lg '>
             <Link href="/generate"> <button>Try Now</button></Link></div>
             <div className='flex gap-3 text-neutral-100 px-4 py-1 bg-purple-500  rounded-lg'>
             <Link href="/github"> <button>GitHub</button></Link>
             </div>
             </div>
      </div>
      <div className="bg-red-500 justify-start relative">
        <Image src="/10144975.jpg" fill={true} ></Image>
      </div>
    </section>
   </main>
  );
}
