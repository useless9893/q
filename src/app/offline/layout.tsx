import { Metadata } from "next";

export const metadata: Metadata = {
  title: "You are Offline | QuestionBodh",
  description: "You appear to be offline. Any question papers you previously visited remain accessible.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OfflineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
