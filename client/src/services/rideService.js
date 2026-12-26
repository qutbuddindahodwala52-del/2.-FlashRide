import api from "./api";

// Create Ride
export const createRide = async (rideData, token) => {
  const response = await api.post("/rides", rideData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Get My Rides
export const getMyRides = async (token) => {
  const response = await api.get("/rides/my-rides", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Get Available Rides
export const getAvailableRides = async (token) => {
  const response = await api.get("/rides/available", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Get Accepted Rides
export const getMyAcceptedRides = async (token) => {
  const response = await api.get("/rides/accepted", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Complete Ride
export const completeRide = async (rideId, token) => {
  const response = await api.put(
    `/rides/complete/${rideId}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Cancel Ride
export const cancelRide = async (rideId, token) => {
  const response = await api.put(
    `/rides/cancel/${rideId}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Get Ride History
export const getRideHistory = async (token) => {
  const response = await api.get("/rides/history", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Get Driver Completed Rides
export const getMyCompletedRides = async (token) => {
  const response = await api.get("/rides/completed", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};