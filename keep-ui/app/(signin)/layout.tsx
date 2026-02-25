import Image from "next/image";

export const metadata = {
  title: "Encarta",
  description: "The open-source alert management and AIOps platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-gray-50 dark:bg-gray-950">
      <body>
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 p-4">
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-3">
              <Image
                src="/keep_big.svg"
                alt="Encarta Logo"
                width={48}
                height={48}
                priority
                className="object-contain h-full"
              />
              <span className="text-lg font-bold text-gray-900 dark:text-gray-50">
                Encarta
              </span>
            </div>
            <div
              className="w-full max-w-md p-8 min-w-96 flex flex-col gap-6 items-center rounded-lg border border-t-4 border-t-blue-500 border-gray-200 dark:border-gray-800 bg-white dark:bg-[#090E1A] shadow-sm"
            >
              {children}
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
