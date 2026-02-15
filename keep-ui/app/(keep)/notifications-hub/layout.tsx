export default function Layout({ children }: { children: any }) {
  return (
    <>
      <main className="p-4 md:p-10 mx-auto max-w-full">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
          Notifications Hub
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          A single pane for everything related with notifications
        </p>
        {children}
      </main>
    </>
  );
}
