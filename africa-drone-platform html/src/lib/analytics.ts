import data from "@/data/drone_procurement_data.json";

export const byField=(field:string)=>{
  const map:any={};
  data.forEach((d:any)=>{
    map[d[field]]=(map[d[field]]||0)+d.quantity;
  });
  return Object.entries(map).map(([name,value])=>({
    name,value
  }));
};
