import "./App.css";
import Lists from "./Components/Lists";
import type { categoryType } from "./Types/listType";

function App() {
  const categories: categoryType[] = [
    {
      title: "About YouTube",
      items: [
        { listContent: "About" },
        { listContent: "Blog" },
        { listContent: "About" },
        { listContent: "Blog" },
        { listContent: "How YouTube Works" },
      ],
    },
    {
      title: "Products",
      items: [
        { listContent: "YouTube Kids" },
        { listContent: "YouTube Music" },
        { listContent: "YouTube Kids" },
        { listContent: "YouTube Music" },
        { listContent: "YouTube Kids" },
        { listContent: "YouTube Music" },
        { listContent: "YouTube Music" },
        { listContent: "YouTube Kids" },
        { listContent: "YouTube Music" },
      ],
    },
    {
      title: "About Business",
      items: [{ listContent: "YouTube Kids" }, { listContent: "YouTube Kids" }],
    },
    {
      title: "For Creators",

      items: [
        {
          listContent: "Creator Researcher",
        },
        {
          listContent: "Artist Youtube",
        },
        {
          listContent: "Creator Researcher",
        },
        {
          listContent: "Artist Youtube",
        },
        {
          listContent: "Artist Youtube",
        },
        {
          listContent: "Creator Researcher",
        },
        {
          listContent: "Artist Youtube",
        },
      ],
    },
    {
      title: "Our Communities",
      items: [
        {
          listContent: "Creator For Change",
        },
        {
          listContent: "Creator For Change",
        },
      ],
    },
  ];
  return (
    <div>
      <Lists categories={categories} />
    </div>
  );
}

export default App;
