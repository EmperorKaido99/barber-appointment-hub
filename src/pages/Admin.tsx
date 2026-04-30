import { useEffect, useState, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Search, Check, X, MessageCircle, RefreshCw, Scissors, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import AdminLogin, { ADMIN_AUTH_KEY } from "@/components/AdminLogin";

interface Booking {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  service_name: string;
  service_price: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  created_at: string;
}

const WHATSAPP_PREFIX = "https://wa.me/";

const formatPhoneForWa = (phone: string) =>
  phone.replace(/[^\d]/g, "").replace(/^0/, "27");

const statusVariant = (status: string) => {
  switch (status) {
    case "confirmed": return "bg-green-500/20 text-green-400 border-green-500/40";
    case "cancelled": return "bg-red-500/20 text-red-400 border-red-500/40";
    case "completed": return "bg-blue-500/20 text-blue-400 border-blue-500/40";
    default: return "bg-yellow-500/20 text-yellow-400 border-yellow-500/40";
  }
};

const Admin = () => {
  const [authed, setAuthed] = useState<boolean>(
    () => typeof window !== "undefined" && localStorage.getItem(ADMIN_AUTH_KEY) === "1"
  );
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterDate, setFilterDate] = useState<Date | undefined>(undefined);

  const handleLogout = () => {
    localStorage.removeItem(ADMIN_AUTH_KEY);
    setAuthed(false);
  };

  const fetchBookings = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Could not load bookings");
    } else {
      setBookings(data as Booking[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (authed) fetchBookings();
  }, [authed]);

  if (!authed) {
    return <AdminLogin onSuccess={() => setAuthed(true)} />;
  }


  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchesSearch = search
        ? `${b.customer_name} ${b.customer_phone} ${b.customer_email} ${b.service_name}`
            .toLowerCase()
            .includes(search.toLowerCase())
        : true;
      const matchesDate = filterDate
        ? b.appointment_date === format(filterDate, "yyyy-MM-dd")
        : true;
      return matchesSearch && matchesDate;
    });
  }, [bookings, search, filterDate]);

  const updateStatus = async (booking: Booking, newStatus: "confirmed" | "cancelled") => {
    const { error } = await supabase
      .from("bookings")
      .update({ status: newStatus })
      .eq("id", booking.id);

    if (error) {
      toast.error("Could not update booking");
      return;
    }

    setBookings((prev) =>
      prev.map((b) => (b.id === booking.id ? { ...b, status: newStatus } : b))
    );

    // Open WhatsApp with message to customer
    const dateStr = format(new Date(booking.appointment_date), "EEEE, MMMM d, yyyy");
    const message =
      newStatus === "confirmed"
        ? `Hi ${booking.customer_name}! 👋\n\nYour booking at *RJA Cuts* is *CONFIRMED* ✅\n\n🔧 Service: ${booking.service_name}\n📅 ${dateStr}\n⏰ ${booking.appointment_time}\n💰 ${booking.service_price}\n\nSee you then! 💈`
        : `Hi ${booking.customer_name},\n\nUnfortunately your booking at *RJA Cuts* for ${dateStr} at ${booking.appointment_time} has been *cancelled*. ❌\n\nPlease reach out to reschedule. Apologies for the inconvenience.`;

    const phone = formatPhoneForWa(booking.customer_phone);
    window.open(`${WHATSAPP_PREFIX}${phone}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const stats = useMemo(() => ({
    total: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  }), [bookings]);

  return (
    <div className="min-h-screen bg-background text-foreground p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full gradient-accent flex items-center justify-center">
              <Scissors className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold">RJA Cuts — Admin</h1>
              <p className="text-muted-foreground text-sm">Manage your bookings</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={fetchBookings} variant="outline" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
            <Button onClick={handleLogout} variant="ghost" className="gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total", value: stats.total, color: "text-foreground" },
            { label: "Pending", value: stats.pending, color: "text-yellow-400" },
            { label: "Confirmed", value: stats.confirmed, color: "text-green-400" },
            { label: "Cancelled", value: stats.cancelled, color: "text-red-400" },
          ].map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
              <p className={cn("text-3xl font-bold mt-1", s.color)}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, phone, email or service..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-card border-border"
            />
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={cn("justify-start gap-2 md:w-[240px]", !filterDate && "text-muted-foreground")}>
                <CalendarIcon className="h-4 w-4" />
                {filterDate ? format(filterDate, "PPP") : "Filter by date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                selected={filterDate}
                onSelect={setFilterDate}
                className={cn("p-3 pointer-events-auto")}
              />
            </PopoverContent>
          </Popover>
          {filterDate && (
            <Button variant="ghost" onClick={() => setFilterDate(undefined)}>
              Clear date
            </Button>
          )}
        </div>

        {/* Table */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Booked</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Appointment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">Loading...</TableCell></TableRow>
              ) : filtered.length === 0 ? (
                <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">No bookings found.</TableCell></TableRow>
              ) : filtered.map((b) => (
                <TableRow key={b.id} className="border-border">
                  <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                    {format(new Date(b.created_at), "MMM d, HH:mm")}
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{b.customer_name}</div>
                    <div className="text-xs text-muted-foreground">{b.customer_phone}</div>
                    <div className="text-xs text-muted-foreground">{b.customer_email}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{b.service_name}</div>
                    <div className="text-xs text-accent">{b.service_price}</div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    <div className="font-medium">{format(new Date(b.appointment_date), "EEE, MMM d")}</div>
                    <div className="text-xs text-muted-foreground">{b.appointment_time}</div>
                  </TableCell>
                  <TableCell>
                    <Badge className={cn("border", statusVariant(b.status))}>
                      {b.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        onClick={() => updateStatus(b, "confirmed")}
                        disabled={b.status === "confirmed"}
                        className="bg-green-600 hover:bg-green-700 text-white gap-1 h-8"
                      >
                        <Check className="h-3 w-3" />
                        <MessageCircle className="h-3 w-3" />
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => updateStatus(b, "cancelled")}
                        disabled={b.status === "cancelled"}
                        variant="destructive"
                        className="gap-1 h-8"
                      >
                        <X className="h-3 w-3" />
                        <MessageCircle className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-6">
          🔒 This page is unlisted. Bookmark it and don't share the URL.
        </p>
      </div>
    </div>
  );
};

export default Admin;
