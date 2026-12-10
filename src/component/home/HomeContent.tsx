"use client";

import FeedList from "@/component/feed/FeedList";
import GuestHome from "@/component/home/GuestHome";
import MainLayout from "@/component/layout/MainLayout";
import MobileNavigation from "@/component/layout/MobileNavigation";
import Navbar from "@/component/layout/Navbar";
import RightSidebar from "@/component/layout/RightSidebar";
import Sidebar from "@/component/layout/Sidebar";
import { authClient } from "@/lib/auth-client";

export default function HomeContent() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {user && (
        <>
          <MainLayout>
            <Sidebar />

            <main className="min-w-0 pb-24 md:pb-8">
              <FeedList />
            </main>

            <RightSidebar />
          </MainLayout>

          <MobileNavigation />
        </>
      )}

      {!user && <GuestHome />}
    </div>
  );
}