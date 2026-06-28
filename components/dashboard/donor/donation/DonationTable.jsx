"use client";
import toast from "react-hot-toast";

import DeleteDonationModal from "./DeleteDonationModal";

import { deleteDonation } from "@/services/donations.service";
import Link from "next/link";
import {
  Eye,
  Pencil,
  Trash2,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { useState } from "react";

export default function DonationRequestTable({
  requests,
  loading,
  onDelete,
  onStatusChange,
}) {
    const [openDeleteModal, setOpenDeleteModal] =
  useState(false);

const [selectedId, setSelectedId] =
  useState(null);

const [deleteLoading, setDeleteLoading] =
  useState(false);

  const handleDeleteClick = (id) => {
  setSelectedId(id);
  setOpenDeleteModal(true);
};

const handleConfirmDelete =
  async () => {
    try {
      setDeleteLoading(true);

      await deleteDonation(
        selectedId
      );

      toast.success(
        "Donation Request Deleted"
      );

      setOpenDeleteModal(false);

      if (onRefresh) {
        onRefresh();
      }
    } catch (error) {
      toast.error(
        error?.response?.data
          ?.message ||
          "Delete Failed"
      );
    } finally {
      setDeleteLoading(false);
    }
  };
  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return (
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
            Pending
          </span>
        );

      case "inprogress":
        return (
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
            In Progress
          </span>
        );

      case "done":
        return (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
            Done
          </span>
        );

      case "canceled":
        return (
          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
            Cancelled
          </span>
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl bg-white p-10 text-center shadow">
        Loading...
      </div>
    );
  }

  if (requests.length === 0) {
    return (
      <div className="rounded-xl bg-white p-10 text-center shadow">
        No donation request found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow">

      <table className="min-w-full">

        <thead className="bg-gray-100">

          <tr>

            <th className="px-5 py-4 text-left">
              Recipient
            </th>

            <th className="px-5 py-4 text-left">
              Location
            </th>

            <th className="px-5 py-4 text-left">
              Blood
            </th>

            <th className="px-5 py-4 text-left">
              Date
            </th>

            <th className="px-5 py-4 text-left">
              Time
            </th>

            <th className="px-5 py-4 text-left">
              Status
            </th>

            <th className="px-5 py-4 text-left">
              Donor
            </th>

            <th className="px-5 py-4 text-center">
              Action
            </th>

          </tr>

        </thead>

        <tbody>

          {requests.map((request) => (
            <tr
              key={request._id}
              className="border-t"
            >              <td className="px-5 py-4">
                <p className="font-medium">
                  {request.recipientName}
                </p>
              </td>

              <td className="px-5 py-4">
                <p>
                  {request.recipientDistrict}
                </p>

                <p className="text-sm text-gray-500">
                  {request.recipientUpazila}
                </p>
              </td>

              <td className="px-5 py-4">
                <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-600">
                  {request.bloodGroup}
                </span>
              </td>

              <td className="px-5 py-4">
                {request.donationDate}
              </td>

              <td className="px-5 py-4">
                {request.donationTime}
              </td>

              <td className="px-5 py-4">
                {getStatusBadge(
                  request.donationStatus
                )}
              </td>

              <td className="px-5 py-4">
                {request.donationStatus ===
                "inprogress" ? (
                  <div>
                    <p className="font-medium">
                      {request.donorName}
                    </p>

                    <p className="text-sm text-gray-500">
                      {request.donorEmail}
                    </p>
                  </div>
                ) : (
                  <span className="text-sm text-gray-400">
                    Not Assigned
                  </span>
                )}
              </td>

              <td className="px-5 py-4">

                <div className="flex items-center justify-center gap-2">

                  {/* View */}

                  <Link
                    href={`/dashboard/donor/my-donation-requests/${request._id}`}
                    className="rounded-lg bg-blue-100 p-2 text-blue-600 transition hover:bg-blue-200"
                  >
                    <Eye size={18} />
                  </Link>

                  {/* Edit */}

                  <Link
                    href={`/dashboard/donor/edit-donation-request/${request._id}`}
                    className="rounded-lg bg-green-100 p-2 text-green-600 transition hover:bg-green-200"
                  >
                    <Pencil size={18} />
                  </Link>

                  {/* Delete */}

                <button
  onClick={() =>
    handleDeleteClick(
      request._id
    )
  }
  className="rounded-lg bg-red-100 p-2 text-red-600 transition hover:bg-red-200"
>
  <Trash2 size={18} />
</button>

                  {/* Done */}

                  {request.donationStatus ===
                    "inprogress" && (
                    <button
                      onClick={() =>
                        onStatusChange?.(
                          request._id,
                          "done"
                        )
                      }
                      className="rounded-lg bg-emerald-100 p-2 text-emerald-600 transition hover:bg-emerald-200"
                    >
                      <CheckCircle
                        size={18}
                      />
                    </button>
                  )}

                  {/* Cancel */}

                  {request.donationStatus ===
                    "inprogress" && (
                    <button
                      onClick={() =>
                        onStatusChange?.(
                          request._id,
                          "canceled"
                        )
                      }
                      className="rounded-lg bg-orange-100 p-2 text-orange-600 transition hover:bg-orange-200"
                    >
                      <XCircle
                        size={18}
                      />
                    </button>
                  )}

                </div>

              </td>

            </tr>
          ))}        </tbody>

      </table>
      <DeleteDonationModal
  isOpen={
    openDeleteModal
  }
  loading={
    deleteLoading
  }
  onClose={() =>
    setOpenDeleteModal(
      false
    )
  }
  onConfirm={
    handleConfirmDelete
  }
/>

    </div>
    
  );
}
            