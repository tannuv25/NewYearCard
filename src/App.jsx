import { useState } from "react";
import Envelope from "./components/Envelope";
import CardLayout from "./components/CardLayout";
import { pages } from "./data/content";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState(0);

  if (!opened) {
    return <Envelope onOpen={() => setOpened(true)} />;
  }

  const nextPage = () => {
    if (page < pages.length - 1) {
      setPage(page + 1);
    }
  };

  const closeCard = () => {
    setPage(0);        // reset pages
    setOpened(false);  // envelope band
  };

  return (
    <CardLayout
      title={pages[page].title}
      text={pages[page].text}
      onNext={nextPage}
      onClose={closeCard}
      isLast={page === pages.length - 1}
    />
  );
}
