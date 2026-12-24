export async function initializePaystack(email: string, amountGhs: number, reference: string, callbackUrl: string) {
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key) throw new Error("Paystack is not configured");
  const response = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      email, amount: Math.round(amountGhs * 100), currency: "GHS",
      reference, callback_url: callbackUrl
    })
  });
  const data = await response.json();
  if (!response.ok || !data.status) throw new Error(data.message || "Unable to initialize payment");
  return data.data as { authorization_url: string; access_code: string; reference: string };
}

export async function verifyPaystack(reference: string) {
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key) throw new Error("Paystack is not configured");
  const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${key}` }, cache: "no-store"
  });
  const data = await response.json();
  if (!response.ok || !data.status) throw new Error(data.message || "Payment verification failed");
  return data.data;
}
