import { Button } from "@/shared/ui/button";

interface PageRecord {
  id: string;
  title: string;
}

interface PageTreeProps {
  pages: PageRecord[];
}

export function PageTree({ pages }: PageTreeProps) {
  return (
    <ul className="flex flex-col gap-0.5 p-2">
      {pages.map((page) => (
        <li key={page.id}>
          <Button variant="ghost" className="w-full justify-start">
            {page.title}
          </Button>
        </li>
      ))}
    </ul>
  );
}
