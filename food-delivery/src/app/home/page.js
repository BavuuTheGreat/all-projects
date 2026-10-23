import Header from "@/auth/components/Header"
import Hero from "@/auth/components/Hero"
import MenuSection from "@/auth/components/MenuSection"

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-900">
      <Header />
      <Hero />
      <MenuSection />
    </div>
  )
}
