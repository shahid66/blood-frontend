"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import DonationForm from "@/components/dashboard/donor/donation/DonationForm";
import { getDashboardRoute } from "@/lib/getDashboardRoute";

import { useSession } from "@/lib/auth-client";
import {
  createDonation,
} from "@/services/donations.service";

export default function CreateDonationPage() {
  const router = useRouter();

  const { data: session } =
    useSession();

const handleCreateDonation =
  async (data) => {
    try {
      await createDonation({
        requesterId:
          session.user.id,
        ...data,
      });

      toast.success(
        "Donation Request Created Successfully"
      );

      router.push(
  getDashboardRoute(session.user.role)
);
    } catch (error) {
      toast.error(
        error?.response?.data
          ?.message ||
          "Something went wrong"
      );
    }
  };

  if (!session) return null;

  return (
    <div className="mx-auto max-w-4xl">

      <div className="mb-8">

        <h1 className="text-3xl font-bold">
          Create Donation Request
        </h1>

        <p className="mt-2 text-gray-500">
          Fill up the form to request blood.
        </p>

      </div>

      <DonationForm
        session={session}
        onSubmit={
          handleCreateDonation
        }
      />

    </div>
  );
}