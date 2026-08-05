import { useState } from "react";

export function useActivePage(initialPageId: string) {
  const [activePageId, setActivePageId] = useState(initialPageId);

  return { activePageId, selectPage: setActivePageId };
}
