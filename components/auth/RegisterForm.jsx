"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ImageIcon,
  MapPin,
  Droplets,
} from "lucide-react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

import { donorRegisterSchema } from "@/lib/validations/donor.schema";
import { uploadImage } from "@/lib/uploadImage";
import { signUp } from "@/lib/auth-client";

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

export default function DonorRegisterForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [avatar, setAvatar] =
    useState("");

  const [uploading, setUploading] =
    useState(false);

  const [districtsList, setDistrictsList] =
    useState([]);

  const [allUpazilas, setAllUpazilas] =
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
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    resolver: zodResolver(
      donorRegisterSchema
    ),

    defaultValues: {
      name: "",
      email: "",
      avatar: "",
      bloodGroup: "",
      district: "",
      upazila: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const selectedDistrict =
    watch("district");

  useEffect(() => {
    const loadGeographicalData =
      async () => {
        try {
          const [
            districtsRes,
            upazilasRes,
          ] =
            await Promise.all([
              fetch(
                "/data/districts.json"
              ),
              fetch(
                "/data/upazilas.json"
              ),
            ]);

          if (
            !districtsRes.ok ||
            !upazilasRes.ok
          ) {
            throw new Error(
              "Failed to load location data."
            );
          }

          const districts =
            await districtsRes.json();

          const upazilas =
            await upazilasRes.json();

          setDistrictsList(
            [...districts].sort(
              (a, b) =>
                a.name.localeCompare(
                  b.name
                )
            )
          );

          setAllUpazilas(
            upazilas
          );
        } catch (error) {
          console.error(
            error
          );

          toast.error(
            "Failed to load location data."
          );
        }
      };

    loadGeographicalData();
  }, []);

  useEffect(() => {
    if (!selectedDistrict) {
      setFilteredUpazilas(
        []
      );

      setValue(
        "upazila",
        ""
      );

      return;
    }

    const filtered =
      allUpazilas.filter(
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

    setValue(
      "upazila",
      ""
    );
  }, [
    selectedDistrict,
    allUpazilas,
    setValue,
  ]);

  const handleAvatarUpload =
    async (e) => {
      const file =
        e.target.files?.[0];

      if (!file) return;

      try {
        setUploading(
          true
        );

        const imageUrl =
          await uploadImage(
            file
          );

        setAvatar(
          imageUrl
        );

        setValue(
          "avatar",
          imageUrl,
          {
            shouldValidate: true,
          }
        );

        toast.success(
          "Avatar uploaded successfully."
        );
      } catch (error) {
        console.error(
          error
        );

        toast.error(
          "Image upload failed."
        );
      } finally {
        setUploading(
          false
        );
      }
    };

 const onSubmit = async (data) => {
  try {
const result = await signUp.email({
  name: data.name,
  email: data.email,
  password: data.password,
  image: data.avatar,
  role: "donor",
});

    if (result.error) {
      toast.error(result.error.message);
      return;
    }

    const district = districtsList.find(
      (item) =>
        Number(item.id) ===
        Number(data.district)
    );

    const donorData = {
      name: data.name,
      email: data.email,
      avatar: data.avatar,
      bloodGroup: data.bloodGroup,
      district: district?.name || "",
      upazila: data.upazila,
    };

    console.log(donorData);

    // Next Step:
    // await axios.post("/api/donor/register", donorData);

    toast.success(
      "Account Created Successfully"
    );

    reset();

    setAvatar("");

    router.push("/");
  } catch (error) {
    console.error(error);
    toast.error("Registration Failed");
  }
};

  return (
    <>
      <h2 className="text-4xl font-bold">
        Become a Blood Donor
      </h2>

      <p className="mt-2 mb-8 text-gray-500">
        Register yourself and
        help save lives.
      </p>

      <form
        onSubmit={handleSubmit(
          onSubmit
        )}
        className="space-y-5"
      >
                {/* Full Name */}
        <Input
          label="Full Name"
          placeholder="Enter your full name"
          leftIcon={<User size={18} />}
          {...register("name")}
          error={errors.name?.message}
        />

        {/* Email */}
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          leftIcon={<Mail size={18} />}
          {...register("email")}
          error={errors.email?.message}
        />

        {/* Avatar Upload */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Profile Avatar
          </label>

          <label className="flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-dashed border-gray-300 p-5 transition hover:border-red-500 hover:bg-red-50">
            <ImageIcon size={20} />

            <span className="text-sm">
              {uploading
                ? "Uploading..."
                : avatar
                ? "Change Avatar"
                : "Upload Avatar"}
            </span>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarUpload}
            />
          </label>

          {avatar && (
            <div className="mt-4 flex justify-center">
              <img
                src={avatar}
                alt="Avatar"
                className="h-24 w-24 rounded-full border-4 border-red-500 object-cover"
              />
            </div>
          )}

          {errors.avatar && (
            <p className="mt-2 text-sm text-red-500">
              {errors.avatar.message}
            </p>
          )}
        </div>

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
              {...register("bloodGroup")}
              className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 outline-none focus:border-red-500"
            >
              <option value="">
                Select Blood Group
              </option>

              {bloodGroups.map((group) => (
                <option
                  key={group}
                  value={group}
                >
                  {group}
                </option>
              ))}
            </select>
          </div>

          {errors.bloodGroup && (
            <p className="mt-1 text-sm text-red-500">
              {errors.bloodGroup.message}
            </p>
          )}
        </div>

        {/* District */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            District
          </label>

          <div className="relative">
            <MapPin
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-red-500"
            />

            <select
              {...register("district")}
              className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 outline-none focus:border-red-500"
            >
              <option value="">
                Select District
              </option>

              {districtsList.map((district) => (
                <option
                  key={district.id}
                  value={district.id}
                >
                  {district.name}
                </option>
              ))}
            </select>
          </div>

          {errors.district && (
            <p className="mt-1 text-sm text-red-500">
              {errors.district.message}
            </p>
          )}
        </div>

        {/* Upazila */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Upazila
          </label>

          <div className="relative">
            <MapPin
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-red-500"
            />

            <select
              {...register("upazila")}
              disabled={!selectedDistrict}
              className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 outline-none focus:border-red-500 disabled:cursor-not-allowed disabled:bg-gray-100"
            >
              <option value="">
                Select Upazila
              </option>

              {filteredUpazilas.map((upazila) => (
                <option
                  key={upazila.id}
                  value={upazila.name}
                >
                  {upazila.name}
                </option>
              ))}
            </select>
          </div>

          {errors.upazila && (
            <p className="mt-1 text-sm text-red-500">
              {errors.upazila.message}
            </p>
          )}
        </div>

        {/* Password */}
        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          leftIcon={<Lock size={18} />}
          rightIcon={
            showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )
          }
          onRightIconClick={() =>
            setShowPassword(!showPassword)
          }
          {...register("password")}
          error={errors.password?.message}
        />

        {/* Confirm Password */}
        <Input
          label="Confirm Password"
          type={
            showConfirmPassword
              ? "text"
              : "password"
          }
          placeholder="Confirm your password"
          leftIcon={<Lock size={18} />}
          rightIcon={
            showConfirmPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )
          }
          onRightIconClick={() =>
            setShowConfirmPassword(
              !showConfirmPassword
            )
          }
          {...register("confirmPassword")}
          error={
            errors.confirmPassword?.message
          }
        />
                {/* Terms & Conditions */}
        <div>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              {...register("terms")}
              className="mt-1 h-4 w-4 accent-red-600"
            />

            <span className="text-sm text-gray-600">
              I agree to the{" "}
              <Link
                href="/terms"
                className="font-medium text-red-600 hover:underline"
              >
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-red-600 hover:underline"
              >
                Privacy Policy
              </Link>
            </span>
          </label>

          {errors.terms && (
            <p className="mt-2 text-sm text-red-500">
              {errors.terms.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          loading={isSubmitting || uploading}
          disabled={isSubmitting || uploading}
          className="w-full"
        >
          {uploading
            ? "Uploading Avatar..."
            : isSubmitting
            ? "Creating Account..."
            : "Become a Donor"}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-red-600 hover:underline"
        >
          Login
        </Link>
      </p>
    </>
  );
}