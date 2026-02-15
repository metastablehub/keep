import { Card } from "@/components/tremor-raw";
import Link from "next/link";
import Image from "next/image";
import deduplicationPlaceholder from "./deduplication-placeholder.svg";

export const DeduplicationPlaceholder = () => {
  return (
    <>
      <Card className="flex flex-col items-center justify-center gap-y-8 h-full">
        <div className="text-center space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50 text-2xl">No Deduplications Yet</h3>
          <p className="text-gray-500 dark:text-gray-400">
            Alert deduplication is the first layer of denoising. It groups
            similar alerts from one source.
            <br /> To connect alerts across sources into incidents, check{" "}
            <Link href="/rules" className="underline text-orange-500">
              Correlations
            </Link>
          </p>
          <p className="text-gray-500 dark:text-gray-400">
            This page will become active once the first alerts are registered.
          </p>
        </div>
        <Image
          src={deduplicationPlaceholder}
          alt="Deduplication"
          className="max-w-full"
          width={871}
          height={391}
        />
      </Card>
    </>
  );
};
