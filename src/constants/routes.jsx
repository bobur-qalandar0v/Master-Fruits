import AgritourismPage from "../Pages/Agritourism/AgritourismPage";
import ConsaltingPage from "../Pages/Consalting/ConsaltingPage";
import ContactUsPage from "../Pages/ContactUs/ContactUsPage";
import HomePage from "../Pages/HomePage/HomePage";
import OurFarmPage from "../Pages/OurFarm/OurFarmPage";
import RegisterPage from "../Pages/Register/RegisterPage";
import SignIn from "../Pages/SignIn/SignInpage";
import SustainabilityPage from "../Pages/Sustainability/SustainabilityPage";

export const routes = [
  {
    id: 1,
    path: "/",
    element: <HomePage />,
  },
  {
    id: 2,
    path: "/agritouirsm",
    element: <AgritourismPage />,
  },
  {
    id: 3,
    path: "/our-farm",
    element: <OurFarmPage />,
  },
  {
    id: 4,
    path: "/sustainability",
    element: <SustainabilityPage />,
  },
  {
    id: 5,
    path: "/login",
    element: <SignIn />,
  },
  {
    id: 6,
    path: "/register",
    element: <RegisterPage />,
  },
  {
    id: 7,
    path: "/contact-us",
    element: <ContactUsPage />,
  },
  {
    id: 8,
    path: "/consalting",
    element: <ConsaltingPage />,
  },
];
