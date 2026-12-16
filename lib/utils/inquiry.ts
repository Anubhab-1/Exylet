export interface ProjectInquiryPayload {
  readonly fullName: string;
  readonly email: string;
  readonly businessName: string;
  readonly category: string;
  readonly description: string;
}

export type InquiryResult =
  | { readonly status: "preview" }
  | { readonly status: "sent" }
  | { readonly status: "error"; readonly message: string };

/**
 * Configurable inquiry submission handler.
 * Set NEXT_PUBLIC_INQUIRY_ENDPOINT to connect a live form backend or API route.
 */
export async function submitProjectInquiry(
  payload: ProjectInquiryPayload
): Promise<InquiryResult> {
  const endpoint = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT;

  if (!endpoint) {
    return { status: "preview" };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        status: "error",
        message: "Unable to submit inquiry right now. Please try again shortly.",
      };
    }

    return { status: "sent" };
  } catch {
    return {
      status: "error",
      message: "Network error while submitting inquiry. Please try again.",
    };
  }
}
