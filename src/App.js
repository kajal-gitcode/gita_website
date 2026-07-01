import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ChapterPage from "./pages/ChapterPage";
import VersePage from "./pages/VersePage";
import SearchResults from "./pages/SearchResults";
import ReaderPage from "./pages/ReaderPage"; 
import { ReaderProvider } from "./context/ReaderContext";
import { AudioProvider } from "./context/AudioContext";


import StudyLayout from "./layouts/StudyLayout";

function App() {
  return (
    <ReaderProvider>
      <AudioProvider>
        <Router basename="gitasupersite">
          <Routes>
            <Route element={<StudyLayout />}>
              <Route path="" element={<HomePage />} />
              <Route path="chapter/:chapterId" element={<ChapterPage />} />
              <Route path="chapter/:chapterId/verse/:verseId" element={<VersePage />} />
              <Route path="search/:query" element={<SearchResults />} />
            </Route>

            <Route path="reader" element={<ReaderPage />} />
          </Routes>
        </Router>
      </AudioProvider>
    </ReaderProvider>
  );
}

export default App;



