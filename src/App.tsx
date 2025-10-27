import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleSelection from "./pages/RoleSelection";
import Register from "./pages/Register";
import PhotographerLogin from "./pages/PhotographerLogin";
import TraderLogin from "./pages/TraderLogin";
import RentalLogin from "./pages/RentalLogin";
import PhotographerDashboard from "./pages/photographer/PhotographerDashboard";
import MyBookings from "./pages/photographer/MyBookings";
import PastBookings from "./pages/photographer/PastBookings";
import UploadWork from "./pages/photographer/UploadWork";
import Gallery from "./pages/photographer/Gallery";
import TraderDashboard from "./pages/trader/TraderDashboard";
import MyOrders from "./pages/trader/MyOrders";
import Products from "./pages/trader/Products";
import RequestProduct from "./pages/trader/RequestProduct";
import AddProducts from "./pages/trader/AddProducts";
import TraderProfile from "./pages/trader/Profile";
import TraderSalesReport from "./pages/trader/SalesReport";
import NotFound from "./pages/NotFound";
import PhotographerProfile from "./pages/photographer/Profile";
import SaveEvent from "./pages/photographer/SaveEvent";
import CalendarEvent from "./pages/photographer/EventsCalender";
import Reviews from "./pages/photographer/Reviews";
import Links from "./pages/photographer/Links";
import RentalDashboard from "./pages/rental/RentalDashboard";
import Equipments from "./pages/rental/Equipments";
import RentalBookings from "./pages/rental/MyBookings";
import AddEquipment from "./pages/rental/AddEquipments";
import PastRentalBookings from "./pages/rental/PastEquipments";
import RentalProfile from "./pages/rental/Profile";
import OutOfStock from "./pages/trader/OutOfStock";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RoleSelection />} />
          <Route path="/register" element={<Register />} />
          <Route path="/photographer/login" element={<PhotographerLogin />} />
          <Route path="/trader/login" element={<TraderLogin />} />
          <Route path="/rental/login" element={<RentalLogin />} />

          {/* Photographer Routes */}
          <Route
            path="/photographer/dashboard"
            element={<PhotographerDashboard />}
          />
          <Route path="/photographer/bookings" element={<MyBookings />} />
          <Route
            path="/photographer/past-bookings"
            element={<PastBookings />}
          />
          <Route path="/photographer/upload" element={<UploadWork />} />
          <Route path="/photographer/gallery" element={<Gallery />} />
          <Route path="/photographer/links" element={<Links />} />
          <Route path="/photographer/reviews" element={<Reviews />} />
          <Route path="/photographer/events" element={<CalendarEvent />} />
          <Route
            path="/photographer/profile"
            element={<PhotographerProfile />}
          />
          <Route path="/photographer/SubmitEvent" element={<SaveEvent />} />

          {/* Rental Routes */}

          <Route path="/rental/dashboard" element={<RentalDashboard />} />
          <Route path="/rental/bookings" element={<RentalBookings />} />
          <Route
            path="/rental/past-bookings"
            element={<PastRentalBookings />}
          />
          <Route path="/rental/equipments" element={<Equipments />} />
          <Route path="/rental/add-equipments" element={<AddEquipment />} />
          <Route path="/rental/profile" element={<RentalProfile />} />

          {/* Trader Routes */}
          <Route path="/trader/dashboard" element={<TraderDashboard />} />
          <Route path="/trader/orders" element={<MyOrders />} />
          <Route path="/trader/sales-report" element={<TraderSalesReport />} />
          <Route path="/trader/products" element={<Products />} />
          <Route path="/trader/profile" element={<TraderProfile />} />
          <Route path="/trader/add-product" element={<AddProducts />} />
          <Route path="/trader/request-product" element={<RequestProduct />} />
          <Route path="/trader/out-of-stock" element={<OutOfStock />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
