import ModalProvider from "@/components/ModalProvider";
import { MaskContext } from "@/contexts/MaskContext";
import { HopSensoryPanelMask } from "@/lib/Converter/Masks";

const mask = { mask: HopSensoryPanelMask };
export default function BreweryEditorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <MaskContext value={mask}>{children}</MaskContext>;
  // return <ModalProvider>{children}</ModalProvider>;
}
