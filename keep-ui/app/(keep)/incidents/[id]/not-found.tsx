"use client";

import { Link } from "@/components/ui";
import { Button } from "@/components/tremor-raw";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-10rem)]">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
        Incident not found
      </h3>
      <p className="text-gray-500 dark:text-gray-400">
        If you believe this is an error, please contact us on{" "}
        <Link
          href="https://slack.keephq.dev/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Slack
        </Link>
      </p>
      <Image src="/keep.svg" alt="Encarta" width={150} height={150} />
      <Button
        onClick={() => {
          router.push("/incidents");
        }}
        variant="secondary"
      >
        Go all incidents
      </Button>
    </div>
  );
}
