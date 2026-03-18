import Image from "next/image";
import getVenue from "@/libs/getVenue";

export default async function CardDetailPage({params}:{params:Promise<{vid:string}>}){
    const { vid } = await params;
    const venueDetail = await getVenue(vid)

    /*
    const mockCardRepo = new Map()
    mockCardRepo.set("001", {name:"The Bloom Pavilion", image:"/img/bloom.jpg"})
    mockCardRepo.set("002", {name:"Spark Space", image:"/img/sparkspace.jpg"})
    mockCardRepo.set("003", {name:"The Grand Table", image:"/img/grandtable.jpg"})    
    */
   
    return (
        <main className="bg-white min-h-screen p-8 text-slate-900 text-center">
            <h1 className="text-2xl text-center font-medium !p-4">{venueDetail.data.name}</h1>
            
            <div className="flex flex-row !my-5 ">
                <Image 
                    src={venueDetail.data.picture}
                    alt="Product Picture"
                    width={0} height={0} sizes="100vw"
                    className="!mx-4 rounded-lg w-[30%] bg-black object-cover"
                />
                <div className="flex flex-col text-left !mx-5 text-lg text-black">
                    <div>Name: {venueDetail.data.name}</div>
                    <div>Address: {venueDetail.data.address}</div>
                    <div>District: {venueDetail.data.district}</div>
                    <div>Postal Code: {venueDetail.data.postalcode}</div>
                    <div>Tel: {venueDetail.data.tel}</div>
                    <div>Daily Rate: {venueDetail.data.dailyrate}</div>
                </div>
                
            </div>
        </main>
    );
}

/*
export async function generateStaticParams() {
    return [{vid:"001"},{vid:"002"},{vid:"003"}]
}
*/