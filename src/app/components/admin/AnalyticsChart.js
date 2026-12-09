"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, } from "recharts";

const data = [
    { montn: "Jan", tools: 40 },
    { month: "Feb", tools: 65 },
    { month: "Mar", tools: 55 },
    { month: "Apr", tools: 90 },
    { month: "May", tools: 75 },
    { month: "Jun", tools: 120 },
    { month: "Jul", tools: 105 },
    { month: "Aug", tools: 145 },
    { month: "Sep", tools: 130 },
    { month: "Oct", tools: 170 },
    { month: "Nov", tools: 190 },
    { month: "Dec", tools: 220 },
];

export default function AnalyticsChart() {
    return (
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-6 flex flex-wrap items-center  justify-between gap-3">
                <div>
                    <h3 className="font-bold text-gray-900">
                        AI Tools Growth
                    </h3>
                    <p className="mt-1 text-xs text-gray-400">
                        New tools added throughout the year
                    </p>
                </div>
                <span className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600">
                    This Year
                </span>
            </div>
            <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="toolGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.25} />
                                <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 1 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 11 }} />
                        <Tooltip />
                        <Area type="monotone" dataKey="tools" stroke="#8B5CF6" strokeWidth={3} fill="url(#toolGradient)"></Area>
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
