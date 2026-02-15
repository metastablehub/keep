"use client";
import { Link } from "@/components/ui";
import { ArrowRightIcon } from "@heroicons/react/16/solid";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-full gap-4">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        <Link href="/workflows">All Workflows</Link>{" "}
        <ArrowRightIcon className="inline size-5" /> Workflow Builder
      </p>
      <div className="flex-1 h-full">{children}</div>
    </div>
  );
}
