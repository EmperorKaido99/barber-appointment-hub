import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ChevronRight, Clock, User, Phone, Mail, Check, MessageCircle } from "lucide-react";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Service {
  name: string;
  price: string;
  duration: string;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
}

// Saturday: 9am - 6pm
const saturdayTimeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", 
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"
];

// Monday - Friday: 6pm - 7pm (evening only)
const weekdayTimeSlots = ["18:00", "18:30"];

const getTimeSlotsForDate = (date: Date | undefined): string[] => {
  if (!date) return [];
  const dayOfWeek = date.getDay();
  // Saturday = 6
  if (dayOfWeek === 6) {
    return saturdayTimeSlots;
  }
  // Monday - Friday = 1-5
  if (dayOfWeek >= 1 && dayOfWeek <= 5) {
    return weekdayTimeSlots;
  }
  return [];
};

const BookingModal = ({ isOpen, onClose, service }: BookingModalProps) => {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const sendToWhatsApp = async () => {
    if (!service || !selectedDate || !selectedTime) return;

    setIsSubmitting(true);
    const formattedDate = format(selectedDate, "EEEE, MMMM d, yyyy");
    const isoDate = format(selectedDate, "yyyy-MM-dd");

    // Save booking to database
    const { error } = await supabase.from("bookings").insert({
      customer_name: formData.name,
      customer_phone: formData.phone,
      customer_email: formData.email,
      service_name: service.name,
      service_price: service.price,
      appointment_date: isoDate,
      appointment_time: selectedTime,
      status: "pending",
    });

    setIsSubmitting(false);

    if (error) {
      toast.error("Could not save booking. Please try again.");
      return;
    }

    const message = `🔔 *NEW BOOKING REQUEST*

👤 Customer: ${formData.name}
📞 Phone: ${formData.phone}
📧 Email: ${formData.email}

🔧 Service: ${service.name}
💰 Price: ${service.price}
📅 Date: ${formattedDate}
⏰ Time: ${selectedTime}

📍 Sent from website
✅ Please confirm!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = "27823025593";

    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    setIsSuccess(true);
  };

  const handleClose = () => {
    setStep(1);
    setSelectedDate(undefined);
    setSelectedTime(null);
    setFormData({ name: "", phone: "", email: "" });
    setIsSuccess(false);
    onClose();
  };

  const isStep1Valid = selectedDate !== undefined;
  const isStep2Valid = selectedTime !== null;
  const isStep3Valid = formData.name && formData.phone && formData.email;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border p-0 overflow-hidden">
        {!isSuccess ? (
          <>
            {/* Header */}
            <DialogHeader className="px-6 pt-6 pb-4 border-b border-border">
              <DialogTitle className="font-display text-2xl text-foreground">
                Book Your Appointment
              </DialogTitle>
              {service && (
                <div className="flex items-center gap-3 mt-3 text-sm">
                  <span className="gradient-accent text-primary-foreground px-3 py-1 rounded-full font-medium">
                    {service.name}
                  </span>
                  <span className="text-accent font-bold">{service.price}</span>
                </div>
              )}
            </DialogHeader>

            {/* Progress Steps */}
            <div className="px-6 py-4 flex items-center justify-center gap-2">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      s === step
                        ? "gradient-accent text-primary-foreground"
                        : s < step
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {s < step ? <Check className="h-4 w-4" /> : s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`w-12 h-0.5 mx-2 transition-all duration-300 ${
                        s < step ? "bg-accent" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Step Content */}
            <div className="px-6 pb-6">
              {/* Step 1: Select Date */}
              {step === 1 && (
                <div className="animate-fade-in">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Select a Date
                  </h3>
                  <div className="flex justify-center">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date() || date.getDay() === 0}
                      className="rounded-lg border border-border"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Select Time */}
              {step === 2 && (
                <div className="animate-fade-in">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Select a Time
                  </h3>
                  {selectedDate && (
                    <p className="text-muted-foreground text-sm mb-4">
                      {format(selectedDate, "EEEE, MMMM d, yyyy")}
                    </p>
                  )}
                  <div className="grid grid-cols-4 gap-2 max-h-[240px] overflow-y-auto pr-2">
                    {getTimeSlotsForDate(selectedDate).map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 px-3 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-1 ${
                          selectedTime === time
                            ? "gradient-accent text-primary-foreground"
                            : "bg-muted text-foreground hover:bg-primary/20"
                        }`}
                      >
                        <Clock className="h-3 w-3" />
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Contact Details */}
              {step === 3 && (
                <div className="animate-fade-in space-y-4">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Your Details
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your name"
                        className="bg-muted border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-foreground flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Enter your phone number"
                        className="bg-muted border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Enter your email"
                        className="bg-muted border-border"
                      />
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-2">Booking Summary</h4>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p><span className="text-foreground">{service?.name}</span> - {service?.price}</p>
                      <p>{selectedDate && format(selectedDate, "EEEE, MMMM d, yyyy")} at {selectedTime}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
                {step > 1 ? (
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back
                  </button>
                ) : (
                  <div />
                )}
                {step < 3 ? (
                  <button
                    onClick={handleNext}
                    disabled={step === 1 ? !isStep1Valid : !isStep2Valid}
                    className="gradient-accent text-primary-foreground px-6 py-2.5 rounded-full font-semibold text-sm uppercase tracking-wide btn-glow transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    onClick={sendToWhatsApp}
                    disabled={!isStep3Valid || isSubmitting}
                    className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-2.5 rounded-full font-semibold text-sm uppercase tracking-wide transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {isSubmitting ? "Saving..." : "Confirm Booking"}
                  </button>
                )}
              </div>
            </div>
          </>
        ) : (
          /* Success State */
          <div className="p-8 text-center animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full gradient-accent flex items-center justify-center">
              <Check className="h-10 w-10 text-primary-foreground" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">
              Booking Confirmed!
            </h3>
            <p className="text-muted-foreground mb-6">
              Your appointment has been scheduled. You'll receive a confirmation soon.
            </p>
            <div className="p-4 rounded-lg bg-muted/50 border border-border text-left mb-6">
              <div className="text-sm space-y-2">
                <p><span className="text-muted-foreground">Service:</span> <span className="text-foreground font-medium">{service?.name}</span></p>
                <p><span className="text-muted-foreground">Date:</span> <span className="text-foreground font-medium">{selectedDate && format(selectedDate, "EEEE, MMMM d, yyyy")}</span></p>
                <p><span className="text-muted-foreground">Time:</span> <span className="text-foreground font-medium">{selectedTime}</span></p>
                <p><span className="text-muted-foreground">Price:</span> <span className="text-accent font-bold">{service?.price}</span></p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="gradient-accent text-primary-foreground px-8 py-3 rounded-full font-semibold uppercase tracking-wide btn-glow transition-all duration-300 hover:scale-105"
            >
              Done
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
