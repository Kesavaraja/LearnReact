import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { tableOfContents } from '../../data/tableOfContents';
import { useProgress } from '../../context/ProgressContext';

const SidebarWrapper = styled.aside`
  width: 300px;
  min-width: 300px;
  background: ${({ theme }) => theme.sidebarBg};
  border-right: 1px solid ${({ theme }) => theme.border};
  height: 100vh;
  position: sticky;
  top: 0;
  overflow-y: auto;
  transition: transform 0.3s ease;

  @media (max-width: 768px) {
    position: fixed;
    z-index: 100;
    transform: translateX(${({ $isOpen }) => ($isOpen ? '0' : '-100%')});
  }
`;

const Logo = styled.div`
  padding: 20px 24px;
  font-size: 1.3rem;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  display: flex;
  align-items: center;
  gap: 8px;

  span {
    color: ${({ theme }) => theme.text};
    font-weight: 400;
    font-size: 0.9rem;
  }
`;

const SearchBox = styled.input`
  width: calc(100% - 32px);
  margin: 12px 16px;
  padding: 8px 12px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 6px;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  font-size: 0.85rem;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
  }

  &::placeholder {
    color: ${({ theme }) => theme.textSecondary};
  }
`;

const Section = styled.div`
  margin-bottom: 4px;
`;

const SectionHeader = styled.button`
  width: 100%;
  padding: 10px 16px;
  background: none;
  border: none;
  color: ${({ theme }) => theme.text};
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-align: left;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
  }

  .arrow {
    font-size: 0.7rem;
    transition: transform 0.2s;
    transform: rotate(${({ $expanded }) => ($expanded ? '90deg' : '0deg')});
  }
`;

const TopicList = styled.div`
  overflow: hidden;
  max-height: ${({ $expanded }) => ($expanded ? '1000px' : '0')};
  transition: max-height 0.3s ease;
`;

const TopicLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 16px 7px 28px;
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.85rem;
  text-decoration: none;
  transition: all 0.15s;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    color: ${({ theme }) => theme.text};
    text-decoration: none;
  }

  &.active {
    background: ${({ theme }) => theme.primary}15;
    color: ${({ theme }) => theme.primary};
    font-weight: 500;
    border-right: 3px solid ${({ theme }) => theme.primary};
  }
`;

const StatusDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${({ $status, theme }) =>
    $status === 'completed' ? theme.success :
    $status === 'in-progress' ? theme.warning :
    theme.border};
`;

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const { getTopicStatus } = useProgress();
  const [search, setSearch] = useState('');
  const [expandedSections, setExpandedSections] = useState(() => {
    const current = location.pathname.split('/')[1];
    return current ? { [current]: true } : { fundamentals: true };
  });

  const toggleSection = (id) => {
    setExpandedSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredTOC = search.trim()
    ? tableOfContents.map(section => ({
        ...section,
        topics: section.topics.filter(t =>
          t.title.toLowerCase().includes(search.toLowerCase())
        ),
      })).filter(s => s.topics.length > 0)
    : tableOfContents;

  return (
    <SidebarWrapper $isOpen={isOpen}>
      <Logo>
        React Learn <span>A to Z</span>
      </Logo>
      <SearchBox
        type="text"
        placeholder="Search topics..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      {filteredTOC.map(section => (
        <Section key={section.id}>
          <SectionHeader
            $expanded={expandedSections[section.id] || search.trim()}
            onClick={() => toggleSection(section.id)}
          >
            {section.title}
            <span className="arrow">&#9654;</span>
          </SectionHeader>
          <TopicList $expanded={expandedSections[section.id] || search.trim()}>
            {section.topics.map(topic => (
              <TopicLink
                key={topic.id}
                to={topic.path}
                onClick={onClose}
              >
                <StatusDot $status={getTopicStatus(topic.id)} />
                {topic.title}
              </TopicLink>
            ))}
          </TopicList>
        </Section>
      ))}
    </SidebarWrapper>
  );
}
