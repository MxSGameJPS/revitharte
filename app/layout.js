import "./globals.css";
import { Fraunces, Work_Sans } from "next/font/google";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600"], style: ["normal", "italic"] });
const body = Work_Sans({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "600"] });

export const metadata = { title: "Revitharte | Clínica Estética em Dois Irmãos - RS", description: "Clínica de estética no centro de Dois Irmãos com atendimento agendado e individual. Avaliação 5 estrelas. Agende pelo WhatsApp (51) 99937-5979." };
export const viewport = { themeColor: "#0B565C" };

export default function RootLayout({ children }) {
  return <html lang="pt-BR" className={display.variable + " " + body.variable}><body>{children}</body></html>;
}
