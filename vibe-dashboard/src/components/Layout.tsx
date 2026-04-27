import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 md:ml-64 overflow-y-auto">
        <Header />

        <main className="p-4">{children}</main>
      </div>
    </div>
  );
}