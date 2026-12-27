import HomePage from "../Pages/HomePage";
import HrishikeshGuptaD from "../Pages/PersonalCard/Dark/HrishikeshGuptaD";
import HrishikeshGupta from "../Pages/PersonalCard/Light/HrishikeshGupta";
import ManoharVarma from "../Pages/PersonalCard/Light/ManoharVarma";
import RushikeshDurugkar from "../Pages/PersonalCard/Light/RushikeshDurugkar";
import Bunzaa from "../Pages/Cafe/Bunzaa";
import Rukhmani from "../Pages/Fashion/Rukhmani";
import KanchanMedicos from "../Pages/Pharmacy/KanchanMedicos";
import DevanshSports from "../Pages/SportsShop/DevanshSports";
import Frutoss from "../Pages/Cafe/Frutoss";
import { ManoharVarma1 } from "../Pages/PersonalCard/Light/ManoharVarma1";
import { RushikeshDurugkar1 } from "../Pages/PersonalCard/Light/RushikeshDurugkar1";
import ManoharVarma2 from "../Pages/PersonalCard/Light/ManoharVarma2";
import DowntownSmoothie from "../Pages/Cafe/Burghar1/DowntownSmoothie";
import LoyaltyProgram from "../components/LoyaltyProgram/LoyaltyProgram";
import Knectaa2 from "../Pages/knectaa2";
import Knectaa3 from "../Pages/knectaa3";
import { AshwinDurugkar } from "../Pages/PersonalCard/Light/AshwinDurugkar";
import NfcIdCardPage from "../Pages/idCardPage/Nfcidcardpage";
import { CitySports } from "../Pages/SportsShop/CitySports";
import AdminLeads from "../Pages/AdminLeads";
import ShreeRamayan from "../Pages/Fashion/ShreeRamayan";
import CollectionSectionPage from "../Pages/Fashion/ShreeRamayan/CollectionSectionPage";

// import MarbleAndBrassPage from "../Pages/RestroAndBar/marbleAndBrass";
export const navItems = [{ label: "Home", path: "/" }];

export const appRoutes = [
  { path: "/", element: <Knectaa3 /> },
  { path: "/backup", element: <Knectaa2 /> },
  { path: "/bunzaa", element: <Bunzaa /> },
  { path: "/rukhmani", element: <Rukhmani /> },
  { path: "/kanchan-medicos", element: <KanchanMedicos /> },
  { path: "/devansh-sports", element: <DevanshSports /> },
  { path: "/frutoss", element: <Frutoss /> },
  { path: "/vc/rushikesh", element: <RushikeshDurugkar /> },
  { path: "/vc/hrishikesh", element: <HrishikeshGuptaD /> },
  { path: "/vc/hrishikesh1", element: <HrishikeshGupta /> },
  { path: "/vc/manohar", element: <ManoharVarma /> },
  { path: "/vc/manohar1", element: <ManoharVarma1 /> },
  { path: "/vc/rushikesh1", element: <RushikeshDurugkar1 /> },
  { path: "/vc/ashwin", element: <AshwinDurugkar /> },
  { path: "/vc/manohar2", element: <ManoharVarma2 /> },
  { path: "/downtown-smoothie", element: <DowntownSmoothie /> },
  { path: "/downtown-smoothie/lp", element: <LoyaltyProgram /> },
  { path: "/knectaa2", element: <HomePage /> },
  { path: "/nfc-id-card", element: <NfcIdCardPage /> },
  { path: "/city-sports", element: <CitySports /> },
  { path: "/admin/leads", element: <AdminLeads /> },
  { path: "/shree-ramayan-vastralaya", element: <ShreeRamayan /> },
  {
    path: "/shree-ramayan-vastralaya/collections/:slug",
    element: <CollectionSectionPage />,
  },
  // { path: "/marble-and-brass", element: <MarbleAndBrassPage /> },
];
