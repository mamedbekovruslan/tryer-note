import { LayoutWrapper } from "./LayoutWrapper";
import { PageTree } from "../domains/pages/ui/PageTree";
import { PageContent } from "../domains/pages/ui/PageContent";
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
      {activePage && (
        <PageContent title={activePage.title} content={activePage.content} />
      )}
    </LayoutWrapper>
  );
}

export default App;
