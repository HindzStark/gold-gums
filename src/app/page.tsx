import Hero from "@/components/home/Hero";
import ProductRibbons from "@/components/home/ProductRibbons";
import { Applications, Legacy, Offerings, BrandPromise } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <ProductRibbons />
      <Legacy />
      <Offerings />
      <Applications />
      <BrandPromise />
    </>
  );
}
