import React from 'react';
import { GRADE_INFO } from '../utils/questionGenerator';

const schoolGroups = ['小学校', '中学校', '高校'];

/** 進捗バッジ表示コンポーネント */
function ProgressBadge({ stats }) {
  if (!stats) {
    return <span className="progress-badge untried">未挑戦</span>;
  }
  const { correct, wrong, unanswered } = stats;
  return (
    <div className="progress-badge tried">
      <span className="pb-correct">✓{correct}</span>
      <span className="pb-wrong">✗{wrong}</span>
      {unanswered > 0 && <span className="pb-unanswered">？{unanswered}</span>}
    </div>
  );
}

export default function GradeSelector({ onSelect, progress = {} }) {
  return (
    <div className="grade-selector">
      <div className="title-area">
        <div className="title-emoji">🧮</div>
        <h1 className="app-title">算数・数学クイズ</h1>
        <p className="app-subtitle">学年を選んでクイズをスタートしよう！</p>
      </div>

      {schoolGroups.map((school) => {
        const grades = GRADE_INFO.filter((g) => g.school === school);
        const schoolEmoji = school === '小学校' ? '🏫' : school === '中学校' ? '🏢' : '🎓';
        const schoolClass = school === '小学校' ? 'elementary' : school === '中学校' ? 'middle' : 'high';
        return (
          <div key={school} className={`school-group ${schoolClass}`}>
            <h2 className="school-label">
              {schoolEmoji} {school}
            </h2>
            <div className="grade-grid">
              {grades.map((grade) => {
                const stats = progress[grade.level] || null;
                return (
                  <button
                    key={grade.level}
                    className="grade-btn"
                    style={{ '--grade-color': grade.color }}
                    onClick={() => onSelect(grade.level)}
                  >
                    <span className="grade-emoji">{grade.emoji}</span>
                    <span className="grade-name">
                      {grade.label.replace('小学', '').replace('中学', '').replace('高校', '')}
                    </span>
                    <ProgressBadge stats={stats} />
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* 凡例 */}
      <div className="legend">
        <span className="pb-correct">✓ 正解</span>
        <span className="pb-wrong">✗ 不正解</span>
        <span className="pb-unanswered">？ 未回答</span>
      </div>
    </div>
  );
}
