"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

import districts from "@/public/data/districts.json";
import upazilas from "@/public/data/upazilas.json";

export default function EditDonationForm({
  donation,
  onSubmit,
}) {
  const {
    register,
    handleSubmit,
    watch,
  } = useForm({
    defaultValues: {
      recipientName:
        donation?.recipientName || "",

      recipientDistrict:
        donation?.recipientDistrict || "",

      recipientUpazila:
        donation?.recipientUpazila || "",

      hospitalName:
        donation?.hospitalName || "",

      fullAddress:
        donation?.fullAddress || "",

      bloodGroup:
        donation?.bloodGroup || "",

      donationDate:
        donation?.donationDate || "",

      donationTime:
        donation?.donationTime || "",

      requestMessage:
        donation?.requestMessage || "",
    },
  });

  const selectedDistrict =
    watch("recipientDistrict");

  const [
    filteredUpazilas,
    setFilteredUpazilas,
  ] = useState([]);

  useEffect(() => {
    if (!selectedDistrict) return;

    const district =
      districts.find(
        (d) =>
          d.name ===
          selectedDistrict
      );

    if (!district) return;

    const filtered =
      upazilas.filter(
        (u) =>
          u.district_id ===
          district.id
      );

    setFilteredUpazilas(filtered);
  }, [selectedDistrict]);
    return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-2xl bg-white p-8 shadow"
    >
      <Input
        label="Recipient Name"
        placeholder="Recipient Name"
        {...register("recipientName")}
      />

      <div className="grid gap-6 md:grid-cols-2">

        <div>

          <label className="mb-2 block font-medium">
            Recipient District
          </label>

          <select
            {...register(
              "recipientDistrict"
            )}
            className="w-full rounded-lg border p-3 outline-none focus:border-red-500"
          >
            <option value="">
              Select District
            </option>

            {districts.map(
              (district) => (
                <option
                  key={district.id}
                  value={district.name}
                >
                  {district.name}
                </option>
              )
            )}
          </select>

        </div>

        <div>

          <label className="mb-2 block font-medium">
            Recipient Upazila
          </label>

          <select
            {...register(
              "recipientUpazila"
            )}
            className="w-full rounded-lg border p-3 outline-none focus:border-red-500"
          >
            <option value="">
              Select Upazila
            </option>

            {filteredUpazilas.map(
              (upazila) => (
                <option
                  key={upazila.id}
                  value={upazila.name}
                >
                  {upazila.name}
                </option>
              )
            )}
          </select>

        </div>

      </div>

      <Input
        label="Hospital Name"
        placeholder="Hospital Name"
        {...register("hospitalName")}
      />

      <Input
        label="Full Address"
        placeholder="Full Address"
        {...register("fullAddress")}
      />

      <div className="grid gap-6 md:grid-cols-3">

        <div>

          <label className="mb-2 block font-medium">
            Blood Group
          </label>

          <select
            {...register("bloodGroup")}
            className="w-full rounded-lg border p-3 outline-none focus:border-red-500"
          >
            <option value="">
              Select Blood Group
            </option>

            {[
              "A+",
              "A-",
              "B+",
              "B-",
              "AB+",
              "AB-",
              "O+",
              "O-",
            ].map((blood) => (
              <option
                key={blood}
                value={blood}
              >
                {blood}
              </option>
            ))}

          </select>

        </div>

        <Input
          type="date"
          label="Donation Date"
          {...register(
            "donationDate"
          )}
        />

        <Input
          type="time"
          label="Donation Time"
          {...register(
            "donationTime"
          )}
        />

      </div>

      <div>

        <label className="mb-2 block font-medium">
          Request Message
        </label>

        <textarea
          rows={5}
          {...register(
            "requestMessage"
          )}
          className="w-full rounded-lg border p-3 outline-none focus:border-red-500"
        />

      </div>

      <Button
        type="submit"
        className="w-full"
      >
        Update Donation Request
      </Button>

    </form>
  );
}