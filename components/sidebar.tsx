"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/AuthContext";

export default function Sidebar() {
  const router = useRouter();
  const { user, role, clearAuth } = useAuth();

  const menuItems = [
    {
      name: "categories",
      href: "/categories",
      role: ["admin", "staff"],
    },
    {
      name: "products",
      href: "/product",
      role: ["admin", "staff"],
    },
  ];

  // Filter menu items berdasarkan role
  const filteredMenuItems = menuItems.filter(
    (item) => role && item.role.includes(role),
  );

  const handleLogout = async () => {
    try {
      await clearAuth();
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="w-64 bg-gray-800 text-white h-full flex flex-col">
      <div className="p-4 font-bold text-lg">My App</div>

      {/* Menu */}
      <ul className="flex-1">
        {filteredMenuItems.map((item, index) => (
          <li key={index} className="p-2 hover:bg-gray-600 cursor-pointer">
            <Link href={item.href}>{item.name}</Link>
          </li>
        ))}
      </ul>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-gray-700">
        <div className="mb-3">
          <p className="text-xs text-gray-400">Email</p>
          <p className="text-sm font-semibold truncate">
            {user?.email || "User"}
          </p>
        </div>
        <div className="mb-3">
          <p className="text-xs text-gray-400">Role</p>
          <p className="text-sm font-semibold capitalize">{role || "N/A"}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded font-semibold transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
