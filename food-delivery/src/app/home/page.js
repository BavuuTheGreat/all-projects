import { redirect } from "next/navigation"

// The menu now lives at "/". Keep old links to /home working.
export default function HomeRedirect() {
  redirect("/")
}
