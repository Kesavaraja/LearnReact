import styled from 'styled-components';

const Wrapper = styled.div`
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid ${({ theme }) => theme.border};

  &:last-of-type {
    border-bottom: none;
  }
`;

const QuestionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
`;

const QuestionNumber = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  background: ${({ theme }) => theme.primary}15;
  padding: 2px 8px;
  border-radius: 4px;
`;

const DifficultyBadge = styled.span`
  font-size: 0.7rem;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
  text-transform: uppercase;
  background: ${({ $level, theme }) =>
    $level === 'basic' ? `${theme.success}20` :
    $level === 'intermediate' ? `${theme.warning}20` :
    `${theme.danger}20`};
  color: ${({ $level, theme }) =>
    $level === 'basic' ? theme.success :
    $level === 'intermediate' ? theme.warning :
    theme.danger};
`;

const QuestionText = styled.p`
  font-size: 0.95rem;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
  margin-bottom: 12px;
  line-height: 1.5;
`;

const Option = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 14px;
  margin-bottom: 6px;
  border-radius: 8px;
  border: 1px solid ${({ $state, theme }) =>
    $state === 'correct' ? theme.success :
    $state === 'wrong' ? theme.danger :
    $state === 'selected' ? theme.primary :
    theme.border};
  background: ${({ $state, theme }) =>
    $state === 'correct' ? `${theme.success}10` :
    $state === 'wrong' ? `${theme.danger}10` :
    $state === 'selected' ? `${theme.primary}10` :
    'transparent'};
  cursor: ${({ $disabled }) => ($disabled ? 'default' : 'pointer')};
  transition: all 0.15s;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.text};

  &:hover {
    background: ${({ $disabled, $state, theme }) =>
      $disabled ? undefined : $state ? undefined : theme.hoverBg};
  }

  input {
    margin-top: 3px;
    accent-color: ${({ theme }) => theme.primary};
  }
`;

const ExplanationBox = styled.div`
  margin-top: 10px;
  padding: 10px 14px;
  border-radius: 6px;
  background: ${({ theme }) => theme.bgSecondary};
  font-size: 0.85rem;
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.5;
`;

export default function QuizQuestion({ index, question, selectedAnswer, onSelect, submitted }) {
  const getOptionState = (optionIdx) => {
    if (!submitted) {
      return selectedAnswer === optionIdx ? 'selected' : null;
    }
    if (optionIdx === question.correctIndex) return 'correct';
    if (selectedAnswer === optionIdx && optionIdx !== question.correctIndex) return 'wrong';
    return null;
  };

  return (
    <Wrapper>
      <QuestionHeader>
        <QuestionNumber>Q{index}</QuestionNumber>
        <DifficultyBadge $level={question.difficulty}>{question.difficulty}</DifficultyBadge>
      </QuestionHeader>
      <QuestionText>{question.question}</QuestionText>
      {question.options.map((option, idx) => (
        <Option
          key={idx}
          $state={getOptionState(idx)}
          $disabled={submitted}
        >
          <input
            type="radio"
            name={question.id}
            checked={selectedAnswer === idx}
            onChange={() => onSelect(idx)}
            disabled={submitted}
          />
          {option}
        </Option>
      ))}
      {submitted && (
        <ExplanationBox>
          {question.explanation}
        </ExplanationBox>
      )}
    </Wrapper>
  );
}
