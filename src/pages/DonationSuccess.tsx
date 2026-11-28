import { Link, useSearchParams } from "react-router-dom";

const DonationSuccess = () => {
  const [searchParams] = useSearchParams();
  const amount = searchParams.get("amount");

  return (
    <div className="min-h-[70vh] flex items-center px-5 sm:px-8 md:px-12 bg-background">
      <div className="max-w-xl">
        <p className="font-montserrat text-[11px] uppercase tracking-[0.22em] text-primary mb-5">
          Donation received
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] mb-6">
          Thank you.
        </h1>
        {amount && (
          <p className="font-display text-3xl text-primary mb-6">
            ${parseFloat(amount).toFixed(2)}
          </p>
        )}
        <p className="font-montserrat text-lg text-muted-foreground leading-relaxed mb-10">
          Your gift helps fund year-round sports training and competition for athletes with intellectual disabilities. You should get a confirmation email shortly.
        </p>
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          <Link
            to="/"
            className="inline-flex bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
          >
            Back to home
          </Link>
          <Link
            to="/polar-plunge"
            className="font-montserrat text-sm underline underline-offset-4 decoration-foreground/25 hover:decoration-foreground/70"
          >
            See Polar Plunge
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DonationSuccess;
