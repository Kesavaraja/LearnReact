import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { tableOfContents } from '../data/tableOfContents';
import { useProgress } from '../context/ProgressContext';

const Wrapper = styled.div`
  max-width: 800px;
`;

const Hero = styled.div`
  margin-bottom: 40px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 12px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.textSecondary};
  line-height: 1.7;
  max-width: 600px;
`;

const StatsRow = styled.div`
  display: flex;
  gap: 16px;
  margin: 24px 0 40px;
  flex-wrap: wrap;
`;

const StatCard = styled.div`
  padding: 16px 24px;
  border-radius: 12px;
  background: ${({ theme }) => theme.cardBg};
  border: 1px solid ${({ theme }) => theme.border};
  min-width: 140px;
`;

const StatValue = styled.div`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({ $color, theme }) => $color || theme.primary};
`;

const StatLabel = styled.div`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.textSecondary};
  margin-top: 2px;
`;

const SectionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 16px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const SectionCard = styled.div`
  padding: 20px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.cardBg};
  transition: all 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: ${({ theme }) => theme.shadow};
  }
`;

const SectionTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 8px;
  color: ${({ theme }) => theme.text};
`;

const SectionMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`;

const TopicCount = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.textSecondary};
`;

const ProgressBadge = styled.span`
  font-size: 0.75rem;
  padding: 2px 8px;
  border-radius: 10px;
  font-weight: 600;
  background: ${({ $pct, theme }) =>
    $pct === 100 ? `${theme.success}20` :
    $pct > 0 ? `${theme.warning}20` :
    `${theme.border}`};
  color: ${({ $pct, theme }) =>
    $pct === 100 ? theme.success :
    $pct > 0 ? theme.warning :
    theme.textSecondary};
`;

const TopicLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const TopicChip = styled(Link)`
  font-size: 0.78rem;
  padding: 4px 10px;
  border-radius: 6px;
  background: ${({ $completed, theme }) =>
    $completed ? `${theme.success}15` : theme.bgSecondary};
  color: ${({ $completed, theme }) =>
    $completed ? theme.success : theme.textSecondary};
  border: 1px solid ${({ $completed, theme }) =>
    $completed ? `${theme.success}30` : theme.border};
  text-decoration: none;
  transition: all 0.15s;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
    text-decoration: none;
  }
`;

const ContinueSection = styled.div`
  margin: 24px 0 40px;
  padding: 20px;
  border-radius: 12px;
  background: ${({ theme }) => theme.primary}10;
  border: 1px solid ${({ theme }) => theme.primary}30;
`;

const ContinueTitle = styled.h3`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 8px;
`;

const ContinueLink = styled(Link)`
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  text-decoration: none;
  &:hover { color: ${({ theme }) => theme.primary}; }
`;

export default function Home() {
  const { progress, overallProgress, getTopicStatus } = useProgress();

  const getSectionProgress = (section) => {
    const completed = section.topics.filter(t => getTopicStatus(t.id) === 'completed').length;
    return { completed, total: section.topics.length, pct: Math.round((completed / section.topics.length) * 100) };
  };

  const totalQuizzes = Object.keys(progress.quizScores).length;

  return (
    <Wrapper>
      <Hero>
        <Title>Learn React A to Z</Title>
        <Subtitle>
          A comprehensive, interactive course covering every React concept from fundamentals
          to advanced patterns. Includes interview-ready quiz questions and real-world code examples.
        </Subtitle>
      </Hero>

      <StatsRow>
        <StatCard>
          <StatValue>{overallProgress.total}</StatValue>
          <StatLabel>Topics</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue $color={overallProgress.percentage > 0 ? undefined : undefined}>
            {overallProgress.completed}
          </StatValue>
          <StatLabel>Completed</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{totalQuizzes}</StatValue>
          <StatLabel>Quizzes Taken</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{overallProgress.percentage}%</StatValue>
          <StatLabel>Progress</StatLabel>
        </StatCard>
      </StatsRow>

      {progress.lastVisited && (
        <ContinueSection>
          <ContinueTitle>Continue Learning</ContinueTitle>
          <ContinueLink to={progress.lastVisited}>
            Resume where you left off →
          </ContinueLink>
        </ContinueSection>
      )}

      <h2 style={{ fontSize: '1.3rem', marginBottom: '20px' }}>Course Sections</h2>
      <SectionsGrid>
        {tableOfContents.map(section => {
          const sp = getSectionProgress(section);
          return (
            <SectionCard key={section.id}>
              <SectionMeta>
                <TopicCount>{sp.total} topics</TopicCount>
                <ProgressBadge $pct={sp.pct}>
                  {sp.pct === 100 ? 'Complete' : sp.pct > 0 ? `${sp.pct}%` : 'Not started'}
                </ProgressBadge>
              </SectionMeta>
              <SectionTitle>{section.title}</SectionTitle>
              <TopicLinks>
                {section.topics.map(topic => (
                  <TopicChip
                    key={topic.id}
                    to={topic.path}
                    $completed={getTopicStatus(topic.id) === 'completed'}
                  >
                    {topic.title}
                  </TopicChip>
                ))}
              </TopicLinks>
            </SectionCard>
          );
        })}
      </SectionsGrid>
    </Wrapper>
  );
}
