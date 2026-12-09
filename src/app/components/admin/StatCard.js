import { TrendingUp } from "lucide-react";

export default function StatCard({ title, value, change, icon: Icon, color, description }) {
    return (
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900">{value}</h3>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
                    <Icon size={23} />
                </div>
            </div>
            <div className="mt-5 flex items-center gap-2">
                <span className="flex items-center gap-1 text-xs font-bold text-green-600">
                    <TrendingUp size={14} />
                    {change}
                </span>
                <span className="text-xs text-gray-400">
                    {description}
                </span>
            </div>
        </div>
    );
}