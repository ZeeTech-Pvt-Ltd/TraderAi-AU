import Container from '../components/Container';
import Reveal from '../components/Reveal';
import RegisterForm from '../components/RegisterForm';

export default function Contact() {
  return (
    <>
      <section
        className="relative flex items-center overflow-hidden border-b border-white/10 bg-navy-900 py-16 text-ondark md:min-h-[480px]"
        style={{
          backgroundImage:
            'radial-gradient(900px 400px at 80% -10%, rgba(23,105,224,0.22), transparent 60%), radial-gradient(700px 360px at 5% 110%, rgba(15,167,158,0.16), transparent 55%)',
        }}
      >
        <Container>
          <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h1 className="text-4xl text-ondark md:text-5xl">Get Started With Trader AI</h1>
              <p className="mt-4 max-w-[46ch] text-lg text-ondark-muted">
                Enter your details below and our team will be in touch with the next steps to access
                the platform.
              </p>
            </div>
            <img
              src="/assets/img/contact-illustration.webp"
              alt="Contact support illustration with email, phone and chat icons"
              width={720}
              height={540}
              loading="eager"
              decoding="async"
              className="mx-auto max-h-[360px] w-full object-contain"
            />
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-xl">
            <Reveal>
              <div className="text-center">
                <h2 className="text-3xl">Create Your Free Account</h2>
                <p className="mt-3 text-ink-500">
                  Quick to set up. No payment required, and your details are only used to get your
                  account ready.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="mt-8">
                <RegisterForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
