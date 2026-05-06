"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/AuthContext";

export default function Home() {
  const router = useRouter();
  const { user, role, isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-4 text-gray-800">
        Welcome to Dashboard
      </h1>
      <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
        <p className="text-lg text-gray-700 mb-2">
          User: <span className="font-bold text-blue-600">{user?.email}</span>
        </p>
        <p className="text-lg text-gray-700 mb-4">
          Your Role: <span className="font-bold text-blue-600">{role}</span>
        </p>
        <p className="text-gray-600">
          Pilih menu di sidebar untuk mulai mengelola aplikasi
        </p>
      </div>
    </div>
  );
}
