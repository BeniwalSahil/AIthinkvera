
import {
    PlusCircle,
    RefreshCw,
    CheckCircle2,
    Building2,
} from "lucide-react";

const activityTypes = {
    tool: { icon: PlusCircle, color: "text-purple-600 bg-purple-50" },
    company: { icon: Building2, color: "text-orange-600 bg-orange-50" },
    category: { icon: CheckCircle2, color: "text-green-600 bg-green-50" },
    pricing: { icon: RefreshCw, color: "text-blue-600 bg-blue-50" },
};

export default function RecentActivity({ activities = [] }) {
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
                {activities.length > 0 ? activities.map((activity, index) => {
                    const { icon: Icon, color } = activityTypes[activity.type] || activityTypes.tool;

                    return (
                        <div key={index} className="flex gap-3">
                            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${color}`}>
                                <Icon size={18} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <h4 className="text-sm font-semibold text-gray-800">
                                    {activity.title}
                                </h4>

                                <p className="mt-1 text-xs text-gray-500">
                                    {activity.detail?.length > 40 ? activity.detail.slice(0, 40) + "...." : activity.detail}
                                </p>

                                <p className="mt-2 text-[10px] text-gray-400">
                                    {activity.time}
                                </p>
                            </div>
                        </div>
                    );
                }) : (
                    <p className="py-8 text-center text-sm text-gray-500">
                        No recent activity yet.
                    </p>
                )}
            </div>
        </div>
    );
}
