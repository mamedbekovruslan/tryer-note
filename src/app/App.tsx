import { LayoutWrapper } from "./LayoutWrapper";
import { PageTree } from "../domains/pages/ui/PageTree";

const samplePages = [
  { id: "1", title: "Заметки" },
  { id: "2", title: "Работа" },
  { id: "3", title: "Личное" },
  { id: "4", title: "Проекты" },
];

function App() {
  return (
    <LayoutWrapper sidebar={<PageTree pages={samplePages} />}>
      <p className="p-4 text-sm text-muted-foreground">
        Здесь будет содержимое страницы
      </p>
    </LayoutWrapper>
  );
}

export default App;
