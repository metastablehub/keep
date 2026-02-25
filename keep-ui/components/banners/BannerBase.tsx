"use client";
import React from "react";
import { Button } from "@/components/tremor-raw";
import Image from "next/image";
import KeepPng from "../../keep.png";
import { capture } from "@/shared/lib/capture";

type KeepBannerProps = {
  bannerId: string;
  text: string | React.ReactElement<any, any>;
  newWindow: boolean;
}

const KeepBanner = ({
  bannerId,
  text,
  newWindow = false,
}: KeepBannerProps)  => {
  return (
    <div className="w-full py-2 pl-4 pr-2 mb-4 bg-blue-50 dark:bg-blue-400/10 border border-gray-300 dark:border-gray-700 rounded-lg">
      <div className="flex items-center justify-between gap-4">
        <Image
          src={KeepPng}
          alt="Encarta Logo"
          width={20}
          height={20}
          className="inline-block mr-2"
        />
        <p className="text-sm text-gray-500 dark:text-gray-500 font-medium text-black flex-grow">
          {text}
        </p>
        <div className="flex items-center gap-2">
          <Button
            className="[&>span]:text-xs bg-blue-500 hover:bg-blue-600"
            onClick={() => {
              capture("star-us", {
                source: bannerId,
              });
              newWindow ? window.open(
                "https://www.github.com/keephq/keep",
                "_blank",
                "noopener,noreferrer"
              ) : (window.location.href = "https://www.github.com/keephq/keep")
            }}
            variant="primary"
            size="xs"
          >
            Give us a ⭐️
          </Button>
          <Button
            className="[&>span]:text-xs bg-blue-50 dark:bg-blue-400/10 text-blue-700 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-400/20"
            onClick={() => {
                capture("talk-to-us", {
                  source: bannerId,
                });
                newWindow ? window.open(
                "https://www.keephq.dev/meet-keep",
                "_blank",
                "noopener,noreferrer"
              ) : (window.location.href = "https://www.keephq.dev/meet-keep")
            }}
            variant="secondary"
            size="xs"
          >
            Talk to us
          </Button>
        </div>
      </div>
    </div>
  );
};

export default KeepBanner;
