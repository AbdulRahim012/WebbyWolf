"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-[#222222] mb-4">404</h1>
        <h2 className="text-3xl font-bold text-[#222222] mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8">
          The page you are looking for does not exist.
        </p>
        <Link href="/">
          <Button className="bg-[#1959AC] hover:bg-[#0546D2] text-white">
            Go Back Home
          </Button>
        </Link>
      </div>
    </div>
  );
}

