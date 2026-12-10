import styled from 'styled-components';
import { useTheme } from '../../context/ThemeContext';
import { useProgress } from '../../context/ProgressContext';

const Bar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px;
  background: ${({ theme }) => theme.bgSecondary};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  position: sticky;
  top: 0;
  z-index: 50;
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${({ theme }) => theme.text};
  font-size: 1.5rem;
  cursor: pointer;
  padding: 4px;

  @media (max-width: 768px) {
    display: block;
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const ProgressInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.textSecondary};

  @media (max-width: 480px) {
    display: none;
  }
`;

const ProgressBarOuter = styled.div`
  width: 120px;
  height: 6px;
  background: ${({ theme }) => theme.border};
  border-radius: 3px;
  overflow: hidden;
`;

const ProgressBarInner = styled.div`
  height: 100%;
  width: ${({ $pct }) => $pct}%;
  background: ${({ theme }) => theme.success};
  border-radius: 3px;
  transition: width 0.3s ease;
`;

const ThemeToggle = styled.button`
  background: ${({ theme }) => theme.bg};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  border-radius: 8px;
  padding: 6px 12px;
  cursor: pointer;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }
`;

export default function TopBar({ onMenuClick }) {
  const { isDark, toggleTheme } = useTheme();
  const { overallProgress } = useProgress();

  return (
    <Bar>
      <Left>
        <MenuButton onClick={onMenuClick}>&#9776;</MenuButton>
      </Left>
      <Right>
        <ProgressInfo>
          {overallProgress.completed}/{overallProgress.total} topics
          <ProgressBarOuter>
            <ProgressBarInner $pct={overallProgress.percentage} />
          </ProgressBarOuter>
          {overallProgress.percentage}%
        </ProgressInfo>
        <ThemeToggle onClick={toggleTheme}>
          {isDark ? '☀️' : '🌙'}
        </ThemeToggle>
      </Right>
    </Bar>
  );
}
