import { Suspense } from "react";
import { getDirectoryData } from "@/app/services/directoryService";
import ToolsContent from "./ToolsContent";

export default async function ToolsPage() {
    const { tools, categories } = await getDirectoryData();

    return (
        <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
            <ToolsContent tools={tools} categories={categories} />
        </Suspense>
    );
}
