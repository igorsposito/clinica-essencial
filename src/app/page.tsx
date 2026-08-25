import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import AuthorityRibbon from '@/components/AuthorityRibbon/AuthorityRibbon';
import Doctors from '@/components/Doctors/Doctors';
import Specialties from '@/components/Specialties/Specialties';
import Exams from '@/components/Exams/Exams';
import Insurance from '@/components/Insurance/Insurance';
import Units from '@/components/Units/Units';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <AuthorityRibbon />
      <Doctors />
      <Specialties />
      <Exams />
      <Insurance />
      <Units />
      <Footer />
    </main>
  );
}