import React from "react";
import "../../globals.css";

export type ErrorType =
  | "Configuration"
  | "AccessDenied"
  | "Verification"
  | "Default";

interface AuthErrorProps {
  error: ErrorType | string | null;
  status?: string | null;
  authType?: string;
  authEnvVars?: Record<string, string>;
}

export const AuthError = ({
  error,
  status,
  authType,
  authEnvVars,
}: AuthErrorProps) => {
  const errorMessages: Record<ErrorType, string> = {
    Configuration:
      "There was a problem with the authentication setup. It is probably due to a configuration error on the authentication server.\n\nPlease contact the administrator.",
    AccessDenied: "You don't have permission to access this resource.",
    Verification:
      "The verification link has expired or is invalid. Please request a new one.",
    Default: "An unexpected error occurred. Please try again.",
  };

  const getErrorMessage = (errorType: string | null): string => {
    if (!errorType) return errorMessages.Default;
    return errorMessages[errorType as ErrorType] || errorMessages.Default;
  };

  return (
    <div className="w-full">
      <p className="text-xl font-bold mb-4 text-center text-gray-900 dark:text-gray-50">
        {error === "Configuration"
          ? "Server Configuration Error"
          : "Authentication Error"}
      </p>

      <div className="w-full">
        <div className="w-full rounded-md bg-red-50 p-6">
          <p className="text-base text-red-500 text-center whitespace-pre-line mb-8">
            {getErrorMessage(error)}
          </p>
          <div className="font-mono bg-red-100 p-2 rounded break-all">
            {authType && (
              <p className="text-base text-red-500">
                AUTH_TYPE: {authType}
              </p>
            )}
            {authEnvVars &&
              Object.entries(authEnvVars).map(([key, value]) => (
                <p key={key} className="text-base text-red-500 mt-2">
                  {key}: {value}
                </p>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthError;
