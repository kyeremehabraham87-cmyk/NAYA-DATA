import { PrismaClient } from "@prisma/client";
const prisma=new PrismaClient();
async function main(){
 const products=[
  {name:"MTN Data Bundle – Starter",type:"DATA" as const,network:"MTN" as const,sizeLabel:"Starter bundle",supplierCost:1,retailPrice:1.5,agentPrice:1.3,description:"Sample catalogue item – replace with supplier pricing."},
  {name:"Telecel Data Bundle – Starter",type:"DATA" as const,network:"TELECEL" as const,sizeLabel:"Starter bundle",supplierCost:1,retailPrice:1.5,agentPrice:1.3,description:"Sample catalogue item – replace with supplier pricing."},
  {name:"AirtelTigo Data Bundle – Starter",type:"DATA" as const,network:"AIRTELTIGO" as const,sizeLabel:"Starter bundle",supplierCost:1,retailPrice:1.5,agentPrice:1.3,description:"Sample catalogue item – replace with supplier pricing."},
  {name:"MTN Airtime",type:"AIRTIME" as const,network:"MTN" as const,supplierCost:1,retailPrice:1,agentPrice:1,description:"Airtime top-up."},
  {name:"Telecel Airtime",type:"AIRTIME" as const,network:"TELECEL" as const,supplierCost:1,retailPrice:1,agentPrice:1,description:"Airtime top-up."},
  {name:"AirtelTigo Airtime",type:"AIRTIME" as const,network:"AIRTELTIGO" as const,supplierCost:1,retailPrice:1,agentPrice:1,description:"Airtime top-up."},
  {name:"WASSCE Results Checker Voucher",type:"WASSCE" as const,supplierCost:1,retailPrice:1,agentPrice:1,description:"Sample item – confirm voucher type and supplier pricing."},
  {name:"BECE Results Checker Voucher",type:"BECE" as const,supplierCost:1,retailPrice:1,agentPrice:1,description:"Sample item – confirm voucher type and supplier pricing."}
 ];
 for(const p of products) await prisma.product.upsert({where:{id:"seed-"+p.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")},update:{},create:{id:"seed-"+p.name.toLowerCase().replace(/[^a-z0-9]+/g,"-"),...p}});
}
main().finally(()=>prisma.$disconnect());