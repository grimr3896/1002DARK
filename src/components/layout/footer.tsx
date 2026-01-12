import Link from "next/link";

export function Footer() {
  return (
    <footer className="py-8 md:px-8 bg-secondary text-secondary-foreground">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-bold font-headline text-lg">Global Careers Portal</h3>
            <p className="text-sm text-muted-foreground">Connecting qualified talent to verified employers.</p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <div className="flex flex-col items-center md:items-start gap-1">
              <h4 className="font-semibold mb-1">Company</h4>
              <Link href="/recruitment-process" className="text-sm text-muted-foreground hover:text-primary">Recruitment Process</Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact Us</Link>
            </div>
            <div className="flex flex-col items-center md:items-start gap-1">
              <h4 className="font-semibold mb-1">Legal</h4>
              <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
              <Link href="/terms-conditions" className="text-sm text-muted-foreground hover:text-primary">Terms & Conditions</Link>
              <Link href="/fraud-warning" className="text-sm text-muted-foreground hover:text-primary">Fraud Warning</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>This platform is developed strictly for academic purposes as part of a group project.</p>
        </div>
      </div>
    </footer>
  );
}
