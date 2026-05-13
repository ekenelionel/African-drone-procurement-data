"use client";
import {BarChart,Bar,XAxis,Tooltip,ResponsiveContainer} from "recharts";

export default function BarMetricChart({data}:any){
  return (
    <div className="h-96">
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="name"/>
          <Tooltip/>
          <Bar dataKey="value"/>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
