import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;
  padding: 40px;
`;

const Code = styled.div`
  font-size: 6rem;
  font-weight: 800;
  color: ${({ theme }) => theme.primary};
  opacity: 0.3;
`;

const Message = styled.h2`
  font-size: 1.3rem;
  margin-bottom: 8px;
`;

const Sub = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  margin-bottom: 24px;
`;

const HomeLink = styled(Link)`
  padding: 10px 24px;
  background: ${({ theme }) => theme.primary};
  color: #000;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  &:hover { opacity: 0.9; text-decoration: none; }
`;

export default function NotFound() {
  return (
    <Wrapper>
      <Code>404</Code>
      <Message>Page Not Found</Message>
      <Sub>The page you're looking for doesn't exist.</Sub>
      <HomeLink to="/">Go Home</HomeLink>
    </Wrapper>
  );
}
