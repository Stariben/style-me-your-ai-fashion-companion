import LandingNav from '@/components/b2b/LandingNav';
import LandingHero from '@/components/b2b/LandingHero';
import LandingSteps from '@/components/b2b/LandingSteps';
import LandingBenefits from '@/components/b2b/LandingBenefits';
import LandingDeploy from '@/components/b2b/LandingDeploy';
import LandingFooter from '@/components/b2b/LandingFooter';
import DemoForm from '@/components/b2b/DemoForm';

export default function BrandLanding() {
  return (
    <div lang="fr" className="min-h-screen">
      <LandingNav />
      <main>
        <LandingHero />
        <LandingSteps />
        <LandingBenefits />
        <LandingDeploy />
        <section id="demo" className="mx-auto max-w-3xl scroll-mt-8 px-5 py-20">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Demander une démo</h2>
          <p className="mt-3 text-sm text-muted-foreground">Présentez-nous votre marque et votre boutique.</p>
          <DemoForm />
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}