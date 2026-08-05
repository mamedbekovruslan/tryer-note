import { LayoutWrapper } from "./LayoutWrapper";
import { PageTree } from "../domains/pages/ui/PageTree";
import { useActivePage } from "../domains/pages/model/useActivePage";

const samplePages = [
  { id: "1", title: "Заметки", content: "Содержимое страницы «Заметки»." },
  { id: "2", title: "Работа", content: "Содержимое страницы «Работа»." },
  { id: "3", title: "Личное", content: "Содержимое страницы «Личное»." },
  { id: "4", title: "Проекты", content: "Содержимое страницы «Проекты»." },
];

function App() {
  const { activePageId, selectPage } = useActivePage(samplePages[0].id);
  const activePage = samplePages.find((page) => page.id === activePageId);

  return (
    <LayoutWrapper
      sidebar={
        <PageTree
          pages={samplePages}
          activePageId={activePageId}
          onSelectPage={selectPage}
        />
      }
    >
      <p className="p-4 text-sm text-muted-foreground">
        {activePage?.content}
      </p>
    </LayoutWrapper>
  );
}

export default App;
