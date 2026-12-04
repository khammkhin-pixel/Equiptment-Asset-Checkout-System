import Link from "next/link";

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-[#f8f9fa] p-8 text-gray-800">
            <div className="max-w-4xl">
                <p className="text-xs text-gray-400 mb-1">Dashboard</p>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-sm text-gray-500 mt-1">
                    Equipment & Asset System Overview
                </p>

                <div className="mt-6">
                    <Link
                        href="/categories"
                        className="inline-block bg-[#7b2837] hover:bg-[#641f2c] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition"
                    >
                        Go to Categories
                    </Link>
                </div>
            </div>
        </div>
    );
}