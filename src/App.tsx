import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { PatternPage } from '@/pages/PatternPage';
import { ProblemPage } from '@/pages/ProblemPage';
import { ConceptsPage } from '@/pages/ConceptsPage';
import { HowPatternsWorkPage } from '@/pages/HowPatternsWorkPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/concepts" element={<ConceptsPage />} />
          <Route path="/how-patterns-work" element={<HowPatternsWorkPage />} />
          <Route path="/pattern/:patternId" element={<PatternPage />} />
          <Route path="/problem/:problemId" element={<ProblemPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
