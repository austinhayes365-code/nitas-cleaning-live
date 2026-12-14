import { createHash } from "node:crypto";
import { Resend } from "resend";
import { cleaningServices, commercialProperties, roomCounts } from "../../quote-options";

const maxBodyBytes = 16_384;
const unavailable = "We couldn’t send your request right now. Please try again or call 843-653-5138.";

function errorResponse(message: string, status: number) {
  return Response.json({ message }, { status });
}

async function readBody(request: Request): Promise<unknown> {
  if (!request.body) throw new SyntaxError("Missing request body");
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let body = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBodyBytes) {
      await reader.cancel();
      throw new RangeError("Request too large");
    }
    body += decoder.decode(value, { stream: true });
  }

  return JSON.parse(body + decoder.decode());
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return errorResponse("Submit your request using the quote form.", 415);
  }
  const origin = request.headers.get("origin");
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
      (origin && origin !== new URL(request.url).origin)) {
    return errorResponse("Open the quote form on Nita’s website and try again.", 403);
  }

  let body: unknown;
  try {
    body = await readBody(request);
  } catch (error) {
    return error instanceof RangeError
      ? errorResponse("Your request is too long. Please shorten your additional information.", 413)
      : errorResponse("Please check your quote request and try again.", 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return errorResponse("Please check your quote request and try again.", 400);
  }
  const fields = body as Record<string, unknown>;
  const value = (name: string) => typeof fields[name] === "string" ? fields[name].trim() : "";

  if (fields.website !== undefined && fields.website !== "") {
    return errorResponse("Please submit your request using the quote form.", 400);
  }

  const property = value("property");
  const cleaning = value("cleaning");
  const fullName = value("fullName");
  const phone = value("phone");
  const digits = phone.replace(/\D/g, "");
  const email = value("email");
  const address = value("address");
  const notes = value("notes");

  if (!cleaningServices.includes(cleaning) || !fullName || fullName.length > 100 ||
      /[\r\n]/.test(fullName) || phone.length > 35 || !/^\+?[\d(). \-]+$/.test(phone) ||
      digits.length < 10 || digits.length > 15 || !address || address.length > 250 ||
      notes.length > 2000 || (fields.notes !== undefined && typeof fields.notes !== "string") ||
      (fields.email !== undefined && typeof fields.email !== "string") ||
      (email && (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)))) {
    return errorResponse("Check the cleaning type and contact details, then try again.", 400);
  }

  let propertyDetails: string[];
  if (property === "Residential") {
    const bedrooms = value("bedrooms");
    const bathrooms = value("bathrooms");
    if (!roomCounts.includes(bedrooms) || !roomCounts.includes(bathrooms)) {
      return errorResponse("Select the number of bedrooms and bathrooms.", 400);
    }
    propertyDetails = ["Property: Residential", `Bedrooms: ${bedrooms}`, `Bathrooms: ${bathrooms}`];
  } else if (property === "Commercial") {
    const commercialType = value("commercialType");
    const squareFeet = value("squareFeet");
    const restrooms = value("restrooms");
    if (!commercialProperties.includes(commercialType) || !/^[1-9]\d{0,8}$/.test(squareFeet) ||
        !roomCounts.includes(restrooms)) {
      return errorResponse("Check the commercial property type, square footage and number of restrooms.", 400);
    }
    propertyDetails = [`Property: Commercial – ${commercialType}`, `Approximate square footage: ${squareFeet}`, `Restrooms: ${restrooms}`];
  } else {
    return errorResponse("Choose Residential or Commercial.", 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NITA_NOTIFICATION_EMAIL;
  const from = process.env.NITA_NOTIFICATION_FROM;
  if (!apiKey || !to || !from) {
    return errorResponse(unavailable, 503);
  }

  const subject = `New cleaning quote request – ${property}`;
  const text = [
    ...propertyDetails,
    `Cleaning type: ${cleaning}`,
    "",
    `Full name: ${fullName}`,
    `Phone number: ${phone}`,
    `Email: ${email || "Not provided"}`,
    `Service address: ${address}`,
    "",
    "Additional information",
    notes || "None provided.",
  ].join("\n");
  const key = createHash("sha256").update(JSON.stringify([from, to, subject, text])).digest("hex");

  try {
    const { data, error } = await new Resend(apiKey).emails.send(
      { from: from.includes("<") ? from : `Nita’s Cleaning Quote <${from}>`, to, subject, text, ...(email && { replyTo: email }) },
      { idempotencyKey: `cleaning-quote/${key}` },
    );
    if (error || !data?.id) {
      console.error("Quote email was not accepted", { error: error?.name });
      return errorResponse(unavailable, 502);
    }
  } catch {
    console.error("Quote email provider could not be reached");
    return errorResponse(unavailable, 502);
  }

  return Response.json({ received: true });
}
