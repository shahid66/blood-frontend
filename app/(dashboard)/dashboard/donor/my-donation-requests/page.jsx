"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useSession } from "@/lib/auth-client";

import { getMyDonations } from "@/services/donations.service";

import DonationRequestTable from "@/components/dashboard/donor/donation/DonationTable";

export default function MyDonationRequestsPage() {
  const { data: session } = useSession();

  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.id) {
      fetchData();
    }
  }, [session, status]);

  const fetchData = async () => {
    try {
      const res = await getMyDonations(
        session.user.id,
        status ? { status } : {}
      );

      setRequests(res.data);
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to load requests"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          My Donation Requests
        </h1>

        <p className="text-gray-500">
          Manage all donation requests.
        </p>
      </div>

      <DonationRequestTable
        requests={requests}
        loading={loading}
      />
    </div>
  );
}