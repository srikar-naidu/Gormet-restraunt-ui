import Navbar from "../components/navbar"
import HeroDescription from "../components/herodescription"
import ContactInfo from "../components/contactinfo"

const HeroSection = () => {
  return (

    <section
      className="h-screen bg-cover bg-center bg-no-repeat flex flex-col"
      style={{ backgroundImage: "url('https://i.pinimg.com/736x/65/0f/b9/650fb95f16e03af71e600a075f7660e0.jpg')" }}
    >

      <Navbar />

      <div className="flex flex-1 items-center px-16">

        <div className="max-w-xl">
          <HeroDescription />
          <ContactInfo />
        </div>

      </div>

    </section>

  )
}

export default HeroSection

