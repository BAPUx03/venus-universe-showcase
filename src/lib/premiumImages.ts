import aerial960 from "@/assets/premium/aerial-960.webp";
import aerial1672 from "@/assets/premium/aerial-1672.webp";
import arrival800 from "@/assets/premium/arrival-800.webp";
import arrival960 from "@/assets/premium/arrival-960.webp";
import arrival1672 from "@/assets/premium/arrival-1672.webp";
import balcony960 from "@/assets/premium/balcony-landscape-960.webp";
import balcony1672 from "@/assets/premium/balcony-landscape-1672.webp";
import courtyard960 from "@/assets/premium/courtyard-960.webp";
import courtyard1672 from "@/assets/premium/courtyard-1672.webp";
import fitness960 from "@/assets/premium/fitness-centre-960.webp";
import fitness1672 from "@/assets/premium/fitness-centre-1672.webp";
import residence960 from "@/assets/premium/residence-interior-960.webp";
import residence1672 from "@/assets/premium/residence-interior-1672.webp";

export type ResponsiveProjectImage = {
  src: string;
  srcSet: string;
  alt: string;
  position?: string;
};

const image = (
  small: string,
  large: string,
  alt: string,
  position = "center",
  phone?: string,
): ResponsiveProjectImage => ({
  src: large,
  srcSet: `${phone ? `${phone} 800w, ` : ""}${small} 960w, ${large} 1672w`,
  alt,
  position,
});

export const PREMIUM_IMAGES = {
  arrival: image(
    arrival960,
    arrival1672,
    "Landscaped main entrance and arrival court at The Universe by Venus",
    "center 58%",
    arrival800,
  ),
  aerial: image(
    aerial960,
    aerial1672,
    "Aerial view of The Universe by Venus towers, internal landscape and surrounding greenery",
  ),
  courtyard: image(
    courtyard960,
    courtyard1672,
    "Residents jogging through the landscaped central courtyard at golden hour",
    "center 58%",
  ),
  residence: image(
    residence960,
    residence1672,
    "Family enjoying a warm premium residence interior with panoramic sunset views",
    "center 48%",
  ),
  fitness: image(
    fitness960,
    fitness1672,
    "Premium fitness centre overlooking the pool and landscaped residential towers",
    "center 55%",
  ),
  balcony: image(
    balcony960,
    balcony1672,
    "Couple overlooking the landscaped central garden from a private balcony at sunset",
    "center 55%",
  ),
} as const;
