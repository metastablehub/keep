// The error.js file convention allows you to gracefully handle unexpected runtime errors.
// The way it does this is by automatically wrap a route segment and its nested children in a React Error Boundary.
// https://nextjs.org/docs/app/api-reference/file-conventions/error
// https://nextjs.org/docs/app/building-your-application/routing/error-handling#how-errorjs-works

"use client";
import { useEffect, useMemo } from "react";
import { Button } from "@/components/tremor-raw";
import { KeepApiError } from "@/shared/api";
import * as Sentry from "@sentry/nextjs";
import { useSignOut } from "@/shared/lib/hooks/useSignOut";
import { KeepApiHealthError } from "@/shared/api/KeepApiError";
import { useHealth } from "@/shared/lib/hooks/useHealth";
import { KeepLogoError } from "@/shared/ui/KeepLogoError";
import { useConfig } from "utils/hooks/useConfig";

export function ErrorComponent({
  error: originalError,
  defaultMessage = "An error occurred",
  description,
  reset,
}: {
  error: Error | KeepApiError;
  defaultMessage?: string;
  description?: React.ReactNode;
  reset?: () => void;
}) {
  const signOut = useSignOut();
  const { isHealthy } = useHealth();
  const { data: config } = useConfig();

  const contactUsUrl =
    config?.KEEP_CONTACT_US_URL || "https://slack.keephq.dev/";

  useEffect(() => {
    Sentry.captureException(originalError);
  }, [originalError]);

  const error = useMemo(() => {
    return isHealthy ? originalError : new KeepApiHealthError();
  }, [isHealthy, originalError]);

  const subtitle =
    error instanceof KeepApiError
      ? error.proposedResolution || description
      : (description ?? null);

  return (
    <div className="flex min-w-0 w-auto mx-auto shrink flex-col items-center justify-center h-full text-center gap-4">
      <KeepLogoError />
      <div className="max-w-md">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
          {error.message || defaultMessage}
        </h3>
        {subtitle && <p className="text-gray-500 dark:text-gray-400">{subtitle}</p>}
      </div>
      {error && (error instanceof KeepApiError || error.stack) && (
        <code className="text-gray-600 text-left bg-gray-100 p-2 rounded-md">
          {error instanceof KeepApiError && (
            <>
              {error.statusCode && <p>Status Code: {error.statusCode}</p>}
              {error.message && <p>Message: {error.message}</p>}
              {error.url && <p>URL: {error.url}</p>}
            </>
          )}
          {error.stack && (
            <details>
              <summary>Stack</summary>
              {error.stack.split("\n").map((line, i) => (
                <div key={`${i}-${line.trim()}`}>{line}</div>
              ))}
            </details>
          )}
        </code>
      )}
      <div className="flex gap-2">
        {error instanceof KeepApiError && error.statusCode === 401 ? (
          <Button onClick={signOut} variant="secondary">
            Sign Out
          </Button>
        ) : (
          <Button
            onClick={() => {
              if (reset) {
                reset();
              } else {
                window.location.reload();
              }
            }}
            variant="primary"
          >
            Try again
          </Button>
        )}{" "}
        <Button
          variant="secondary"
          onClick={() => window.open(contactUsUrl, "_blank")}
        >
          {contactUsUrl.includes("slack") ? "Slack Us" : "Mail Us"}
        </Button>
      </div>
    </div>
  );
}
