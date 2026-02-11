import Link from "next/link";
import { Plus } from "lucide-react";
import { BlogsTable } from "@/components/custom/blogs-table/blogs-table";
const DashboardPage = () => {
  return (
    <div className="w-full">
      <div className="flex justify-between w-full">
        <h1 className="text-2xl font-bold text-main">المدونات</h1>
        <Link
          href="/dashboard/add-blog"
          className="bg-main text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-main/80 transition-colors"
        >
          <Plus />
          إضافة مدونة
        </Link>
      </div>
      <BlogsTable />
    </div>
  );
};

export default DashboardPage;
