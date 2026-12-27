import { Metadata } from "next";
import NotFoundComponent from "./components/shared/NotFound";

export const metadata: Metadata = {
  title: "Error 404 | Ngo Duc Khoa",
};

export default function NotFound() {
  return (
    <NotFoundComponent
      title="Error 404!"
      description="Oops! This page could not be found. Use the button below to head back to the portfolio homepage."
    />
  );
}
