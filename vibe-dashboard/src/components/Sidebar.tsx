import { Home, Users, BarChart } from "lucide-react";
import Link from "next/link";
export default function Sidebar() {
    const menuItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Users", href: "/users" },
  { label: "Analytics", href: "/analytics" },
];
  return (
    <aside className="hidden md:block fixed top-0 left-0 h-screen w-64 bg-slate-900 text-white">
      <h2 className="text-xl font-bold mb-6">Dashboard</h2>

      <nav className="space-y-4">
        {menuItems.map((item) => (
  <Link
    key={item.label}
    href={item.href}
    className="flex items-center gap-2 cursor-pointer hover:text-gray-300"
  >
    {item.label}
  </Link>
))}
       
      </nav>
    </aside>
  );
}