
import {
    PlusCircle,
    RefreshCw,
    CheckCircle2,
    Building2,
} from "lucide-react";

const activities = [
    {
        title: "New AI tool added",
        detail: "Claude AI was added to AI Chatbot",
        time: "10 minutes ago",
        icon: PlusCircle,
        color: "text-purple-600 bg-purple-50",
    },
    {
        title: "Pricing updated",
        detail: "Midjourney pricing information changed",
        time: "1 hour ago",
        icon: RefreshCw,
        color: "text-blue-600 bg-blue-50",
    },
    {
        title: "Submission approved",
        detail: "A new AI writing tool was approved",
        time: "3 hours ago",
        icon: CheckCircle2,
        color: "text-green-600 bg-green-50",
    },
    {
        title: "Company added",
        detail: "New AI company profile created",
        time: "Yesterday",
        icon: Building2,
        color: "text-orange-600 bg-orange-50",
    },
];

export default function RecentActivity() {
    return (
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-6">
                <h3 className="font-bold text-gray-900">
                    Recent Activity
                </h3>
                <p className="mt-1 text-xs text-gray-400">
                    Latest admin activities
                </p>
            </div>

            <div className="space-y-5">
                {activities.map((activity, index) => {
                    const Icon = activity.icon;

                    return (
                        <div key={index} className="flex gap-3">
                            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${activity.color}`}>
                                <Icon size={18} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <h4 className="text-sm font-semibold text-gray-800">
                                    {activity.title}
                                </h4>

                                <p className="mt-1 text-xs text-gray-500">
                                    {activity.detail}
                                </p>

                                <p className="mt-2 text-[10px] text-gray-400">
                                    {activity.time}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
