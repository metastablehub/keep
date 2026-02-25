import { PageSubtitle, PageTitle } from "@/shared/ui";

export default function Layout({ children }: { children: any }) {
  return (
    <>
      <main className="flex flex-col h-full">
        <div className="mb-4">
          <PageTitle>Settings</PageTitle>
          <PageSubtitle>Setup and configure Encarta</PageSubtitle>
        </div>
        {children}
      </main>
    </>
  );
}
