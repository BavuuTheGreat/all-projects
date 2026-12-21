import Header from "@/auth/components/Header"
import Hero from "@/auth/components/Hero"
import MenuSection from "@/auth/components/MenuSection"
import Footer from "@/auth/components/Footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-neutral-900">
      <Header />
      <Hero />
      <MenuSection />
      <Footer />
    </div>
  )
}
