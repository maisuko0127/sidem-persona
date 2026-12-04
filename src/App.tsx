import { useEffect, useState } from 'react';
import { Archive } from './components/Archive';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Method } from './components/Method';
import { Quiz } from './components/Quiz';
import { Result } from './components/Result';
import { TraitSection } from './components/TraitSection';
import { createDiagnosis } from './lib/scoring';
import type { Answers, Diagnosis } from './types';

type View = 'home' | 'quiz' | 'result';

export default function App() {
  const [view, setView] = useState<View>('home');
  const [answers, setAnswers] = useState<Answers>({});
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [pendingHash, setPendingHash] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view]);

  useEffect(() => {
    if (view !== 'home' || !pendingHash) return;
    const timer = window.setTimeout(() => {
      document.querySelector(pendingHash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setPendingHash(null);
    }, 80);
    return () => window.clearTimeout(timer);
  }, [view, pendingHash]);

  const goHomeTo = (hash = '#top') => {
    setPendingHash(hash);
    setView('home');
  };

  const startQuiz = () => {
    setAnswers({});
    setDiagnosis(null);
    setView('quiz');
  };

  const handleAnswer = (id: string, value: number) => {
    setAnswers((current) => ({ ...current, [id]: value }));
  };

  const submitQuiz = () => {
    if (Object.keys(answers).length < 40) return;
    setDiagnosis(createDiagnosis(answers));
    setView('result');
  };

  if (view === 'quiz') {
    return <Quiz answers={answers} onChange={handleAnswer} onSubmit={submitQuiz} onExit={() => setView('home')} />;
  }

  if (view === 'result' && diagnosis) {
    return <Result diagnosis={diagnosis} onRestart={startQuiz} onHome={() => goHomeTo('#top')} onNavigate={goHomeTo} />;
  }

  return (
    <div>
      <Header onStart={startQuiz} />
      <main>
        <Hero onStart={startQuiz} />
        <TraitSection />
        <Archive />
        <Method />
      </main>
      <Footer onStart={startQuiz} />
    </div>
  );
}
