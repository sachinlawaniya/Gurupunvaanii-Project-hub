export async function trackEvent(eventType: string, details?: {
  page?: string;
  projectId?: string;
  tab?: string;
  metadata?: Record<string, any>;
}) {
  try {
    const response = await fetch("/api/tracking/event", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        eventType,
        page: details?.page,
        projectId: details?.projectId,
        tab: details?.tab,
        metadata: details?.metadata ? JSON.stringify(details.metadata) : undefined,
      }),
    });
    if (!response.ok) {
      console.warn("Failed to track event:", response.statusText);
    }
  } catch (err) {
    console.warn("Event tracking error:", err);
  }
}
