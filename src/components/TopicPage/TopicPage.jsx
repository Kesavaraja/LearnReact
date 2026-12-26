import { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import CodeExample from './CodeExample';
import ProsConsCard from './ProsConsCard';
import Quiz from '../Quiz/Quiz';
import { useProgress } from '../../context/ProgressContext';
import { getTopicMeta, getAdjacentTopics } from '../../data/tableOfContents';
import { getTopicData } from '../../data/topics';

const PageWrapper = styled.div``;

const Breadcrumb = styled.div`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.textSecondary};
  margin-bottom: 8px;

  a {
    color: ${({ theme }) => theme.textSecondary};
    &:hover { color: ${({ theme }) => theme.primary}; }
  }
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 8px;
  color: ${({ theme }) => theme.text};
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
`;

const DiffBadge = styled.span`
  font-size: 0.75rem;
  padding: 3px 10px;
  border-radius: 12px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${({ $level, theme }) =>
    $level === 'beginner' ? `${theme.success}20` :
    $level === 'intermediate' ? `${theme.warning}20` :
    `${theme.danger}20`};
  color: ${({ $level, theme }) =>
    $level === 'beginner' ? theme.success :
    $level === 'intermediate' ? theme.warning :
    theme.danger};
`;

const TimeEstimate = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.textSecondary};
`;

const TextBlock = styled.div`
  font-size: 0.95rem;
  line-height: 1.8;
  color: ${({ theme }) => theme.text};
  margin-bottom: 16px;

  p { margin-bottom: 12px; }
`;

const TipBox = styled.div`
  padding: 14px 18px;
  margin: 16px 0;
  border-left: 4px solid ${({ theme }) => theme.success};
  background: ${({ theme }) => theme.success}10;
  border-radius: 0 8px 8px 0;
  font-size: 0.9rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.text};
`;

const WarningBox = styled.div`
  padding: 14px 18px;
  margin: 16px 0;
  border-left: 4px solid ${({ theme }) => theme.warning};
  background: ${({ theme }) => theme.warning}10;
  border-radius: 0 8px 8px 0;
  font-size: 0.9rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.text};
`;

const NavFooter = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.border};
  gap: 16px;
`;

const NavButton = styled(Link)`
  flex: 1;
  padding: 14px 18px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    text-decoration: none;
  }
`;

const NavLabel = styled.div`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.textSecondary};
  margin-bottom: 4px;
`;

const NavTitle = styled.div`
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
`;

const CompleteButton = styled.button`
  display: block;
  margin: 24px auto 0;
  padding: 10px 24px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  border: ${({ $completed, theme }) => $completed ? `1px solid ${theme.success}` : `1px solid ${theme.border}`};
  background: ${({ $completed, theme }) => $completed ? `${theme.success}15` : 'transparent'};
  color: ${({ $completed, theme }) => $completed ? theme.success : theme.text};

  &:hover {
    border-color: ${({ theme }) => theme.success};
  }
`;

const NotFound = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.textSecondary};

  h2 {
    font-size: 1.5rem;
    margin-bottom: 8px;
    color: ${({ theme }) => theme.text};
  }
`;

export default function TopicPage() {
  const { sectionSlug, topicSlug } = useParams();
  const { getTopicStatus, markTopicComplete, markTopicIncomplete, setLastVisited } = useProgress();

  const meta = getTopicMeta(sectionSlug, topicSlug);
  const topicData = getTopicData(sectionSlug, topicSlug);
  const adjacent = getAdjacentTopics(sectionSlug, topicSlug);

  const setLastVisitedRef = useRef(setLastVisited);
  setLastVisitedRef.current = setLastVisited;

  useEffect(() => {
    setLastVisitedRef.current(`/${sectionSlug}/${topicSlug}`);
    const scrollEl = document.getElementById('scroll-area');
    if (scrollEl) scrollEl.scrollTop = 0;
    else window.scrollTo(0, 0);
  }, [sectionSlug, topicSlug]);

  if (!meta) {
    return (
      <NotFound>
        <h2>Topic Not Found</h2>
        <p>The requested topic does not exist.</p>
        <Link to="/">Go Home</Link>
      </NotFound>
    );
  }

  if (!topicData) {
    return (
      <PageWrapper>
        <Breadcrumb>
          <Link to="/">Home</Link> / {meta.sectionTitle} / {meta.title}
        </Breadcrumb>
        <Title>{meta.title}</Title>
        <TextBlock>
          <p>This topic is coming soon! Content is being prepared.</p>
        </TextBlock>
        <NavFooterComponent adjacent={adjacent} />
      </PageWrapper>
    );
  }

  const status = getTopicStatus(meta.id);
  const isCompleted = status === 'completed';

  const handleToggleComplete = () => {
    if (isCompleted) {
      markTopicIncomplete(meta.id);
    } else {
      markTopicComplete(meta.id);
    }
  };

  return (
    <PageWrapper>
      <Breadcrumb>
        <Link to="/">Home</Link> / {meta.sectionTitle} / {meta.title}
      </Breadcrumb>
      <Title>{topicData.title}</Title>
      <MetaRow>
        <DiffBadge $level={topicData.difficulty}>{topicData.difficulty}</DiffBadge>
        {topicData.estimatedMinutes && (
          <TimeEstimate>{topicData.estimatedMinutes} min read</TimeEstimate>
        )}
      </MetaRow>

      {topicData.content.map((block, idx) => {
        switch (block.type) {
          case 'text':
            return <TextBlock key={idx} dangerouslySetInnerHTML={{ __html: block.body.replace(/\n/g, '<br/>') }} />;
          case 'code':
            return (
              <CodeExample
                key={idx}
                code={block.code}
                language={block.language || 'jsx'}
                title={block.title}
                explanation={block.explanation}
              />
            );
          case 'tip':
            return <TipBox key={idx}>{block.body}</TipBox>;
          case 'warning':
            return <WarningBox key={idx}>{block.body}</WarningBox>;
          default:
            return null;
        }
      })}

      <ProsConsCard prosCons={topicData.prosCons} />

      {topicData.quiz && topicData.quiz.length > 0 && (
        <Quiz key={meta.id} questions={topicData.quiz} topicId={meta.id} />
      )}

      <CompleteButton $completed={isCompleted} onClick={handleToggleComplete}>
        {isCompleted ? '✓ Completed' : 'Mark as Complete'}
      </CompleteButton>

      <NavFooterComponent adjacent={adjacent} />
    </PageWrapper>
  );
}

function NavFooterComponent({ adjacent }) {
  return (
    <NavFooter>
      {adjacent.prev ? (
        <NavButton to={adjacent.prev.path}>
          <NavLabel>← Previous</NavLabel>
          <NavTitle>{adjacent.prev.title}</NavTitle>
        </NavButton>
      ) : <div />}
      {adjacent.next ? (
        <NavButton to={adjacent.next.path} style={{ textAlign: 'right' }}>
          <NavLabel>Next →</NavLabel>
          <NavTitle>{adjacent.next.title}</NavTitle>
        </NavButton>
      ) : <div />}
    </NavFooter>
  );
}
