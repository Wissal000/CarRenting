// BookingModal.jsx
import React from "react";
import { format } from "date-fns";
import { Calendar } from "../../components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../components/ui/popover";
import { Button } from "../../components/ui/button";

export default function BookingModal({
  showModal,
  setShowModal,
  selectedCar,
  formData,
  handleChange,
  handleBooking,
}) {
  const [step, setStep] = React.useState(1);

  const [startDate, setStartDate] = React.useState(
    formData.startDate ? new Date(formData.startDate) : undefined,
  );
  const [endDate, setEndDate] = React.useState(
    formData.endDate ? new Date(formData.endDate) : undefined,
  );

  React.useEffect(() => {
    if (!showModal) setStep(1);
  }, [showModal]);

  if (!showModal || !selectedCar) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-[640px] max-w-full rounded-2xl bg-[#FBF8F4] border border-[#E6DCCF] shadow-xl overflow-hidden">
        {/* Top progress */}
        <div className="px-6 pt-5">
          <div className="flex items-center justify-between text-xs text-[#8a7c6d] mb-2">
            <span>Customer</span>
            <span>Dates</span>
            <span>Confirm</span>
          </div>

          <div className="h-1.5 rounded-full bg-[#efe6da] overflow-hidden">
            <div
              className="h-full bg-[#c8a78e] transition-all"
              style={{
                width: step === 1 ? "33%" : step === 2 ? "66%" : "100%",
              }}
            />
          </div>
        </div>

        {/* Header */}
        <div className="px-6 pt-4 pb-3 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#9b8d7f]">Booking</p>
            <h2 className="text-sm font-semibold text-[#4f453c]">
              {selectedCar.brand} {selectedCar.model}
            </h2>
          </div>

          <button
            onClick={() => setShowModal(false)}
            className="text-[#6b5c4d] hover:text-black"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 min-h-[300px]">
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#4f453c]">
                Your information
              </p>

              <input
                type="text"
                name="fullName"
                placeholder="Full name"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#e3d7c8] px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-[#c8a78e] outline-none"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="rounded-lg border border-[#e3d7c8] px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-[#c8a78e] outline-none"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={10}
                  className="rounded-lg border border-[#e3d7c8] px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-[#c8a78e] outline-none"
                />
              </div>

              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#e3d7c8] px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-[#c8a78e] outline-none"
              />

              <input
                type="text"
                name="licenseNo"
                placeholder="Driving license number"
                value={formData.licenseNo}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#e3d7c8] px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-[#c8a78e] outline-none"
              />
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-5">
              <p className="text-sm font-semibold text-[#4f453c]">
                Choose rental dates
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-[#e3d7c8] rounded-lg px-3 py-2 bg-white">
                  <p className="text-xs text-[#8a7c6d] mb-1">Pick-up</p>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-between border-none px-0 text-left text-sm font-normal text-[#4f453c] hover:bg-transparent"
                      >
                        {startDate ? (
                          format(startDate, "PPP")
                        ) : (
                          <span className="text-[#b1a395]">Select date</span>
                        )}
                      </Button>
                    </PopoverTrigger>

                    <PopoverContent className="p-0 rounded-xl border border-gray-200">
                      <Calendar
                        mode="single"
                        selected={startDate}
                        disabled={(date) => date < new Date().setHours(0, 0, 0, 0)} // disable past dates
                        onSelect={(date) => {
                          setStartDate(date);
                          if (!date) return;
                          handleChange({
                            target: {
                              name: "startDate",
                              value: date.toISOString().split("T")[0],
                            },
                          });
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="border border-[#e3d7c8] rounded-lg px-3 py-2 bg-white">
                  <p className="text-xs text-[#8a7c6d] mb-1">Return</p>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-between border-none px-0 text-left text-sm font-normal text-[#4f453c] hover:bg-transparent"
                      >
                        {endDate ? (
                          format(endDate, "PPP")
                        ) : (
                          <span className="text-[#b1a395]">Select date</span>
                        )}
                      </Button>
                    </PopoverTrigger>

                    <PopoverContent className="p-0 rounded-xl border border-gray-200">
                      <Calendar
                        mode="single"
                        selected={endDate}
                        disabled={(date) =>
                          startDate ? date < startDate : false
                        }
                        onSelect={(date) => {
                          setEndDate(date);
                          if (!date) return;
                          handleChange({
                            target: {
                              name: "endDate",
                              value: date.toISOString().split("T")[0],
                            },
                          });
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-4 text-sm text-[#6b5c4d]">
              <p className="text-sm font-semibold text-[#4f453c]">
                Review your booking
              </p>

              <div className="space-y-2">
                <div>
                  <span className="font-medium text-[#99561e]">Name:</span>{" "}
                  {formData.fullName || "-"}
                </div>
                <div>
                  <span className="font-medium text-[#99561e]">Email:</span>{" "}
                  {formData.email || "-"}
                </div>
                <div>
                  <span className="font-medium text-[#99561e]">Phone:</span>{" "}
                  {formData.phone || "-"}
                </div>
                <div>
                  <span className="font-medium text-[#99561e]">Car:</span> {selectedCar.brand}{" "}
                  {selectedCar.model}
                </div>
                <div>
                  <span className="font-medium text-[#99561e]">From:</span>{" "}
                  {startDate ? format(startDate, "PPP") : "-"}
                </div>
                <div>
                  <span className="font-medium text-[#99561e]">To:</span>{" "}
                  {endDate ? format(endDate, "PPP") : "-"}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E6DCCF] bg-white flex items-center justify-between gap-3">
          <button
            onClick={() =>
              step === 1 ? setShowModal(false) : setStep(step - 1)
            }
            className="px-4 py-2 rounded-lg border border-[#d8cbbb] text-sm text-[#6b5c4d] hover:bg-[#f4ede4]"
          >
            {step === 1 ? "Cancel" : "Back"}
          </button>

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-5 py-2 rounded-lg bg-[#c8a78e] text-white text-sm font-semibold hover:bg-[#bfa187] transition"
            >
              Continue
            </button>
          ) : (
            <button
              onClick={handleBooking}
              className="px-6 py-2 rounded-lg bg-[#c8a78e] text-white text-sm font-semibold hover:bg-[#bfa187] transition"
            >
              Confirm booking
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
