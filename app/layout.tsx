import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FxProvider } from "@/components/fx";
import { ParticlesRoot } from "@/components/particles";
import { HomeButton } from "@/components/home-button";
import { TapHearts } from "@/components/tap-hearts";
import { SoundToggle } from "@/components/sound-toggle";
import { Soundtrack } from "@/components/soundtrack";

const body = Plus_Jakarta_Sans({ variable: "--ff-body", subsets: ["latin"] });
const display = Bricolage_Grotesque({ variable: "--ff-display", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Feliz cumpleaños, Rubelia",
  description: "Una sorpresa para Rubelia",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${body.variable} ${display.variable} antialiased`}>
      <body className="bg-[#fff0f6] font-sans">
        <FxProvider>
          <ParticlesRoot>
            <SoundToggle />
            <HomeButton />
            <TapHearts />
            <Soundtrack />
            {children}
          </ParticlesRoot>
        </FxProvider>
      </body>
    </html>
  );
}
