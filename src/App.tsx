import { AnimatePresence, motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Home } from "@/pages/Home";
import { Quiz } from "@/pages/Quiz";
import { Results } from "@/pages/Results";
import { Flashcards } from "@/pages/Flashcards";
import { Settings } from "@/pages/Settings";
import { BlockPicker } from "@/pages/BlockPicker";
import { useStore } from "@/store/useStore";

const variants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export default function App() {
  const route = useStore((s) => s.route);

  let page: React.ReactNode;
  switch (route.name) {
    case "home":
      page = <Home />;
      break;
    case "quiz":
      page = <Quiz />;
      break;
    case "results":
      page = <Results />;
      break;
    case "flashcards":
      page = <Flashcards />;
      break;
    case "settings":
      page = <Settings />;
      break;
    case "block-picker":
      page = <BlockPicker />;
      break;
    case "search":
      page = <Home />;
      break;
  }

  return (
    <ThemeProvider>
      <Layout>
        <AnimatePresence mode="wait">
          <motion.div
            key={route.name}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {page}
          </motion.div>
        </AnimatePresence>
      </Layout>
    </ThemeProvider>
  );
}
