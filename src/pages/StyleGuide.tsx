
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const StyleGuide = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <Link to="/">
          <Button variant="link" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>
        <h1 className="text-4xl font-bold mb-2">Style Guide</h1>
        <p className="text-gray-600">A comprehensive guide to typography styles used throughout the application.</p>
      </div>

      <div className="space-y-12">
        {/* Hero Section Typography */}
        <section>
          <h2 className="text-2xl font-bold mb-6 pb-2 border-b">Hero Section Typography</h2>
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h1 className="text-7xl font-grotesk tracking-tight leading-[1.1]">
                  Turn Your Software Vision into{" "}
                  <span style={{ fontFamily: 'Baskervville', fontStyle: 'italic' }} className="text-[120%] -mt-6 inline-block">
                    reality
                  </span>
                </h1>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium mb-2">Styles:</h3>
                <ul className="space-y-2 text-sm">
                  <li><span className="font-medium">Main Text:</span> text-7xl, font-grotesk, tracking-tight, leading-[1.1]</li>
                  <li><span className="font-medium">Accent Text:</span> font-family: Baskervville, font-style: italic, text-[120%]</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section Headers */}
        <section>
          <h2 className="text-2xl font-bold mb-6 pb-2 border-b">Section Headers</h2>
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-grotesk">
                  <span style={{ fontFamily: 'Baskervville', fontStyle: 'italic' }} className="text-[120%]">Welcome</span>
                  <span className="font-grotesk"> to the new age</span>
                </h2>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium mb-2">Styles:</h3>
                <ul className="space-y-2 text-sm">
                  <li><span className="font-medium">Container:</span> text-4xl md:text-5xl font-grotesk</li>
                  <li><span className="font-medium">Accent:</span> font-family: Baskervville, font-style: italic, text-[120%]</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Body Text */}
        <section>
          <h2 className="text-2xl font-bold mb-6 pb-2 border-b">Body Text Styles</h2>
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-lg text-gray-600">Standard paragraph text with highlighted sections like <span className="bg-[#FEF7CD]">this important information</span> that needs to stand out.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium mb-2">Styles:</h3>
                <ul className="space-y-2 text-sm">
                  <li><span className="font-medium">Base:</span> text-lg text-gray-600</li>
                  <li><span className="font-medium">Highlight:</span> bg-[#FEF7CD]</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Card Typography */}
        <section>
          <h2 className="text-2xl font-bold mb-6 pb-2 border-b">Pricing Card Typography</h2>
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-medium capitalize">Full-Stack Partner</h2>
                <div className="text-4xl font-medium">$4,799</div>
                <p className="text-xs text-muted-foreground">Per Month</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium mb-2">Styles:</h3>
                <ul className="space-y-2 text-sm">
                  <li><span className="font-medium">Title:</span> text-xl font-medium capitalize</li>
                  <li><span className="font-medium">Price:</span> text-4xl font-medium</li>
                  <li><span className="font-medium">Subtitle:</span> text-xs text-muted-foreground</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StyleGuide;
