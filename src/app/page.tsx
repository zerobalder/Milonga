import { CartProvider } from "@/lib/cart";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Menu } from "@/components/Menu";
import { MobileCartBar } from "@/components/MobileCartBar";
import { ProductSheet } from "@/components/ProductSheet";

export default function Home() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <Menu />
        <HowItWorks />
      </main>
      <Footer />
      <ProductSheet />
      <CartDrawer />
      <MobileCartBar />
    </CartProvider>
  );
}
