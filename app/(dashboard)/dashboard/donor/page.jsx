"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import WelcomeCard from "@/components/dashboard/donor/WelcomeCard";
import RecentDonationTable from "@/components/dashboard/donor/RecentDonationTable";

import { useSession } from "@/lib/auth-client";
import {getRecentDonations,
} from "@/services/donations.service";

export default function DonorDashboardPage() {
  const { data: session } = useSession();
  console.log("user id",session.user.id);

  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.id) {
      fetchRecentRequests();
    }
  }, [session]);

const fetchRecentRequests =
  async () => {
    try {
      const res =
        await getRecentDonations(
          session.user.id
        );
        console.log("res.data",res.data);

      setRecentRequests(
        res.data
      );
    } catch (error) {
      toast.error(
        "Failed to load donation requests"
      );
    } finally {
      setLoading(false);
    }
  };
  console.log("recentRequests", recentRequests);

  if (loading) {
    return (
      <div className="py-20 text-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <WelcomeCard user={session?.user} />

      {recentRequests.length > 0 && (
        <RecentDonationTable
          requests={recentRequests}
        />
      )}
    </div>
  );
}