import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import ProductIndex from "@/components/shared/ProductIndex";
import { FoodAccordion, FoodShowcase } from "@/components/shared/FoodShowcase";

export const metadata: Metadata = {
  title: "Food Products - Gold Gums",
  description:
    "Corn flour, corn starch, custard powder, liquid glucose, malto dextrin, dextrose anhydrous and plastic sacks from the Gold Gums group.",
};

export default function FoodProductPage() {
  return (
    <>
      <PageHero
        index="B"
        eyebrow="Food-grade products"
        title="Food-grade starches and sweeteners, made to measure."
        italic={["sweeteners,"]}
        description="At Divy Kulp, explore premium corn flour, corn starch, custard powder, liquid glucose and glucose powder for texture, sweetness and flavour in culinary and confectionery applications."
        crumbs={[{ href: "/food-product", label: "Food products" }]}
      />
      <FoodAccordion />
      <FoodShowcase />
      <ProductIndex />
    </>
  );
}
