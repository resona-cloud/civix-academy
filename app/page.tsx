import { redirect } from "next/navigation";

// The Overview dashboard is placeholder-only for now; Training is the home screen.
export default function HomePage() {
  redirect("/training");
}
