import axiosInstance from "@/lib/axios";

export const createDonation =
  async (data) => {
    const res =
      await axiosInstance.post(
        "/donations",
        data
      );

    return res.data;
  };

export const getRecentDonations =
  async (requesterId) => {
    const res =
      await axiosInstance.get(
        `/donations/recent/${requesterId}`
      );

    return res.data;
  };

export const getMyDonations =
  async (
    requesterId,
    params = {}
  ) => {
    const res =
      await axiosInstance.get(
        `/donations/my/${requesterId}`,
        {
          params,
        }
      );

    return res.data;
  };

export const getDonationById =
  async (id) => {
    const res =
      await axiosInstance.get(
        `/donations/${id}`
      );

    return res.data;
  };

export const updateDonation =
  async (id, data) => {
    const res =
      await axiosInstance.patch(
        `/donations/${id}`,
        data
      );

    return res.data;
  };

export const updateDonationStatus =
  async (
    id,
    donationStatus
  ) => {
    const res =
      await axiosInstance.patch(
        `/donations/status/${id}`,
        {
          donationStatus,
        }
      );

    return res.data;
  };

export const deleteDonation =
  async (id) => {
    const res =
      await axiosInstance.delete(
        `/donations/${id}`
      );

    return res.data;
  };