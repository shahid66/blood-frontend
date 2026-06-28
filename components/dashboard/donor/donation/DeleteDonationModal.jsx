"use client";

import Button from "@/components/ui/Button";

export default function DeleteDonationModal({
  isOpen,
  onClose,
  onConfirm,
  loading,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        <h2 className="text-2xl font-bold">
          Delete Donation Request
        </h2>

        <p className="mt-3 text-gray-600">
          Are you sure you want to delete this donation request?
          This action cannot be undone.
        </p>

        <div className="mt-8 flex justify-end gap-3">

          <Button
            type="button"
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            type="button"
            loading={loading}
            onClick={onConfirm}
            className="bg-red-600 hover:bg-red-700"
          >
            Delete
          </Button>

        </div>

      </div>

    </div>
  );
}