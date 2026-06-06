import React, { useState, useEffect } from 'react';
import { GRADE_INFO } from '../utils/questionGenerator';

/** 中断確認ダイアログ */
function QuitDialog({ onConfirm, onCancel, gradeColor }) {
  return (
    <div className="dialog-overlay">
      <div className="dialog-box">
        <div className="dialog-emoji">🏃</div>
        <h3 className="dialog-title">クイズを中断しますか？</h3>
        <p className="dialog-msg">
          ここまでの進捗は保存されます。<br />
          途中の問題は「未回答」として記録されます。
        </p>
        <div className="dialog-actions">
          <button
            className="dialog-btn confirm"
            style={{ background: gradeColor }}
            onClick={onConfirm}
          >
            中断してホームへ
          </button>
          <button className="dialog-btn cancel" onClick={onCancel}>
            クイズを続ける
          </button>
        </div>
      </div>
    </div>
  );
}

export default function QuizScreen({ gradeLevel, questions, onFinish, onAbort }) {
  const [index, setIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [answers, setAnswers] = useState([]); // [{isCorrect: bool, topic: string}]
  const [shaking, setShaking] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [showQuitDialog, setShowQuitDialog] = useState(false);

  const gradeInfo = GRADE_INFO.find((g) => g.level === gradeLevel);
  const current = questions[index];
  const total = questions.length;

  // 現在のスコアをanswersから計算
  const score = answers.filter((a) => a.isCorrect).length;

  useEffect(() => {
    setUserAnswer('');
    setSubmitted(false);
    setIsCorrect(false);
    setShaking(false);
    setCelebrating(false);
  }, [index]);

  const handleSubmit = () => {
    if (!userAnswer.trim()) return;
    const correct = userAnswer.trim() === current.answer.trim();
    setIsCorrect(correct);
    setSubmitted(true);
    setAnswers((prev) => [...prev, { isCorrect: correct, topic: current.topic }]);

    if (correct) {
      setCelebrating(true);
      setTimeout(() => setCelebrating(false), 800);
    } else {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
    }
  };

  const handleNext = () => {
    if (index + 1 >= total) {
      // 全問終了
      const finalAnswers = [...answers]; // 既にsubmitで追加済み
      const correct = finalAnswers.filter((a) => a.isCorrect).length;
      const wrong = finalAnswers.filter((a) => !a.isCorrect).length;
      onFinish({
        gradeLevel,
        correct,
        wrong,
        unanswered: 0,
        total,
        answers: finalAnswers,
      });
    } else {
      setIndex((i) => i + 1);
    }
  };

  /** 中断確定 */
  const handleQuitConfirm = () => {
    // 現在の問題が未回答の場合も含めて集計
    const answeredCorrect = answers.filter((a) => a.isCorrect).length;
    const answeredWrong = answers.filter((a) => !a.isCorrect).length;
    // 現在の問題（表示中で未回答）+ 残りの問題 = 未回答
    const unanswered = total - answers.length - (submitted ? 1 : 0);
    // submitしている場合はanswersに既に入っているのでそのまま
    const finalUnanswered = total - answers.length;

    onAbort({
      gradeLevel,
      correct: answeredCorrect,
      wrong: answeredWrong,
      unanswered: finalUnanswered,
      total,
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !submitted) handleSubmit();
    if (e.key === 'Enter' && submitted) handleNext();
  };

  return (
    <div className="quiz-screen">
      {/* 中断確認ダイアログ */}
      {showQuitDialog && (
        <QuitDialog
          onConfirm={handleQuitConfirm}
          onCancel={() => setShowQuitDialog(false)}
          gradeColor={gradeInfo?.color}
        />
      )}

      {/* ヘッダー */}
      <div className="quiz-header" style={{ '--grade-color': gradeInfo?.color }}>
        <button
          className="quit-btn"
          onClick={() => setShowQuitDialog(true)}
          title="ホームへ戻る"
        >
          ← ホーム
        </button>
        <div className="grade-badge">
          {gradeInfo?.emoji} {gradeInfo?.label}
        </div>
        <div className="score-badge">
          ⭐ {score} / {answers.length}
        </div>
      </div>

      {/* プログレスバー */}
      <div className="progress-bar-wrap">
        <div
          className="progress-bar-fill"
          style={{
            width: `${(answers.length / total) * 100}%`,
            background: gradeInfo?.color,
          }}
        />
        <span className="progress-text">
          {index + 1} / {total}問
        </span>
      </div>

      {/* 問題カード */}
      <div className={`question-card ${celebrating ? 'celebrate' : ''} ${shaking ? 'shake' : ''}`}>
        <div className="topic-tag">{current.topic}</div>
        <div className="question-text">
          {current.question.split('\n').map((line, i) => (
            <span key={i}>
              {line}
              {i < current.question.split('\n').length - 1 && <br />}
            </span>
          ))}
        </div>

        {/* 回答エリア */}
        {!submitted && (
          <div className="answer-area">
            {current.answerType === 'choice' ? (
              <div className="choices-grid">
                {current.choices.map((choice, i) => (
                  <button
                    key={i}
                    className={`choice-btn ${userAnswer === choice ? 'selected' : ''}`}
                    style={{ '--grade-color': gradeInfo?.color }}
                    onClick={() => setUserAnswer(choice)}
                  >
                    <span className="choice-label">{['Ａ', 'Ｂ', 'Ｃ', 'Ｄ'][i]}</span>
                    <span className="choice-text">{choice}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="input-area">
                <input
                  type="text"
                  className="answer-input"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="答えを入力してね"
                  autoFocus
                />
              </div>
            )}

            <button
              className="submit-btn"
              style={{ background: gradeInfo?.color }}
              onClick={handleSubmit}
              disabled={!userAnswer.trim()}
            >
              こたえる！
            </button>
          </div>
        )}

        {/* フィードバック */}
        {submitted && (
          <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
            <div className="feedback-icon">{isCorrect ? '🎉' : '😅'}</div>
            <div className="feedback-message">
              {isCorrect ? (
                <span className="correct-text">せいかい！すごい！</span>
              ) : (
                <span className="incorrect-text">
                  ざんねん…<br />
                  正解は <strong>{current.answer}</strong> だよ
                </span>
              )}
            </div>
            <div className="explanation">
              <span className="explanation-label">💡 解説</span>
              <p>{current.explanation}</p>
            </div>

            <button
              className="next-btn"
              style={{ background: gradeInfo?.color }}
              onClick={handleNext}
            >
              {index + 1 >= total ? '結果を見る 🏆' : 'つぎの問題 →'}
            </button>
          </div>
        )}
      </div>

      {/* ミニ進捗インジケーター */}
      <div className="mini-progress">
        {Array.from({ length: total }, (_, i) => {
          const ans = answers[i];
          let cls = 'dot-empty';
          if (i === index && !submitted) cls = 'dot-current';
          else if (ans) cls = ans.isCorrect ? 'dot-correct' : 'dot-wrong';
          return (
            <span
              key={i}
              className={`progress-dot ${cls}`}
              style={cls === 'dot-current' ? { background: gradeInfo?.color } : {}}
            />
          );
        })}
      </div>
    </div>
  );
}
