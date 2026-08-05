import { Button } from "@/shared/ui/button";

interface PageRecord {
  id: string;
  title: string;
}

interface PageTreeProps {
  pages: PageRecord[];
  activePageId: string;
  onSelectPage: (id: string) => void;
}

export function PageTree({ pages, activePageId, onSelectPage }: PageTreeProps) {
  return (
    <ul className="flex flex-col gap-0.5 p-2">
      {pages.map((page) => (
        <li key={page.id}>
          <Button
            variant={page.id === activePageId ? "secondary" : "ghost"}
            className="w-full justify-start"
            onClick={() => onSelectPage(page.id)}
          >
            {page.title}
          </Button>
        </li>
      ))}
    </ul>
  );
}
