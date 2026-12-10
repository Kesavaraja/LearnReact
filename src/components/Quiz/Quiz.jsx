import { useState } from 'react';
import styled from 'styled-components';
import QuizQuestion from './QuizQuestion';
import { useProgress } from '../../context/ProgressContext';

const QuizWrapper = styled.div`
  margin: 40px 0 20px;
  padding: 24px;
  background: ${({ theme }) => theme.cardBg};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
`;

const QuizHeader = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 4px;
  color: ${({ theme }) => theme.text};
`;

const QuizSubtitle = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.textSecondary};
  margin-bottom: 24px;
`;

const SubmitButton = styled.button`
  padding: 10px 24px;
  background: ${({ theme }) => theme.primary};
  color: #000;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 16px;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ResultBox = styled.div`
  margin-top: 20px;
  padding: 20px;
  border-radius: 8px;
  background: ${({ $passed, theme }) =>
    $passed ? `${theme.success}15` : `${theme.danger}15`};
  border: 1px solid ${({ $passed, theme }) =>
    $passed ? theme.success : theme.danger};
`;

const Score = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ $passed, theme }) =>
    $passed ? theme.success : theme.danger};
  margin-bottom: 4px;
`;

const ResultText = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.textSecondary};
`;

const RetryButton = styled.button`
  margin-top: 12px;
  padding: 8px 20px;
  background: none;
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }
`;

export default function Quiz({ questions, topicId }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const { saveQuizScore } = useProgress();

  const handleSelect = (questionId, optionIndex) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const score = questions.reduce((acc, q) => {
      return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
    saveQuizScore(topicId, score, questions.length);
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const allAnswered = questions.every(q => answers[q.id] !== undefined);
  const score = submitted
    ? questions.reduce((acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0), 0)
    : 0;
  const passed = score >= Math.ceil(questions.length * 0.7);

  return (
    <QuizWrapper>
      <QuizHeader>Quiz Time!</QuizHeader>
      <QuizSubtitle>
        Test your understanding with {questions.length} questions (basic to advanced)
      </QuizSubtitle>

      {questions.map((q, idx) => (
        <QuizQuestion
          key={q.id}
          index={idx + 1}
          question={q}
          selectedAnswer={answers[q.id]}
          onSelect={(optionIndex) => handleSelect(q.id, optionIndex)}
          submitted={submitted}
        />
      ))}

      {!submitted ? (
        <SubmitButton onClick={handleSubmit} disabled={!allAnswered}>
          Submit Answers
        </SubmitButton>
      ) : (
        <ResultBox $passed={passed}>
          <Score $passed={passed}>
            {score}/{questions.length}
          </Score>
          <ResultText>
            {passed
              ? 'Great job! You have a solid understanding of this topic.'
              : 'Keep learning! Review the explanations below and try again.'}
          </ResultText>
          <RetryButton onClick={handleRetry}>Try Again</RetryButton>
        </ResultBox>
      )}
    </QuizWrapper>
  );
}
