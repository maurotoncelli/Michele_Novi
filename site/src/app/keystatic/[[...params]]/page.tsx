import { notFound } from "next/navigation";
import { pannelloAttivo } from "../../../../keystatic.config";
import KeystaticApp from "../keystatic";

export default function Page() {
  if (!pannelloAttivo) notFound();
  return <KeystaticApp />;
}
