import { ReactNode } from "react";
import { NextAuthProvider } from "../auth-provider";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "next-themes";
import { ToastContainer } from "react-toastify";
import Navbar from "components/navbar/Navbar";
import { TopologyPollingContextProvider } from "@/app/(keep)/topology/model/TopologyPollingContext";
import { getConfig } from "@/shared/lib/server/getConfig";
import { ConfigProvider } from "../config-provider";
import { PHProvider } from "../posthog-provider";
import ReadOnlyBanner from "@/components/banners/read-only-banner";
import { auth } from "@/auth";
import "@/app/globals.css";
import "react-toastify/dist/ReactToastify.css";
import { PostHogPageView } from "@/shared/ui/PostHogPageView";
import { WorkflowModalProvider } from "@/features/workflows/manual-run-workflow";

type RootLayoutProps = {
  children: ReactNode;
};

export default async function RootLayout({ children }: RootLayoutProps) {
  const config = getConfig();
  const session = await auth();

  return (
    <html lang="en" className={`bg-white dark:bg-gray-950 ${GeistSans.className}`} suppressHydrationWarning>
      <body className="h-screen flex flex-col lg:grid lg:grid-cols-[256px_30px_1fr] lg:grid-rows-1 lg:has-[aside[data-minimized='true']]:grid-cols-[0px_30px_1fr]">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <ConfigProvider config={config}>
            <PHProvider>
              <NextAuthProvider session={session}>
                <TopologyPollingContextProvider>
                  <WorkflowModalProvider>
                    {/* @ts-ignore-error Server Component */}
                    <PostHogPageView />
                    <Navbar />
                    <main className="page-container flex flex-col col-start-3 overflow-auto lg:bg-gray-50 dark:lg:bg-gray-950 lg:py-3 lg:pr-3">
                      {config.READ_ONLY && <ReadOnlyBanner />}
                      <div className="flex-1 bg-white dark:bg-gray-925 lg:rounded-lg lg:border lg:border-gray-200 dark:lg:border-gray-900 p-4 sm:p-6">{children}</div>
                      {process.env.GIT_COMMIT_HASH &&
                        process.env.SHOW_BUILD_INFO !== "false" && (
                          <div className="pointer-events-none opacity-80 w-full p-2 text-slate-400 text-xs">
                            <div className="w-full text-right">
                              Version: {process.env.KEEP_VERSION} | Build:{" "}
                              {process.env.GIT_COMMIT_HASH.slice(0, 6)}
                            </div>
                          </div>
                        )}
                      <ToastContainer />
                    </main>
                  </WorkflowModalProvider>
                </TopologyPollingContextProvider>
              </NextAuthProvider>
            </PHProvider>
          </ConfigProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
