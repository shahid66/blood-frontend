"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";

import {
  getDonationById,
} from "@/services/donations.service";

import DonationDetails from "@/components/dashboard/donor/donation/DonationDetails";

export default function DonationDetailsPage() {
  const { id } = useParams();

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
          "Failed to load donation."
        );
      } finally {
        setLoading(false);
      }
    };

  if (loading) {
    return (
      <div className="py-20 text-center">
        Loading...
      </div>
    );
  }

  if (!donation) {
    return (
      <div className="py-20 text-center">
        Donation not found.
      </div>
    );
  }

  return (
    <DonationDetails
      donation={donation}
    />
  );
}