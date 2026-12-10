import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import styled from 'styled-components';
import { useTheme } from '../../context/ThemeContext';

const Wrapper = styled.div`
  margin: 20px 0;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.border};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  background: ${({ theme }) => theme.codeBg};
  border-bottom: 1px solid ${({ theme }) => theme.border};
`;

const Title = styled.span`
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.textSecondary};
`;

const LangBadge = styled.span`
  font-size: 0.7rem;
  padding: 2px 8px;
  background: ${({ theme }) => theme.primary}20;
  color: ${({ theme }) => theme.primary};
  border-radius: 4px;
  font-weight: 600;
  text-transform: uppercase;
`;

const CopyButton = styled.button`
  background: none;
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.textSecondary};
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    color: ${({ theme }) => theme.text};
    border-color: ${({ theme }) => theme.primary};
  }
`;

const Explanation = styled.p`
  padding: 12px 16px;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.textSecondary};
  background: ${({ theme }) => theme.codeBg};
  border-top: 1px solid ${({ theme }) => theme.border};
  line-height: 1.5;
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export default function CodeExample({ code, language = 'jsx', title, explanation }) {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Wrapper>
      <Header>
        <HeaderLeft>
          {title && <Title>{title}</Title>}
          <LangBadge>{language}</LangBadge>
        </HeaderLeft>
        <CopyButton onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </CopyButton>
      </Header>
      <SyntaxHighlighter
        language={language}
        style={isDark ? oneDark : oneLight}
        showLineNumbers
        customStyle={{
          margin: 0,
          borderRadius: 0,
          fontSize: '0.85rem',
        }}
      >
        {code}
      </SyntaxHighlighter>
      {explanation && <Explanation>{explanation}</Explanation>}
    </Wrapper>
  );
}
