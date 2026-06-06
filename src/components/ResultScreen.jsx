import React from 'react';
import { GRADE_INFO } from '../utils/questionGenerator';

function getRating(correct, total) {
  const pct = correct / total;
  if (pct === 1)   return { stars: 5, msg: '完璧！！天才だ～！🌟', emoji: '🏆' };
  if (pct >= 0.8)  return { stars: 4, msg: 'すごい！よくできました！✨', emoji: '🥇' };
  if (pct >= 0.6)  return { stars: 3, msg: 'よくがんばりました！💪', emoji: '🥈' };
  if (pct >= 0.4)  return { stars: 2, msg: 'もう少し！一緒に練習しよう！📚', emoji: '🥉' };
  return           { stars: 1, msg: 'チャレンジ！諦めないで！🌱', emoji: '🌈' };
}

export default function ResultScreen({ result, onRetry, onChangeGrade }) {
  const { gradeLevel, correct, wrong, unanswered, total } = result;
  const gradeInfo = GRADE_INFO.find((g) => g.level === gradeLevel);
  const { stars, msg, emoji } = getRating(correct, total);
  const pct = Math.round((correct / total) * 100);

  return (
    <div className="result-screen">
      <div className="result-card" style={{ '--grade-color': gradeInfo?.color }}>
        {/* トップ */}
        <div className="result-header" style={{ background: gradeInfo?.color }}>
          <div className="result-emoji">{emoji}</div>
          <h2 className="result-grade">{gradeInfo?.label}</h2>
        </div>

        {/* スコア円 */}
        <div className="result-body">
          <div className="score-circle" style={{ borderColor: gradeInfo?.color }}>
            <span className="score-num">{correct}</span>
            <span className="score-sep">/</span>
            <span className="score-total">{total}</span>
          </div>

          <div className="score-pct" style={{ color: gradeInfo?.color }}>
            {pct}点
          </div>

          {/* 星 */}
          <div className="stars-row">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className={`star ${i < stars ? 'filled' : 'empty'}`}>
                ★
              </span>
            ))}
          </div>

          <p className="result-msg">{msg}</p>

          {/* 詳細内訳 */}
          <div className="result-breakdown">
            <div className="breakdown-item correct-item">
              <span className="breakdown-icon">✓</span>
              <span className="breakdown-label">正解</span>
              <span className="breakdown-num">{correct}問</span>
            </div>
            <div className="breakdown-item wrong-item">
              <span className="breakdown-icon">✗</span>
              <span className="breakdown-label">不正解</span>
              <span className="breakdown-num">{wrong}問</span>
            </div>
            {unanswered > 0 && (
              <div className="breakdown-item unanswered-item">
                <span className="breakdown-icon">？</span>
                <span className="breakdown-label">未回答</span>
                <span className="breakdown-num">{unanswered}問</span>
              </div>
            )}
          </div>

          {/* プログレスバー */}
          <div className="result-bar-group">
            <div className="result-bar-row">
              <span className="rbar-label">正解</span>
              <div className="rbar-wrap">
                <div
                  className="rbar-fill correct-fill"
                  style={{ width: `${(correct / total) * 100}%` }}
                />
              </div>
              <span className="rbar-num">{correct}</span>
            </div>
            <div className="result-bar-row">
              <span className="rbar-label">不正解</span>
              <div className="rbar-wrap">
                <div
                  className="rbar-fill wrong-fill"
                  style={{ width: `${(wrong / total) * 100}%` }}
                />
              </div>
              <span className="rbar-num">{wrong}</span>
            </div>
            {unanswered > 0 && (
              <div className="result-bar-row">
                <span className="rbar-label">未回答</span>
                <div className="rbar-wrap">
                  <div
                    className="rbar-fill unanswered-fill"
                    style={{ width: `${(unanswered / total) * 100}%` }}
                  />
                </div>
                <span className="rbar-num">{unanswered}</span>
              </div>
            )}
          </div>
        </div>

        {/* ボタン */}
        <div className="result-actions">
          <button
            className="action-btn retry-btn"
            style={{ background: gradeInfo?.color }}
            onClick={onRetry}
          >
            🔄 もう一度チャレンジ
          </button>
          <button
            className="action-btn change-btn"
            onClick={onChangeGrade}
          >
            🏫 学年を変える
          </button>
        </div>
      </div>
    </div>
  );
}
