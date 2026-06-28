"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

import EditDonationForm from "@/components/dashboard/donor/donation/EditDonationForm";

import {
  getDonationById,
  updateDonation,
} from "@/services/donations.service";
import { getDashboardRoute } from "@/lib/getDashboardRoute";
import { useSession } from "@/lib/auth-client";

export default function EditDonationRequestPage() {
  const { id } = useParams();
  const router = useRouter();
    const { data: session } =
      useSession();

  const [loading, setLoading] =
    useState(true);

  const [donation, setDonation] =
    useState(null);

  useEffect(() => {
    fetchDonation();
  }, []);

  const fetchDonation =
    async () => {
      try {
        const res =
          await getDonationById(id);

        setDonation(res.data);
      } catch (error) {
        toast.error(
          "Failed to load donation request"
        );
      } finally {
        setLoading(false);
      }
    };

  const handleUpdate =
    async (data) => {
      try {
        await updateDonation(
          id,
          data
        );

        toast.success(
          "Donation Request Updated Successfully"
        );

             router.push(
  getDashboardRoute(session.user.role)
);
      } catch (error) {
        console.error(error);
        toast.error(
          error?.response?.data
            ?.message ||
            "Update failed"
        );
      }
    };

  if (loading) {
    return (
      <div className="flex h-60 items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">

      <div className="mb-8">

        <h1 className="text-3xl font-bold">
          Edit Donation Request
        </h1>

        <p className="mt-2 text-gray-500">
          Update your donation request information.
        </p>

      </div>

      <EditDonationForm
        donation={donation}
        onSubmit={
          handleUpdate
        }
      />

    </div>
  );
}