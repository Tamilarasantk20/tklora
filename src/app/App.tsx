import LandingPage from "../imports/LandingPage";
import ResponsiveLayout from "./components/ResponsiveLayout";
import FeatureGridResponsive from "./components/FeatureGridResponsive";

export default function App() {
  return (
    <ResponsiveLayout>
      <FeatureGridResponsive />
      <LandingPage />
    </ResponsiveLayout>
  );
}