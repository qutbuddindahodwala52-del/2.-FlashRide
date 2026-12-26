import api from "./api";

// Create Driver Offer
export const createOffer = async (offerData, token) => {
  const response = await api.post("/offers", offerData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Get Offers for a Ride
export const getRideOffers = async (rideId, token) => {
  const response = await api.get(`/offers/ride/${rideId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Accept Driver Offer
export const acceptOffer = async (offerId, token) => {
  const response = await api.put(
    `/offers/accept/${offerId}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Get My Offers (Driver)
export const getMyOffers = async (token) => {
  const response = await api.get("/offers/my-offers", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};