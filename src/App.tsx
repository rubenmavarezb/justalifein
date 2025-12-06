import React from "react";
import JustALifeInWebsite from "./Component";

export default function App() {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap');
          
          :root {
            --background: 0 0% 97%;
            --foreground: 0 0% 10%;
            --primary: 0 0% 9%;
            --primary-foreground: 0 0% 98%;
            --secondary: 0 0% 96.1%;
            --secondary-foreground: 0 0% 9%;
            --muted: 0 0% 96.1%;
            --muted-foreground: 0 0% 45.1%;
            --accent: 0 0% 96.1%;
            --accent-foreground: 0 0% 9%;
            --border: 0 0% 89.8%;
            --input: 0 0% 89.8%;
            --ring: 0 0% 3.9%;
            --radius: 0rem;
          }
          
          .dark {
            --background: 0 0% 5% !important;
            --foreground: 0 0% 95% !important;
            --primary: 0 0% 98% !important;
            --primary-foreground: 0 0% 9% !important;
            --secondary: 0 0% 14.9% !important;
            --secondary-foreground: 0 0% 98% !important;
            --muted: 0 0% 14.9% !important;
            --muted-foreground: 0 0% 63.9% !important;
            --accent: 0 0% 14.9% !important;
            --accent-foreground: 0 0% 98% !important;
            --border: 0 0% 14.9% !important;
            --input: 0 0% 14.9% !important;
            --ring: 0 0% 83.1% !important;
          }
        `,
        }}
      />
      <JustALifeInWebsite />
    </>
  );
}
