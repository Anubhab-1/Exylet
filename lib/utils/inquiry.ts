import type {
  InquiryFieldErrors,
  ProjectInquiryPayload,
} from "@/lib/validation/inquiry";

export type { ProjectInquiryPayload };

export type InquiryResult =
  | { readonly status: "sent" }
  | {
      readonly status: "error";
      readonly message: string;
      readonly fieldErrors?: InquiryFieldErrors;
    };

/**
 * Submits a project inquiry to the internal /api/inquiry Route Handler.
 */
export async function submitProjectInquiry(
  payload: ProjectInquiryPayload
): Promise<InquiryResult> {
  try {
    const response = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => null)) as {
      error?: string;
      fieldErrors?: InquiryFieldErrors;
    } | null;

    if (!response.ok) {
      return {
        status: "error",
        message:
          data?.error ??
          "Unable to submit inquiry right now. Please try again shortly.",
        fieldErrors: data?.fieldErrors,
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
