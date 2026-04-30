import { redirect } from "next/navigation";

/** Old URL — orders are placed at `/place-order` without online checkout. */
export default function CheckoutRedirectPage() {
  redirect("/place-order");
}
