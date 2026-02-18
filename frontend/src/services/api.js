import axios from "axios";

const API_BASE_URL = "http://localhost:8000/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/* ===================== AUTHENTICATION ===================== */
// Auth APIs
export const loginUser = async ({ identifier, password }) => {
  const res = await axios.post(`${API_BASE_URL}/auth/login`, {
    identifier,
    password,
  });
  return res.data; // { token, username, ... }
};

export const registerUser = async (formData) => {
  const res = await axios.post(`${API_BASE_URL}/auth/register`, formData);
  return res.data;
};

/* ===================== CARS ===================== */
// Create a new car
export const createCar = (formData) => {
  return axios.post(`${API_BASE_URL}/cars`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
// Delete a car
export const deleteCar = async (id) => {
  try {
    await axios.delete(`${API_BASE_URL}/cars/${id}`);
    return true;
  } catch (err) {
    console.error("Failed to delete car:", err);
    throw err;
  }
};
// Update a car
export const updateCar = async (id, formData) => {
  const res = await axios.put(`${API_BASE_URL}/cars/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};
// Fetch all cars
export const getAllCars = async () => {
  try {
    const res = await axios.get(`${API_BASE_URL}/cars`);
    return res.data; // return the car array
  } catch (err) {
    console.error("Failed to fetch cars:", err);
    throw err;
  }
};

// Get car by ID
export const getCarById = async (id) => {
  const res = await axios.get(`${API_BASE_URL}/cars/${id}`);
  return res.data;
};

// Fetch available cars (with filters)
export const getAvailableCars = async (brand, minPrice, maxPrice) => {
  const res = await axios.get(`${API_BASE_URL}/cars/available`, {
    params: {
      brand: brand || undefined,
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
    },
  });

  return res.data;
};

// Fetch favourite cars
export const getFavouriteCars = async (token) => {
  if (!token) throw new Error("No token provided");

  const res = await axios.get(`${API_BASE_URL}/favorites`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data; // return the array of favourite cars
};
// Toggle favourite status of a car
export const toggleFavouriteCar = async (carId, isFavourite) => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Not authenticated");

  const res = await axios.post(
    `${API_BASE_URL}/favorites/${carId}`,
    { favourite: !isFavourite },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return res.data;
};
// Remove a car from favourites
export const removeFavouriteCar = async (carId, token) => {
  if (!token) throw new Error("No token provided");

  await axios.delete(`${API_BASE_URL}/favorites/${carId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return true; // optional, just to confirm success
};

// Fetch favourite cars
export const getUserFavorites = async () => {
  const res = await axios.get(`${API_BASE_URL}/favorites`, {
    headers: getAuthHeaders(),
  });
  return res.data.map((c) => c.id); // only return IDs
};

const API = axios.create({
  baseURL: "http://localhost:8000/api",
});

/* -------- dashboard counters -------- */

export const getCarsCount = () => API.get("/cars/count");

export const getBookingsCount = () => API.get("/bookings/count");

export const getUsersCount = () => API.get("/auth/count");

export default API;

export const toggleCarAvailability = async (carId, isAvailable) => {
  try {
    const res = await axios.patch(`${API_BASE_URL}/cars/status/${carId}`, {
      isAvailable: !isAvailable,
    });
    return res.data; // optional: return updated car if API sends it
  } catch (err) {
    console.error("Failed to toggle car availability:", err);
    throw err;
  }
};

/* ===================== BOOKINGS ===================== */
// Fetch all bookings with optional filters
export const getAllBookings = async (filters = {}) => {
  try {
    // Build query params
    const query = new URLSearchParams();

    if (filters.status) query.append("status", filters.status);
    if (filters.carBrand) query.append("carBrand", filters.carBrand); // <-- filter by brand
    if (filters.startDate) query.append("startDate", filters.startDate);
    if (filters.endDate) query.append("endDate", filters.endDate);

    const url = `${API_BASE_URL}/bookings${query.toString() ? `?${query}` : ""}`;

    const res = await axios.get(url);
    return res.data; // return bookings array
  } catch (err) {
    console.error("Error fetching bookings:", err);
    throw err;
  }
};

export const getMyBookings = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${API_BASE_URL}/bookings/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// Book a car
export const bookCar = async (carId, bookingData) => {
  const res = await axios.post(
    `${API_BASE_URL}/bookings`,
    { ...bookingData, carId },
    { headers: getAuthHeaders() },
  );
  return res.data;
};
// Update booking status (admin only)
export const updateBookingStatusById = async (bookingId, status) => {
  const res = await axios.patch(
    `${API_BASE_URL}/bookings/${bookingId}/status`,
    { status },
  );
  return res.data;
};

// Get total revenue of completed bookings
export const getCompletedRevenue = async () => {
  const res = await axios.get(`${API_BASE_URL}/bookings/revenue`);
  return res.data; // { totalRevenue: number }
}

export const getAllMaintenance = () =>
  axios.get(`${API_BASE_URL}/maintenance`);

export const createMaintenance = (data) =>
  axios.post(`${API_BASE_URL}/maintenance`, data);

export const deleteMaintenance = (id) =>
  axios.delete(`${API_BASE_URL}/maintenance/${id}`);
