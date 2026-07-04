import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ComplianceImperative from "@/components/ComplianceImperative";
import InfrastructureNodes from "@/components/InfrastructureNodes";
import EnterpriseSecurity from "@/components/EnterpriseSecurity";
import ProvenExecution from "@/components/ProvenExecution";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ComplianceImperative />
        <InfrastructureNodes />
        <EnterpriseSecurity />
        <ProvenExecution />
      </main>
      <Footer />
    </>
  );
}
