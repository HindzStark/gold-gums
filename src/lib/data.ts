export const contact = {
  phones: ["9826070900", "8770822124"],
  emails: ["goldgums.sales@gmail.com", "abhi_m7@yahoo.com", "dkjkin@gmail.com"],
  whatsapp: "https://wa.me/919826070900",
  linkedin:
    "https://www.linkedin.com/in/abhishek-jain-39393255?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  hours: [
    { day: "Monday - Friday", work: "11:00 AM - 8:00 PM", lunch: "1:00 PM - 2:00 PM" },
    { day: "Saturday", work: "11:00 AM - 6:00 PM", lunch: "1:00 PM - 2:00 PM" },
    { day: "Sunday", work: "Closed", lunch: "-" },
    { day: "Public Holidays", work: "Closed", lunch: "-" },
  ],
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/adhesive-product", label: "Adhesives" },
  { href: "/food-product", label: "Food Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const heroSlides = [
  {
    image: "/images/corrugated-boxes.jpg",
    title: "Corrugated Adhesive",
    description:
      "Unmatched strength and durability for corrugated boxes, paper tubes, paper cones, paper sacks and more. PVA, starch, dextrin and beyond.",
  },
  {
    image: "/ggHero2.jpeg",
    title: "Modified Starch",
    description:
      "High-quality modified starches for industrial use: dextrin, yellow dextrin, white dextrin, pasting gum and more.",
  },
  {
    image: "/PaperConeSlider.jpeg",
    title: "Paper Cone / Tube Adhesive",
    description:
      "Strong, reliable bonding for paper-based packaging. Built for durable cones and tubes, from packaging lines to labelling.",
  },
];

export const stats = [
  { value: 1999, label: "Founded in Sagar, MP", suffix: "" },
  { value: 25, label: "Years of adhesive R&D", suffix: "+" },
  { value: 250, label: "Mtr/min auto-plant compatibility", suffix: "" },
  { value: 100, label: "Fibre tear across all layers", suffix: "%" },
];

export const offerings = [
  {
    icon: "box",
    title: "Adhesives for Corrugated Boxes",
    description:
      "Suitable for automatic and semi-automatic plants, offering reliable bonding strength.",
    href: "/adhesive-product",
    image: "/images/corrugated-boxes.jpg",
  },
  {
    icon: "drop",
    title: "Liquid Glucose & Starch Products",
    description:
      "Premium liquid glucose and starch products with consistent performance across industries.",
    href: "/food-product",
    image: "/images/liquid-glucose.jpg",
  },
  {
    icon: "flask",
    title: "Dextrines & Modified Starches",
    description:
      "Dextrines and modified starches designed for diverse industrial applications.",
    href: "/adhesive-product",
    image: "/images/dextrin.jpg",
  },
  {
    icon: "stack",
    title: "Durable Plastic Sacks",
    description:
      "Plastic sacks and starch glue that perform in packaging and industrial use.",
    href: "/food-product",
    image: "/images/pp-woven-sacks.jpg",
  },
];

export const manufactured = [
  "Corrugated Box Adhesives (Auto & Semi-auto)",
  "Paper Tubes",
  "Paper Cone",
  "Book Binding",
  "Bottle Labelling",
  "Dextrines",
  "Modified Starches",
  "Thin Boiling Starches",
  "Starch Glue",
  "Lye",
  "Caramel Colors",
  "Arrowroot (Starch)",
  "Corn Flour",
  "Custard Powder",
  "Flour",
  "Dextrin",
  "Liquid Glucose",
  "Glucose Powder",
  "Gum Paste",
  "Dona Lamination",
  "Gum Powder Bags",
  "Other Starch-based Products",
];

export const adhesiveRanges = [
  {
    header: "Paper adhesives",
    title: "Built for the bonding line",
    description:
      "High-performance adhesives tailored for every bonding need, from corrugators to cone machines.",
    products: [
      {
        title: "Corrugated Boxes",
        description:
          "Strong, durable bonds for automatic and semi-automatic corrugated industries.",
        image: "/images/corrugated-boxes.jpg",
        href: "/adhesive-product/auto-plant-adhesive",
      },
      {
        title: "Paper Tubes & Cones",
        description:
          "Designed for efficiency, with high crushing strength for tubes and cones.",
        image: "/images/paper-tubes.jpg",
        href: "/adhesive-product/paper-tube",
      },
      {
        title: "Paper Plate & Dona",
        description:
          "Strong, durable lamination bonding for food-grade paper plate applications.",
        image: "/images/paper-plates.jpg",
        href: "/adhesive-product/dona-pasting",
      },
    ],
  },
  {
    header: "Specialty starches",
    title: "Starch, refined for industry",
    description:
      "Specialty starch-based products where every batch is held to the same standard.",
    products: [
      {
        title: "Dextrines",
        description:
          "Yellow and white dextrines with excellent adhesion and stability.",
        image: "/images/dextrin.jpg",
        href: "/adhesive-product/semiauto-plant-adhesive",
      },
      {
        title: "Modified Starches",
        description: "Improve product functionality and efficiency on the line.",
        image: "/images/modified-starch-maize.jpg",
        href: "/adhesive-product/semiauto-plant-adhesive",
      },
      {
        title: "Book Binding, Gum Paste & Lye",
        description:
          "Durable bookbinding and labelling with a professional finish.",
        image: "/images/book-binding.jpg",
        href: "/adhesive-product/book-binding",
      },
    ],
  },
];

export type Spec = { label: string; value: string };
export type RangeItem = { name: string; description: string; image?: string; specs?: Spec[] };
export type RangeGroup = { category: string; items: RangeItem[] };

export type AdhesiveProduct = {
  slug: string;
  short: string;
  title: string;
  kicker: string;
  image: string;
  description: string;
  productInfo: string;
  advantages: string[];
  extra?: { title: string; description: string; items: { name: string; description: string }[] };
  ranges?: RangeGroup[];
};

const semiDescription =
  "Manual and semi-automatic corrugated board plants often face challenges like lack of drying provisions, sub-optimal mixing, and higher moisture levels. Our adhesive solutions are formulated to perform under these conditions, ensuring superior bonding and faster drying times.";

export const adhesiveProducts: AdhesiveProduct[] = [
  {
    slug: "auto-plant-adhesive",
    short: "Auto-plant Corrugated",
    title: "Corrugated Adhesives for Automatic Plants",
    kicker: "Premium adhesive solutions tailored for corrugated packaging.",
    image: "/Corrugated.jpeg",
    description:
      "Auto Plant Corrugation Adhesive is completely different from Manual Plant Corrugation Powder. Using Manual Corrugation Adhesives in Auto Plants results in sub-optimal bonding. Auto plants operate efficiently with steam, and heat transfer to the board is highly effective. These plants can utilise formulations based on Native Starch, while Manual Plants require Modified Starch. Auto Plants can also handle higher viscosity glues thanks to circulation systems. The 2-ply sheet is reheated in the Double Backer, and bonding must remain stable without becoming brittle under the belt.",
    productInfo:
      "Consistency in viscosity is crucial for smooth running of Auto Plants. Viscosity must be consistent in the mixing tank during preparation and stable in the tray during operation. Viscosity drop due to circulation is minimal (10-15%). Our Corrugation Powder for Auto Plants is a blend of modified and unmodified Maize Starch, providing high consistency. One grade serves both Single Facer and Double Backer.",
    advantages: [
      "High initial tack keeps the machine at designed speed, crucial for green bond formation.",
      "Carrier-based formulation with consistent, predictable viscosity in tank and tray.",
      "Compatible with running speeds up to 250 Mtr/Min, tested at 210 Mtr/Min.",
      "100% fibre tear across all layers.",
      "Quick setting time.",
      "Compatible with waterproof resins and offers moisture resistance.",
      "Helps achieve theoretical Compression Values.",
      "Strong bonding even with high compact Kraft liners.",
      "Low energy-consuming adhesives.",
    ],
    extra: {
      title: "Additives & Modified Starch for Auto Plants",
      description:
        "Many high-end auto plants feature fully automated glue kitchens. Some corrugators make their own glue from starch, caustic and borax. Additives and modified starches enhance board properties: 15% of starch in automated kitchens, 25% in non-automated ones. This delivers performance close to our premixed glues while saving cost by using native starch at the customer's end.",
      items: [
        { name: "Hardener", description: "Includes BS, CS and Booster for enhanced adhesion strength." },
        { name: "Anticracking", description: "Prevents cracks in adhesive applications for better durability." },
        { name: "Drying Agent", description: "Accelerates drying time for improved operational efficiency." },
        { name: "Waterproofing", description: "Provides water resistance to ensure durability." },
      ],
    },
  },
  {
    slug: "semiauto-plant-adhesive",
    short: "Semi-auto Corrugated",
    title: "Manual & Semi-Automatic Corrugated Board Adhesives",
    kicker:
      "Adhesives for manual and semi-automatic plants, built to overcome production challenges.",
    image: "/Pesting.jpeg",
    description: semiDescription,
    productInfo:
      "Gold Gums provides high-performance adhesive powders for manual and semi-automatic plants. They handle higher paper moisture, increased COBB values and insufficient heating, ensuring reliable bonding and optimal board quality.",
    advantages: [
      "Excellent bonding even under high moisture conditions.",
      "Consistent viscosity and initial tack for smooth operations.",
      "Compatible with higher COBB values and moisture levels.",
      "Low energy consumption, enhancing efficiency.",
      "Prevents glue separation, ensuring consistent performance.",
    ],
    ranges: [
      {
        category: "Cold Pasting Gum",
        items: [
          { name: "Pasting Gum Super", description: "Pure starch-based with extra resins and dryers.", image: "/Super.jpeg" },
          { name: "Pasting Gum Regular", description: "Standard quality for versatile use.", image: "/Regular.jpeg" },
          { name: "Pasting Gum Economy", description: "Cost-effective option for basic needs.", image: "/Economy.jpeg" },
          { name: "Pasting Gum Special", description: "Premium adhesive for high-performance needs.", image: "/Special.jpeg" },
        ],
      },
      {
        category: "Hot Pasting Gum",
        items: [
          {
            name: "Hot Pasting Gum",
            description:
              "Based on the best quality starch for adhesive manufacturing. Gives excellent stiffness and strength to corrugated board, ideal for multi-ply sheets. Also pastes paper bags, multi-wall sacks, paper tubes, paper boxes and books.",
            image: "/Hot.jpeg",
          },
        ],
      },
      {
        category: "Corrugation Gum",
        items: [
          {
            name: "Corrugation Ready Mix",
            description: "Off-white powder with superb bonding and consistent quality. Ready to use within minutes.",
            image: "/Hot.jpeg",
            specs: [
              { label: "Appearance", value: "Off-white powder" },
              { label: "Moisture", value: "14% max" },
              { label: "Viscosity", value: "28 ± 10 s" },
              { label: "Gelatinisation", value: "63 ± 2°C" },
              { label: "Shelf life", value: "Six months" },
            ],
          },
          {
            name: "Corrugation Two Step",
            description: "Long-lasting performance with strong adhesion. High mileage and low consumption reduce overall cost.",
            image: "/Corrugated.jpeg",
            specs: [
              { label: "Appearance", value: "Off-white powder" },
              { label: "Moisture", value: "14% max" },
              { label: "Viscosity", value: "28 ± 10 s" },
              { label: "Gelatinisation", value: "63 ± 2°C" },
              { label: "Shelf life", value: "Six months" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "paper-tube",
    short: "Paper Tube",
    title: "Paper Tube Adhesives",
    kicker: "For efficient, durable production of paper tubes and cores.",
    image: "/PaperTube-Cone.jpeg",
    description:
      "Paper Tube Adhesives are formulated to provide excellent bonding for high-strength paper tubes and cores, with durability, quick curing and efficient production.",
    productInfo:
      "Ideal for durable paper tubes and cores used in packaging, textiles and construction. Eco-friendly, high adhesion and long-lasting performance.",
    advantages: [
      "Superior bonding for high-strength paper tubes.",
      "Quick curing to enhance production efficiency.",
      "Eco-friendly and non-toxic formulations.",
      "Compatible with various paper tube machines.",
      "Reliable performance in demanding applications.",
    ],
  },
  {
    slug: "paper-cone",
    short: "Paper Cone",
    title: "Paper Cone Adhesives",
    kicker: "High-performance adhesives tailored for paper cone manufacturing.",
    image: "/PaperCone.jpeg",
    description:
      "Paper Cone Adhesives are developed for durable, robust paper cones with high strength, quick drying and compatibility with varied production processes.",
    productInfo:
      "Built for the rigorous demands of cone manufacturing: excellent adhesion, durability and an environmentally friendly profile.",
    advantages: [
      "Low application due to fine texture.",
      "Fast drying for improved productivity.",
      "Consistent viscosity for a given water mix ratio.",
      "Supports high-speed cone production machines.",
      "Hybrid resin mixes available for enhanced compression values.",
      "Compatible with low COBB and high Ply Bond papers.",
    ],
    ranges: [
      {
        category: "Cone Paste",
        items: [
          {
            name: "Cone Paste Cold",
            description:
              "Cold water soluble, maize starch based alkaline adhesive. Excellent bonding and fast drying, formulated for high-speed production.",
          },
          {
            name: "Cone Paste Hot",
            description:
              "Hot water soluble adhesive with high viscosity and excellent adhesion. Works well with natural drying methods.",
          },
        ],
      },
    ],
  },
  {
    slug: "dona-pasting",
    short: "Paper Plate / Dona",
    title: "Paper Plate Adhesives & Dona Lamination",
    kicker: "Lamination adhesive for foil, BOPP and polyester film.",
    image: "/Paper-Plate.jpeg",
    description:
      "Our Paper Plate (Dona) Gum Powder bonds Aluminium Foil, BOPP and Polyester Film. Sourced from top-grade components and tested under strict industry standards, it gives exceptional bonding strength for cost-effective paper plate lamination.",
    productInfo:
      "An advanced lamination adhesive optimised for manual and semi-automatic setups, with a smooth application, reduced wastage and consistent results across production conditions.",
    advantages: [
      "Optimised for Aluminium Foil, BOPP and Polyester Films.",
      "Strong, long-lasting adhesion for paper plates.",
      "Smooth application that reduces material wastage.",
      "Versatile across manual and semi-automatic setups.",
      "Compatible with waterproof formulations for humid conditions.",
      "Eco-friendly, non-toxic and safe for food packaging.",
      "Reduced application time and improved consistency.",
      "Affordable for mass production without compromising quality.",
    ],
  },
  {
    slug: "book-binding",
    short: "Book Binding / Gum Paste",
    title: "Book Binding Adhesives",
    kicker: "Strong, flexible spines for hardcover, softcover and case binding.",
    image: "/images/book-binding.jpg",
    description:
      "Book Binding Adhesives meet the demands of modern bookbinding with exceptional bonding strength, durability and flexibility, so books stay intact through extensive handling.",
    productInfo:
      "Advanced formulations give a strong initial tack and quick setting for high-speed binding machines. Compatible with many papers, covers and equipment, and flexible enough for books to open flat without weakening the spine.",
    advantages: [
      "Strong initial tack for reliable binding at high speed.",
      "Consistent viscosity across bookbinding machines.",
      "Quick setting reduces production time.",
      "Flexible, so books open flat without spine damage.",
      "Works with glossy and textured papers and covers.",
      "Eco-friendly and free from harmful chemicals.",
      "Water-resistant for protection against moisture.",
    ],
  },
];

export type FoodProduct = {
  title: string;
  description: string;
  overview: string;
  image: string;
  detailImage: string;
  advantages: string[];
  applications: string[];
};

export const foodProducts: FoodProduct[] = [
  {
    title: "Corn Flour / Corn Starch",
    overview: "Thickening sauces, gravies and soups, plus baking and frying.",
    description:
      "Versatile food-grade ingredients for thickening, binding and stabilising textures. Ideal for packaged foods, bakery products and industrial uses.",
    image: "/images/corn-starch.jpg",
    detailImage: "/images/corn-starch.jpg",
    advantages: [
      "Maintains texture and stability in food products.",
      "Neutral odour and taste for any recipe.",
      "Free from rancidity, adulterants and pest infestation.",
    ],
    applications: [
      "Thickening sauces, gravies and soups.",
      "Baking and frying applications.",
      "Industrial-grade food stabilisers.",
    ],
  },
  {
    title: "Custard Powder",
    overview: "A quick, easy route to creamy custard desserts.",
    description:
      "Premium custard powder for creamy, flavourful desserts, and a key ingredient in bakery and confectionery.",
    image: "/images/custard.jpg",
    detailImage: "/CusturdDetail.jpg",
    advantages: [
      "Adds texture and flavour to desserts.",
      "Easy to prepare with consistent results.",
      "Free from harmful chemicals and additives.",
    ],
    applications: [
      "Custard desserts and puddings.",
      "Thickening soups, gravies and sauces.",
      "Gelling agent in bakery mixes.",
    ],
  },
  {
    title: "Liquid Glucose / Glucose Powder",
    overview: "Sweetness and moisture retention for confectionery and bakery.",
    description:
      "Essential sweetening agents for confectionery, bakery and beverages, valued for sweetness and moisture retention.",
    image: "/images/liquid-glucose.jpg",
    detailImage: "/images/liquid-glucose.jpg",
    advantages: [
      "Improves texture and gloss in candies.",
      "Prevents crystallisation in confectionery.",
      "Enhances flavour and shelf life of baked goods.",
    ],
    applications: [
      "Hard candies, jams and jellies.",
      "Frozen desserts and ice creams.",
      "Cold beverages and syrups.",
    ],
  },
  {
    title: "Malto Dextrin",
    overview: "Thickener, filler and stabiliser for snacks, sauces, beverages.",
    description:
      "A starch hydrolysis product used as thickener, filler and stabiliser, with excellent solubility that improves processed-food texture.",
    image: "/images/maltodextrin.jpg",
    detailImage: "/MaltodextrinDetail.jpg",
    advantages: [
      "Highly soluble with moderate viscosity.",
      "Stabiliser and bulking agent.",
      "Improves mouthfeel and texture.",
    ],
    applications: [
      "Energy ingredient in nutritional supplements.",
      "Thickening agent in sauces and soups.",
      "Extends shelf life of frozen items.",
    ],
  },
  {
    title: "Dextrose Anhydrous",
    overview: "High-purity sugar for energy drinks, bakery and pharma.",
    description:
      "Highly purified crystalline powder, a filler and energy source in pharmaceutical and food processing. Moisture-free with excellent solubility.",
    image: "/images/dextrose.jpg",
    detailImage: "/images/dextrose.jpg",
    advantages: [
      "Instant energy as a carbohydrate source.",
      "Highly soluble with a sweet taste.",
      "Low moisture for long shelf life.",
    ],
    applications: [
      "Oral rehydration and nutritional supplements.",
      "Sweetener in food and beverages.",
      "Filler in tablets and formulations.",
    ],
  },
  {
    title: "Plastic Sacks / PP Woven Bags",
    overview: "Strong bonding for plastic sacks and woven bags.",
    description:
      "Designed for strong bonding in plastic sack and woven bag manufacturing, with durability for industrial applications.",
    image: "/images/pp-woven-sacks.jpg",
    detailImage: "/images/pp-woven-sacks.jpg",
    advantages: [
      "Strong adhesion for plastic surfaces.",
      "Quick setting for high productivity.",
      "Durable bonding for heavy-duty use.",
    ],
    applications: [
      "Plastic sacks and woven bags.",
      "Industrial packaging materials.",
      "Lamination for heavy-duty applications.",
    ],
  },
];

export const leaders = [
  {
    name: "Er. Devendra Jain",
    position: "Founder",
    description:
      "Over 50 years of experience in manufacturing and business management. Five decades in the paper industry, and the driving force behind the brand's success.",
    image: "/Devendra-Jain.jpeg",
  },
  {
    name: "Er. Abhishek Jain",
    position: "Director",
    description:
      "Engineering graduate (2000) with more than two decades in adhesive manufacturing. Has led the brand for the past 25 years, driving innovation across the industry.",
    image: "/Abhishek-Jain.jpeg",
  },
];

export const firms = [
  {
    name: "Gold Gums",
    tag: "Adhesives",
    description:
      "Central India's leading industrial adhesive manufacturer since 1999. All types of paper-to-paper adhesive gum for corrugated box, paper tube, paper cone, dona lamination and more.",
  },
  {
    name: "Divy Kulp Industry",
    tag: "Starch & Bags",
    description:
      "Suppliers of modified starch, dextrin, yellow and white dextrin, malto dextrin, starch paste, liquid glucose and HDPE bags.",
  },
  {
    name: "Dhruv Sales",
    tag: "Food grade",
    description:
      "Specialised in food-grade products like corn flour, corn starch and custard powder.",
  },
];

export const journey = [
  { year: "1999", title: "Founded in Sagar", text: "Gold Gums starts manufacturing industrial adhesives in Madhya Pradesh." },
  { year: "Today", title: "Three firms, one standard", text: "Gold Gums, Divy Kulp and Dhruv Sales serve adhesives, starch and food grade." },
  { year: "Next", title: "Tile adhesives", text: "New tile adhesive solutions for construction: durable, strong and eco-friendly." },
];

export const faqs = [
  {
    question: "What products do you offer?",
    answer:
      "A wide range of adhesives for corrugated boxes, paper tubes, paper cones, dona lamination and book binding, plus dextrines, modified starches and other starch-based products, and food-grade ingredients.",
  },
  {
    question: "What is your shipping policy?",
    answer:
      "We ship across India with timely delivery to all major cities. Shipping times vary by location. Reach out to our team for specifics.",
  },
  {
    question: "Do you offer samples?",
    answer:
      "Yes. We provide samples on request so you can evaluate quality on your own line before ordering. Contact us to arrange one.",
  },
  {
    question: "How can I order?",
    answer:
      "Place an order through this website or by contacting our sales team directly. Share your machine type, paper grade and volume so we can recommend the right grade.",
  },
  {
    question: "What are your payment options?",
    answer:
      "We accept various payment methods, including bank transfers and credit cards. Contact us for details on payment terms.",
  },
];
