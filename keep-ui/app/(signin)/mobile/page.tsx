// page.tsx - Server Component
import { Card } from "@/components/tremor-raw";
import { GithubButton } from "./GithubButton";
import "../../globals.css";
import Image from "next/image";

export default function MobileLanding() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <Card
        className="max-w-md mx-auto flex flex-col items-center justify-center space-y-6 h-[80vh]"
      >
        {/* Logo/Icon Section */}
        <Image
          src="https://cdn.prod.website-files.com/66adeb018210ff2165886994/66adf6e44b8335a91b6f6b1d_image%201.png"
          alt="Encarta Logo"
          width={128}
          height={128}
          priority
          className="object-contain"
        />

        {/* Main Message */}
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50 text-center">
          Playground Mobile Support Coming Soon!
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 dark:text-gray-500 text-center">
          Playground is not supported on mobile devices yet, but we&apos;re
          working on it!
        </p>

        {/* GitHub Button - Now a client component */}
        <GithubButton />

        {/* Desktop Alternative */}
        <p className="text-sm text-gray-500 dark:text-gray-500 text-center">
          Want to try it now? Visit us on your desktop browser!
        </p>
      </Card>
    </main>
  );
}
