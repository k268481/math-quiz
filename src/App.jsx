import React, { useState, useCallback } from 'react';
import GradeSelector from './components/GradeSelector';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { generateQuestions } from './utils/questionGenerator';

const TOTAL_QUESTIONS = 10;

/** localStorageから進捗を読み込む */
function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem('mathQuizProgress') || '{}');
  } catch {
    return {};
  }
}

/** localStorageへ進捗を保存する */
function saveProgress(progressData) {
  try {
    localStorage.setItem('mathQuizProgress', JSON.stringify(progressData));
  } catch {
    // storageが使えない環境では無視
  }
}

export default function App() {
  const [screen, setScreen] = useState('grade'); // 'grade' | 'quiz' | 'result'
  const [gradeLevel, setGradeLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [lastResult, setLastResult] = useState(null); // { correct, wrong, unanswered, total }
  const [progress, setProgress] = useState(loadProgress); // 各学年の進捗

  /** 進捗を更新して保存 */
  const updateProgress = useCallback((level, stats) => {
    setProgress((prev) => {
      const next = { ...prev, [level]: { ...stats, lastPlayed: new Date().toLocaleDateString('ja-JP') } };
      saveProgress(next);
      return next;
    });
  }, []);

  /** 学年ボタンをクリック */
  const handleGradeSelect = useCallback((level) => {
    const qs = generateQuestions(level, TOTAL_QUESTIONS);
    setGradeLevel(level);
    setQuestions(qs);
    setLastResult(null);
    setScreen('quiz');
  }, []);

  /** クイズ完了（全問終了） */
  const handleQuizFinish = useCallback((result) => {
    updateProgress(result.gradeLevel, {
      correct: result.correct,
      wrong: result.wrong,
      unanswered: result.unanswered,
      total: result.total,
    });
    setLastResult(result);
    setScreen('result');
  }, [updateProgress]);

  /** クイズ中断（ホームへ戻る） */
  const handleQuizAbort = useCallback((partialResult) => {
    // 中断時も進捗を保存
    updateProgress(partialResult.gradeLevel, {
      correct: partialResult.correct,
      wrong: partialResult.wrong,
      unanswered: partialResult.unanswered,
      total: partialResult.total,
    });
    setScreen('grade');
    setGradeLevel(null);
    setQuestions([]);
  }, [updateProgress]);

  /** もう一度チャレンジ */
  const handleRetry = useCallback(() => {
    const qs = generateQuestions(gradeLevel, TOTAL_QUESTIONS);
    setQuestions(qs);
    setLastResult(null);
    setScreen('quiz');
  }, [gradeLevel]);

  /** 学年選択へ戻る */
  const handleChangeGrade = useCallback(() => {
    setScreen('grade');
    setGradeLevel(null);
    setQuestions([]);
    setLastResult(null);
  }, []);

  return (
    <div className="app">
      {screen === 'grade' && (
        <GradeSelector
          onSelect={handleGradeSelect}
          progress={progress}
        />
      )}
      {screen === 'quiz' && questions.length > 0 && (
        <QuizScreen
          gradeLevel={gradeLevel}
          questions={questions}
          onFinish={handleQuizFinish}
          onAbort={handleQuizAbort}
        />
      )}
      {screen === 'result' && lastResult && (
        <ResultScreen
          result={lastResult}
          onRetry={handleRetry}
          onChangeGrade={handleChangeGrade}
        />
      )}

    </div>
  );
}
