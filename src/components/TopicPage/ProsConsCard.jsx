import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Card = styled.section`
  margin: 28px 0;
  padding: 20px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 10px;
  background: ${({ theme }) => theme.cardBg};
`;

const Heading = styled.h2`
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 16px;
  color: ${({ theme }) => theme.text};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;

const Column = styled.div`
  padding: 14px 16px;
  border-radius: 8px;
  border-left: 4px solid ${({ $variant, theme }) =>
    $variant === 'pros' ? theme.success : theme.danger};
  background: ${({ $variant, theme }) =>
    $variant === 'pros' ? `${theme.success}10` : `${theme.danger}10`};
`;

const ColTitle = styled.h3`
  font-size: 0.9rem;
  font-weight: 700;
  margin-bottom: 8px;
  color: ${({ $variant, theme }) =>
    $variant === 'pros' ? theme.success : theme.danger};
`;

const List = styled.ul`
  margin: 0;
  padding-left: 18px;
  font-size: 0.88rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.text};

  li + li {
    margin-top: 6px;
  }
`;

const OvercomeBox = styled.div`
  padding: 14px 16px;
  border-radius: 8px;
  border-left: 4px solid ${({ theme }) => theme.primaryDark};
  background: ${({ theme }) => theme.primary}12;
`;

const OvercomeTitle = styled.h3`
  font-size: 0.9rem;
  font-weight: 700;
  margin-bottom: 10px;
  color: ${({ theme }) => theme.primaryDark};
`;

const OvercomeList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const OvercomeItem = styled.div`
  font-size: 0.88rem;
  line-height: 1.5;
  color: ${({ theme }) => theme.text};
`;

const TopicLink = styled(Link)`
  font-weight: 600;
  color: ${({ theme }) => theme.primaryDark};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export default function ProsConsCard({ prosCons }) {
  if (!prosCons) return null;
  const { pros = [], cons = [], overcomeBy = [] } = prosCons;

  return (
    <Card aria-label="Pros, Cons, and Overcoming Topics">
      <Heading>Pros, Cons &amp; What Overcomes It</Heading>
      <Grid>
        {pros.length > 0 && (
          <Column $variant="pros">
            <ColTitle $variant="pros">✓ Pros</ColTitle>
            <List>
              {pros.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </List>
          </Column>
        )}
        {cons.length > 0 && (
          <Column $variant="cons">
            <ColTitle $variant="cons">✕ Cons &amp; Limitations</ColTitle>
            <List>
              {cons.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </List>
          </Column>
        )}
      </Grid>

      {overcomeBy.length > 0 && (
        <OvercomeBox>
          <OvercomeTitle>→ Topics That Help Overcome These Cons</OvercomeTitle>
          <OvercomeList>
            {overcomeBy.map((item, i) => (
              <OvercomeItem key={i}>
                <TopicLink to={item.path}>{item.title}</TopicLink>
                {' — '}
                <span>{item.reason}</span>
              </OvercomeItem>
            ))}
          </OvercomeList>
        </OvercomeBox>
      )}
    </Card>
  );
}
