import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="text-center py-8 px-6 text-foreground bg-white rounded-2xl shadow-card mt-10 max-w-6xl mx-auto">
      <div className="flex justify-center gap-5 mb-6">
        <a
          href="#"
          className="flex items-center justify-center w-12 h-12 bg-primary-light rounded-full text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
        >
          <Facebook className="w-5 h-5" />
        </a>
        <a
          href="#"
          className="flex items-center justify-center w-12 h-12 bg-primary-light rounded-full text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
        >
          <Twitter className="w-5 h-5" />
        </a>
        <a
          href="#"
          className="flex items-center justify-center w-12 h-12 bg-primary-light rounded-full text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
        >
          <Instagram className="w-5 h-5" />
        </a>
        <a
          href="#"
          className="flex items-center justify-center w-12 h-12 bg-primary-light rounded-full text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
        >
          <Linkedin className="w-5 h-5" />
        </a>
      </div>
      
      <p className="mb-2">
        Need human assistance? Call: <strong className="text-primary">+65 6123 4567</strong>
      </p>
      <p className="text-muted-foreground">
        &copy; 2025 MediShield Assistant. All rights reserved.
      </p>
    </footer>
  );
};