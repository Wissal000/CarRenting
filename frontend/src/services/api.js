import axios from "axios";

/* ======================================================
   Axios base instance (http-only cookies enabled)
====================================================== */

const API_BASE_URL = "http://localhost:8000/api";

export const API = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // IMPORTANT for http-only cookies
});

// ✅ add this ONLY ONCE here
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // token expired / not authenticated
      window.location.href = "/auth";
    }

    return Promise.reject(error);
  }
);

/* ======================================================
   AUTH
====================================================== */

export const loginUser = async ({ identifier, password }) => {
  const { data } = await API.post("/auth/login", {
    identifier,
    password,
  });

  return data;
};

export const registerUser = async (formData) => {
  const { data } = await API.post("/auth/register", formData);
  return data;
};

/* ======================================================
   CARS
====================================================== */

export const createCar = (formData) => {
  return axios.post(`${API_BASE_URL}/cars`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const updateCar = async (id, formData) => {
  const res = await axios.put(`${API_BASE_URL}/cars/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

export const deleteCar = async (id) => {
  try {
    await axios.delete(`${API_BASE_URL}/cars/${id}`);
    return true;
  } catch (err) {
    console.error("Failed to delete car:", err);
    throw err;
  }
};

export const getAllCars = async () => {
  try {
    const res = await axios.get(`${API_BASE_URL}/cars`);
    return res.data;
  } catch (err) {
    console.error("Failed to fetch cars:", err);
    throw err;
  }
};

export const getCarById = async (id) => {
  const res = await API.get(`/cars/${id}`);
  return res.data;
};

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

export const toggleCarAvailability = async (carId, isAvailable) => {
  try {
    const res = await API.patch(`/cars/status/${carId}`, {
      isAvailable: !isAvailable,
    });

    return res.data;
  } catch (err) {
    console.error("Failed to toggle car availability:", err);
    throw err;
  }
};

/* ======================================================
   FAVORITES
====================================================== */

export const getFavouriteCars = async () => {
  const res = await API.get(`/favorites`);
  return res.data;
};

export const getUserFavorites = async () => {
  const res = await API.get(`/favorites`, { withCredentials: true });
  return res.data.map((c) => c.id);
};

export const toggleFavouriteCar = async (carId, isFavourite) => {
  const res = await API.post(`/favorites/${carId}`, {
    favourite: !isFavourite,
  }, { withCredentials: true });

  return res.data;
};

export const removeFavouriteCar = async (carId) => {
  await API.delete(`/favorites/${carId}`, { withCredentials: true });
  return true;
};

/* ======================================================
   DASHBOARD COUNTERS
====================================================== */

export const getCarsCount = () => axios.get(`${API_BASE_URL}/cars/count`);

export const getBookingsCount = () => axios.get(`${API_BASE_URL}/bookings/count`);

export const getUsersCount = () => axios.get(`${API_BASE_URL}/auth/count`);

/* ======================================================
   BOOKINGS
====================================================== */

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
  const res = await API.get(`/bookings/me`);
  return res.data;
};

// Book a car
export const bookCar = async (carId, bookingData) => {
  const res = await API.post(`/bookings`, {
    ...bookingData,
    carId,
  });

  return res.data;
};

export const updateBookingStatusById = async (bookingId, status) => {
  const res = await axios.patch(`${API_BASE_URL}/bookings/${bookingId}/status`, {
    status,
  });

  return res.data;
};

export const getCompletedRevenue = async () => {
  const res = await axios.get(`${API_BASE_URL}/bookings/revenue`);
  return res.data;
};

/* ======================================================
   MAINTENANCE
====================================================== */

export const getAllMaintenance = async () => {
  const res = await axios.get(`${API_BASE_URL}/maintenance`);
  return res.data;
};

export const createMaintenance = async (data) => {
  const res = await axios.post(`${API_BASE_URL}/maintenance`, data);
  return res.data;
};

export const updateMaintenance = async (id, data) => {
  const res = await axios.put(`${API_BASE_URL}/maintenance/${id}`, data);
  return res.data;
};

export const deleteMaintenance = async (id) => {
  await axios.delete(`${API_BASE_URL}/maintenance/${id}`);
  return true;
};
