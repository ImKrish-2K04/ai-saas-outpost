import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { checkUser } from "@/actions/check-user";
import { redirect } from "next/navigation";

const DashboardContent = async () => {
  const user = await checkUser();
  if (!user) redirect("/sign-in");

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold">
        Welcome, {user.name ?? `user-${user.id}`}
      </h1>
    </div>
  );
};

const Dashboard = () => (
  <Suspense fallback={<Skeleton className="h-8 my-8 w-full" />}>
    <DashboardContent />
  </Suspense>
);

export default Dashboard;
