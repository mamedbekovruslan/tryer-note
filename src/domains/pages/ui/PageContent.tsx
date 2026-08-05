interface PageContentProps {
  title: string;
  content: string;
}

export function PageContent({ title, content }: PageContentProps) {
  return (
    <div className="p-6">
      <h1 className="mb-4 text-2xl font-semibold text-foreground">{title}</h1>
      <p className="text-sm text-muted-foreground">{content}</p>
    </div>
  );
}
