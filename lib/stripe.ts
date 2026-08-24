import Stripe from "stripe";

let client: Stripe | null = null;

export function stripe(): Stripe {
  if (!client) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error(
        "STRIPE_SECRET_KEY is not set. Add your Stripe secret key to " +
          "your environment variables -- see SETUP.md."
      );
    }
    client = new Stripe(key);
  }
  return client;
}
