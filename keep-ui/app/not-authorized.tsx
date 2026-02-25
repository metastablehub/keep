"use client";

import { Link } from "@/components/ui";
import { Button } from "@/components/tremor-raw";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function NotAuthorized({ message }: { message?: string }) {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
        403 Not Authorized
      </h3>
      <div className="flex flex-col items-center">
        <p className="text-gray-500 dark:text-gray-400">
          {message || "You do not have permission to access this page."}
        </p>
        <p className="text-gray-500 dark:text-gray-400">
          <br />
          If you need help, please contact us on{" "}
          <Link
            href="https://slack.keephq.dev/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Slack
          </Link>
        </p>
      </div>
      <Image src="/keep.svg" alt="Encarta" width={150} height={150} />
      <Button
        onClick={() => {
          router.back();
        }}
        variant="secondary"
      >
        Go back
      </Button>
    </div>
  );
}
