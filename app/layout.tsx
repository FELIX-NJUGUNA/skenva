import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AnimatedSection from "../components/AnimatedSection";
import "./globals.css";

const RootLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <AnimatedSection id="contact">
          <Footer />
        </AnimatedSection>
      </body>
    </html>
  );
};

export default RootLayout;
