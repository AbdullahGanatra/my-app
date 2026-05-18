import Image from "next/image";
import Hero from "@/Component/widgets/hero";
import Section1 from "@/Component/widgets/section1"
import Section2 from "@/Component/widgets/section2";
import Section3 from "@/Component/widgets/section3";
import Section4 from "@/Component/widgets/section4"
import Section5 from "@/Component/widgets/section5"
import Section6 from "@/Component/widgets/section6"
import Section7 from "@/Component/widgets/section7"
export default function Home() {
  return (
    <div>

      <Hero />
      <Section1/>
      <Section2 />
      <Section3 />
      <Section4/>
      <Section5 />
      <Section6 />
      <Section7 />
    </div>
  );
}
