import NotFound from "../Pages/404NotFound/NotFound";
import AgritourismPage from "../Pages/Agritourism/AgritourismPage";
import Blog from "../Pages/Blog/Blog";
import Company from "../Pages/Company/Company";
import Pragramms from "../Pages/Company/Development";
import Education from "../Pages/Company/Education";
import Volunteer from "../Pages/Company/Volunteer";
import ConsaltingPage from "../Pages/Consalting/ConsaltingPage";
import ConsaltingAgro from "../Pages/Consalting/ConsultingSections/ConsaltingAgroturizm";
import ConsaltingFeasabilty from "../Pages/Consalting/ConsultingSections/ConsaltingFeasabilty";
import ConsaltingFood from "../Pages/Consalting/ConsultingSections/ConsaltingFood";
import ConsaltingStrategies from "../Pages/Consalting/ConsultingSections/ConsaltingStrategies";
import ConsaltingWorks from "../Pages/Consalting/ConsultingSections/ConsaltingWorks";
import ConsaltingDue from "../Pages/Consalting/ConsultingSections/ConsultingDue";
import ConsaltingFarm from "../Pages/Consalting/ConsultingSections/ConsultingFarm";
import ConsaltingMarket from "../Pages/Consalting/ConsultingSections/ConsultingMarket";
import ContactUsPage from "../Pages/ContactUs/ContactUsPage";
import ForgotPassword from "../Pages/ForgotPassword/ForgotPassword";
import HomePage from "../Pages/HomePage/HomePage";
import Library from "../Pages/Library/LibraryPage";
import OnlineShop from "../Pages/OnlineShop/OnlineShop";
import Recipes from "../Pages/OnlineShop/Recipes";
import RecipesItem from "../Pages/OnlineShop/RecipesItem";
import ShopItem from "../Pages/OnlineShop/ShopItem";
import OurFarmPage from "../Pages/OurFarm/OurFarmPage";
import OurStory from "../Pages/OurStory/OurStory";
import Portifolio from "../Pages/Portfolio/Portfolio";
import PrivacyPolicy from "../Pages/PrivacyPolicy/PrivacyPolicy";
import RegisterPage from "../Pages/Register/RegisterPage";
import Request from "../Pages/Request/Request";
import ShopCart from "../Pages/ShopCart/ShopCart";
import SignIn from "../Pages/SignIn/SignInpage";
import SingleBlog from "../Pages/SingleBlog/SingleBlog";
import SustainabilityPage from "../Pages/Sustainability/SustainabilityPage";
import Accountability from "../Pages/Sustainability/SustainabilitySections/Accountability";
import Climate from "../Pages/Sustainability/SustainabilitySections/Climate";
import OurCode from "../Pages/Sustainability/SustainabilitySections/OurCode";
import SoilHealth from "../Pages/Sustainability/SustainabilitySections/SoilHealth";
import SolarEnergy from "../Pages/Sustainability/SustainabilitySections/SolarEnergy";
import Technology from "../Pages/Sustainability/SustainabilitySections/Technology";
import WaterUsage from "../Pages/Sustainability/SustainabilitySections/WaterUsage";
import Terms from "../Pages/Terms/Terms";

export const routes = [
  {
    id: 1,
    path: "/",
    element: <HomePage />,
  },
  {
    id: 2,
    path: "/agritourism",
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
    path: "/consulting",
    element: <ConsaltingPage />,
  },
  {
    id: 9,
    path: "/online-shop",
    element: <OnlineShop />,
  },
  {
    id: 10,
    path: "/online-shop/description",
    element: <ShopItem />,
  },
  {
    id: 11,
    path: "/blog",
    element: <Blog />,
  },
  {
    id: 12,
    path: "/our-story",
    element: <OurStory />,
  },
  {
    id: 13,
    path: "/blog/single-blog",
    element: <SingleBlog />,
  },
  {
    id: 14,
    path: "/sustainability/water-usage",
    element: <WaterUsage />,
  },
  {
    id: 15,
    path: "/sustainability/solar-energy",
    element: <SolarEnergy />,
  },
  {
    id: 16,
    path: "/sustainability/technology",
    element: <Technology />,
  },
  {
    id: 17,
    path: "/sustainability/climate",
    element: <Climate />,
  },
  {
    id: 18,
    path: "/sustainability/accountability",
    element: <Accountability />,
  },
  {
    id: 19,
    path: "/sustainability/soil-health",
    element: <SoilHealth />,
  },
  {
    id: 20,
    path: "/library",
    element: <Library />,
  },
  {
    id: 21,
    path: "/company",
    element: <Company />,
  },
  {
    id: 22,
    path: "/development-programms",
    element: <Pragramms />,
  },
  {
    id: 23,
    path: "/education",
    element: <Education />,
  },
  {
    id: 24,
    path: "/volunteer",
    element: <Volunteer />,
  },
  {
    id: 25,
    path: "/online-shop/recipe",
    element: <Recipes />,
  },
  {
    id: 26,
    path: "/recipes-item",
    element: <RecipesItem />,
  },
  {
    id: 27,
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    id: 28,
    path: "/portfolio",
    element: <Portifolio />,
  },
  {
    id: 29,
    path: "/sustainability/our-code",
    element: <OurCode />,
  },
  {
    id: 30,
    path: "/consulting/feasibility-assessments",
    element: <ConsaltingFeasabilty />,
  },
  {
    id: 31,
    path: "/consulting/farm-facility-design",
    element: <ConsaltingFarm />,
  },
  {
    id: 32,
    path: "/consulting/investment-due-diligence",
    element: <ConsaltingDue />,
  },
  {
    id: 33,
    path: "/consulting/market-industry-research",
    element: <ConsaltingMarket />,
  },
  {
    id: 34,
    path: "/consulting/local-food-system-planning",
    element: <ConsaltingFood />,
  },
  {
    id: 35,
    path: "/consulting/agroturizm",
    element: <ConsaltingAgro />,
  },
  {
    id: 36,
    path: "/consulting/environmental-safeguarding-strategies",
    element: <ConsaltingStrategies />,
  },
  {
    id: 37,
    path: "/consulting/educational-programs-workshops",
    element: <ConsaltingWorks />,
  },
  {
    id: 38,
    path: "*",
    element: <NotFound />,
  },
  {
    id: 39,
    path: "/privacy-policy",
    element: <PrivacyPolicy />,
  },
  {
    id: 40,
    path: "/terms-of-services",
    element: <Terms />,
  },
  {
    id: 41,
    path: "/shopping-cart",
    element: <ShopCart />,
  },
  {
    id: 42,
    path: "/request",
    element: <Request />,
  },
];
