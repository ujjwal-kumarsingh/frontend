import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ComplaintForm from "../components/crm/ComplaintForm";

export default function CRM() {
  return (
    <>
      <Navbar />
      <main className="pt-24 max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">CRM Portal</h1>
        <ComplaintForm />
      </main>
      <Footer />
    </>
  );
}
