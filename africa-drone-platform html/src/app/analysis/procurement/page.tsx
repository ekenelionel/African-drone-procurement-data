import BarMetricChart from "@/components/charts/BarMetricChart";
import {byField} from "@/lib/analytics";

export default function Page(){
  const data = byField("yearOfPurchased");
  return (
    <main className="p-8">
      <h1 className="text-5xl mb-6">PROCUREMENT OVER TIME</h1>
      <BarMetricChart data={data}/>
    </main>
  );
}
