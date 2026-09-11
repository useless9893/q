import { Metadata } from "next";

export const metadata: Metadata = {
  title: "You are Offline | QuestionBodh",
  description: "You appear to be offline. Any question papers you previously visited remain accessible.",
};

export default function OfflineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
