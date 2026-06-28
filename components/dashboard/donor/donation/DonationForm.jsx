"use client";

import { useEffect, useState } from "react";
import { User, Mail, MapPin, Hospital, Droplets, Clock, CalendarDays, FileText } from "lucide-react";
import { useForm } from "react-hook-form";

import toast from "react-hot-toast";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";



const bloodGroups = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];

export default function DonationForm({
  session,
  initialData = null,
  onSubmit,
  loading = false,
}) {
  const [districts, setDistricts] =
    useState([]);

  const [upazilas, setUpazilas] =
    useState([]);

  const [
    filteredUpazilas,
    setFilteredUpazilas,
  ] = useState([]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: {
      errors,
    },
  } = useForm({
    

    defaultValues: {
      requesterName:
        initialData?.requesterName ||
        session?.user?.name ||
        "",

      requesterEmail:
        initialData?.requesterEmail ||
        session?.user?.email ||
        "",

      recipientName:
        initialData?.recipientName ||
        "",

      recipientDistrict:
        initialData?.recipientDistrict ||
        "",

      recipientUpazila:
        initialData?.recipientUpazila ||
        "",

      hospitalName:
        initialData?.hospitalName ||
        "",

      fullAddress:
        initialData?.fullAddress ||
        "",

      bloodGroup:
        initialData?.bloodGroup ||
        "",

      donationDate:
        initialData?.donationDate ||
        "",

      donationTime:
        initialData?.donationTime ||
        "",

      requestMessage:
        initialData?.requestMessage ||
        "",
    },
  });

  const selectedDistrict =
    watch("recipientDistrict");

  useEffect(() => {
    const loadLocation =
      async () => {
        try {
          const [
            districtRes,
            upazilaRes,
          ] =
            await Promise.all([
              fetch(
                "/data/districts.json"
              ),
              fetch(
                "/data/upazilas.json"
              ),
            ]);

          const districtData =
            await districtRes.json();

          const upazilaData =
            await upazilaRes.json();

          setDistricts(
            [...districtData].sort(
              (a, b) =>
                a.name.localeCompare(
                  b.name
                )
            )
          );

          setUpazilas(
            upazilaData
          );
        } catch {
          toast.error(
            "Failed to load location."
          );
        }
      };

    loadLocation();
  }, []);

  useEffect(() => {
    if (!selectedDistrict) {
      setFilteredUpazilas([]);

      setValue(
        "recipientUpazila",
        ""
      );

      return;
    }

    const filtered =
      upazilas.filter(
        (item) =>
          Number(
            item.district_id
          ) ===
          Number(
            selectedDistrict
          )
      );

    setFilteredUpazilas(
      filtered
    );

    if (!initialData) {
      setValue(
        "recipientUpazila",
        ""
      );
    }
  }, [
    selectedDistrict,
    upazilas,
    setValue,
    initialData,
  ]);

  const submitHandler = (
    data
  ) => {
    const district =
      districts.find(
        (item) =>
          Number(item.id) ===
          Number(
            data.recipientDistrict
          )
      );

    onSubmit({
      ...data,
      recipientDistrict:
        district?.name || "",
      donationStatus:
        initialData?.donationStatus ||
        "pending",
    });
  };
    return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="space-y-5"
    >
      {/* Requester Name */}

      <Input
        label="Requester Name"
        readOnly
        leftIcon={<User size={18} />}
        {...register("requesterName")}
      />

      {/* Requester Email */}

      <Input
        label="Requester Email"
        readOnly
        leftIcon={<Mail size={18} />}
        {...register("requesterEmail")}
      />

      {/* Recipient Name */}

      <Input
        label="Recipient Name"
        placeholder="Recipient Name"
        leftIcon={<User size={18} />}
        {...register("recipientName")}
        error={errors.recipientName?.message}
      />

      {/* District */}

      <div>
        <label className="mb-2 block text-sm font-medium">
          Recipient District
        </label>

        <div className="relative">

          <MapPin
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-red-500"
          />

          <select
            {...register(
              "recipientDistrict"
            )}
            className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 outline-none focus:border-red-500"
          >
            <option value="">
              Select District
            </option>

            {districts.map(
              (district) => (
                <option
                  key={district.id}
                  value={district.id}
                >
                  {district.name}
                </option>
              )
            )}
          </select>

        </div>

        {errors.recipientDistrict && (
          <p className="mt-1 text-sm text-red-500">
            {
              errors
                .recipientDistrict
                ?.message
            }
          </p>
        )}
      </div>

      {/* Upazila */}

      <div>

        <label className="mb-2 block text-sm font-medium">
          Recipient Upazila
        </label>

        <div className="relative">

          <MapPin
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-red-500"
          />

          <select
            {...register(
              "recipientUpazila"
            )}
            disabled={
              !selectedDistrict
            }
            className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 outline-none focus:border-red-500 disabled:bg-gray-100"
          >
            <option value="">
              Select Upazila
            </option>

            {filteredUpazilas.map(
              (upazila) => (
                <option
                  key={upazila.id}
                  value={
                    upazila.name
                  }
                >
                  {upazila.name}
                </option>
              )
            )}
          </select>

        </div>

        {errors.recipientUpazila && (
          <p className="mt-1 text-sm text-red-500">
            {
              errors
                .recipientUpazila
                ?.message
            }
          </p>
        )}
      </div>

      {/* Hospital */}

      <Input
        label="Hospital Name"
        placeholder="Dhaka Medical College Hospital"
        leftIcon={
          <Hospital size={18} />
        }
        {...register(
          "hospitalName"
        )}
        error={
          errors.hospitalName
            ?.message
        }
      />

      {/* Address */}

      <Input
        label="Full Address"
        placeholder="Full Address"
        leftIcon={
          <MapPin size={18} />
        }
        {...register(
          "fullAddress"
        )}
        error={
          errors.fullAddress
            ?.message
        }
      />

      {/* Blood Group */}

      <div>

        <label className="mb-2 block text-sm font-medium">
          Blood Group
        </label>

        <div className="relative">

          <Droplets
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-red-500"
          />

          <select
            {...register(
              "bloodGroup"
            )}
            className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 outline-none focus:border-red-500"
          >
            <option value="">
              Select Blood Group
            </option>

            {bloodGroups.map(
              (group) => (
                <option
                  key={group}
                  value={group}
                >
                  {group}
                </option>
              )
            )}
          </select>

        </div>

        {errors.bloodGroup && (
          <p className="mt-1 text-sm text-red-500">
            {
              errors.bloodGroup
                ?.message
            }
          </p>
        )}
      </div>

      {/* Date & Time */}

      <div className="grid gap-5 md:grid-cols-2">

        <Input
          label="Donation Date"
          type="date"
          leftIcon={
            <CalendarDays
              size={18}
            />
          }
          {...register(
            "donationDate"
          )}
          error={
            errors.donationDate
              ?.message
          }
        />

        <Input
          label="Donation Time"
          type="time"
          leftIcon={
            <Clock size={18} />
          }
          {...register(
            "donationTime"
          )}
          error={
            errors.donationTime
              ?.message
          }
        />

      </div>
            {/* Request Message */}

      <div>

        <label className="mb-2 block text-sm font-medium">
          Request Message
        </label>

        <div className="relative">

          <FileText
            size={18}
            className="absolute left-3 top-4 text-red-500"
          />

          <textarea
            rows={5}
            placeholder="Why do you need blood? Write details here..."
            {...register(
              "requestMessage"
            )}
            className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 outline-none focus:border-red-500"
          />

        </div>

        {errors.requestMessage && (
          <p className="mt-1 text-sm text-red-500">
            {
              errors
                .requestMessage
                ?.message
            }
          </p>
        )}

      </div>

      {/* Submit Button */}

      <Button
        type="submit"
        loading={loading}
        disabled={loading}
        className="w-full"
      >
        {initialData
          ? "Update Donation Request"
          : "Request Blood"}
      </Button>

    </form>
  );
}