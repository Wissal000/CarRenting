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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
      <div className="w-[640px] max-w-full rounded-2xl bg-[#FCF7F0] border border-[#E1D8CC] shadow-xl overflow-hidden">
        {/* Top progress */}
        <div className="px-6 pt-5">
          <div className="flex items-center justify-between text-xs text-[#291a0a] mb-2">
            <span>Customer</span>
            <span>Dates</span>
            <span>Confirm</span>
          </div>

          <div className="h-1.5 rounded-full bg-[#EDE3D8] overflow-hidden">
            <div
              className="h-full bg-[#D4AF37] transition-all"
              style={{
                width: step === 1 ? "33%" : step === 2 ? "66%" : "100%",
              }}
            />
          </div>
        </div>

        {/* Header */}
        <div className="px-6 pt-4 pb-3 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#39240b]">Booking</p>
            <h2 className="text-sm font-semibold text-[#4F453C]">
              {selectedCar.brand} {selectedCar.model}
            </h2>
          </div>

          <button
            onClick={() => setShowModal(false)}
            className="text-[#6B5C4D] hover:text-[#4F453C] font-bold"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 min-h-[300px]">
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#4F453C]">
                Your information
              </p>

              <input
                type="text"
                name="fullName"
                placeholder="Full name"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#DDD1C1] px-3 py-2 text-sm bg-white focus:ring-2 text-[#21180d] focus:ring-[#D4AF37] outline-none placeholder-[#B7A893]"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="rounded-lg border border-[#DDD1C1] px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-[#D4AF37] outline-none placeholder-[#B7A893]"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={10}
                  className="rounded-lg border border-[#DDD1C1] px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-[#D4AF37] outline-none placeholder-[#B7A893]"
                />
              </div>

              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#DDD1C1] px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-[#D4AF37] outline-none placeholder-[#B7A893]"
              />

              <input
                type="text"
                name="licenseNo"
                placeholder="Driving license number"
                value={formData.licenseNo}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#DDD1C1] px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-[#D4AF37] outline-none placeholder-[#B7A893]"
              />
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <p className="text-sm font-semibold text-[#4F453C]">
                Choose rental dates
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Pick-up */}
                <div className="border border-[#DDD1C1] rounded-xl px-4 py-3 bg-white shadow-sm hover:shadow-md transition">
                  <p className="text-xs text-[#9C8F81] mb-2 font-medium">
                    Pick-up
                  </p>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-between border-none px-0 text-left text-sm font-normal text-[#4F453C] hover:bg-transparent placeholder-[#B7A893]"
                      >
                        {startDate ? (
                          format(startDate, "PPP")
                        ) : (
                          <span className="text-[#B7A893]">Select date</span>
                        )}
                      </Button>
                    </PopoverTrigger>

                    <PopoverContent className="p-2 rounded-xl border border-[#DDD1C1] shadow-lg bg-white">
                      <Calendar
                        mode="single"
                        selected={startDate}
                        disabled={(date) =>
                          date < new Date().setHours(0, 0, 0, 0)
                        }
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

                {/* Return */}
                <div className="border border-[#DDD1C1] rounded-xl px-4 py-3 bg-white shadow-sm hover:shadow-md transition">
                  <p className="text-xs text-[#9C8F81] mb-2 font-medium">
                    Return
                  </p>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-between border-none px-0 text-left text-sm font-normal text-[#4F453C] hover:bg-transparent placeholder-[#B7A893]"
                      >
                        {endDate ? (
                          format(endDate, "PPP")
                        ) : (
                          <span className="text-[#B7A893]">Select date</span>
                        )}
                      </Button>
                    </PopoverTrigger>

                    <PopoverContent className="p-2 rounded-xl border border-[#DDD1C1] shadow-lg bg-white">
                      <Calendar
                        mode="single"
                        selected={endDate}
                        disabled={(date) =>
                          date < new Date().setHours(0, 0, 0, 0) ||
                          (startDate && date < startDate)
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
            <div className="space-y-4 text-sm text-[#6B5C4D]">
              <p className="text-sm font-bold text-[#4F453C]">
                Review your booking
              </p>

              <div className="space-y-2">
                <div>
                  <span className="font-medium text-[#332313]">Name:</span>{" "}
                  {formData.fullName || "-"}
                </div>
                <div>
                  <span className="font-medium text-[#332313]">Email:</span>{" "}
                  {formData.email || "-"}
                </div>
                <div>
                  <span className="font-medium text-[#332313]">Phone:</span>{" "}
                  {formData.phone || "-"}
                </div>
                <div>
                  <span className="font-medium text-[#332313]">Car:</span>{" "}
                  {selectedCar.brand} {selectedCar.model}
                </div>
                <div>
                  <span className="font-medium text-[#332313]">From:</span>{" "}
                  {startDate ? format(startDate, "PPP") : "-"}
                </div>
                <div>
                  <span className="font-medium text-[#332313]">To:</span>{" "}
                  {endDate ? format(endDate, "PPP") : "-"}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E1D8CC] bg-white flex items-center justify-between gap-3">
          <button
            onClick={() =>
              step === 1 ? setShowModal(false) : setStep(step - 1)
            }
            className="px-4 py-2 rounded-lg border border-[#2f271c] text-sm text-[#6B5C4D] hover:bg-[#F4ECE1]"
          >
            {step === 1 ? "Cancel" : "Back"}
          </button>

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-5 py-2 rounded-lg bg-[#D4AF37] text-white text-sm font-semibold hover:bg-[#C89E34] transition border border-[#2f271c]"
            >
              Continue
            </button>
          ) : (
            <button
              onClick={handleBooking}
              className="px-6 py-2 rounded-lg bg-[#D4AF37] text-white text-sm font-semibold hover:bg-[#C89E34] transition"
            >
              Confirm booking
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
