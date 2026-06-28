"use client";

import Link from "next/link";
import {
  User,
  Mail,
  MapPin,
  Hospital,
 Droplets,
  CalendarDays,
  Clock,
  FileText,
  HeartHandshake,
  Pencil,
} from "lucide-react";

export default function DonationDetails({
  donation,
}) {
  const getStatusBadge = (
    status
  ) => {
    switch (status) {
      case "pending":
        return (
          <span className="rounded-full bg-yellow-100 px-4 py-2 text-yellow-700 font-medium">
            Pending
          </span>
        );

      case "inprogress":
        return (
          <span className="rounded-full bg-blue-100 px-4 py-2 text-blue-700 font-medium">
            In Progress
          </span>
        );

      case "done":
        return (
          <span className="rounded-full bg-green-100 px-4 py-2 text-green-700 font-medium">
            Done
          </span>
        );

      case "canceled":
        return (
          <span className="rounded-full bg-red-100 px-4 py-2 text-red-700 font-medium">
            Cancelled
          </span>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">

      <div className="rounded-2xl bg-white p-8 shadow">

        <div className="flex items-center justify-between">

          <div>

            <h1 className="text-3xl font-bold">
              Donation Request Details
            </h1>

            <p className="mt-2 text-gray-500">
              View complete donation information.
            </p>

          </div>

          <Link
            href={`/dashboard/donor/edit-donation-request/${donation._id}`}
            className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-white hover:bg-red-700"
          >
            <Pencil size={18} />
            Edit
          </Link>

        </div>

      </div>

      <div className="grid gap-6 md:grid-cols-2">

        {/* Requester */}

        <div className="rounded-2xl bg-white p-6 shadow">

          <h2 className="mb-5 text-xl font-bold">
            Requester Information
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <User size={18} />
              <span>
                {donation.requesterName}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={18} />
              <span>
                {donation.requesterEmail}
              </span>
            </div>

          </div>

        </div>

        {/* Recipient */}

        <div className="rounded-2xl bg-white p-6 shadow">

          <h2 className="mb-5 text-xl font-bold">
            Recipient Information
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <User size={18} />
              <span>
                {donation.recipientName}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} />
              <span>
                {donation.recipientDistrict},{" "}
                {donation.recipientUpazila}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Hospital size={18} />
              <span>
                {donation.hospitalName}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} />
              <span>
                {donation.fullAddress}
              </span>
            </div>

          </div>

        </div>

        {/* Donation */}

        <div className="rounded-2xl bg-white p-6 shadow">

          <h2 className="mb-5 text-xl font-bold">
            Donation Information
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <Droplets size={18} />
              <span>
                {donation.bloodGroup}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CalendarDays size={18} />
              <span>
                {donation.donationDate}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Clock size={18} />
              <span>
                {donation.donationTime}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <HeartHandshake
                size={18}
              />
              {getStatusBadge(
                donation.donationStatus
              )}
            </div>

          </div>

        </div>

        {/* Donor */}

        <div className="rounded-2xl bg-white p-6 shadow">

          <h2 className="mb-5 text-xl font-bold">
            Donor Information
          </h2>

          {donation.donationStatus ===
          "inprogress" ? (
            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <User size={18} />
                <span>
                  {donation.donorName}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>
                  {donation.donorEmail}
                </span>
              </div>

            </div>
          ) : (
            <p className="text-gray-500">
              No donor assigned yet.
            </p>
          )}

        </div>

      </div>

      {/* Message */}

      <div className="rounded-2xl bg-white p-6 shadow">

        <h2 className="mb-5 text-xl font-bold">
          Request Message
        </h2>

        <div className="flex gap-3">

          <FileText size={18} />

          <p className="leading-7 text-gray-700">
            {donation.requestMessage}
          </p>

        </div>

      </div>

    </div>
  );
}