import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Story } from "@/components/site/Story";
import { Menu } from "@/components/site/Menu";
import { Reviews } from "@/components/site/Reviews";
import { Visit } from "@/components/site/Visit";
import { Footer } from "@/components/site/Footer";
import { Cart } from "@/components/site/Cart";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hashtag Browns — Best Cold Coffee, Shakes & Bakes in Faridabad" },
      {
        name: "description",
        content:
          "Hashtag Browns: Best thick shakes, cold coffee, boba tea, momos, and fresh waffles in Faridabad. Located at Sector 16, open daily 11am–10pm.",
      },
      { property: "og:title", content: "Hashtag Browns — Best Cold Coffee, Shakes & Bakes" },
      {
        property: "og:description",
        content: "Best thick shakes, cold coffee, and fresh waffles in Faridabad. Sector 16.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,300;1,9..144,400&family=Inter+Tight:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <Story />
      <Menu />
      <Reviews />
      <Visit />
      <Footer />
      <Cart />
    </main>
  );
}
