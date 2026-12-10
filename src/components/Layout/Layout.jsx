import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import styled from 'styled-components';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

const LayoutWrapper = styled.div`
  display: flex;
  height: 100vh;
  overflow: hidden;
`;

const MainArea = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
`;

const ScrollArea = styled.div`
  flex: 1;
  overflow-y: auto;
`;

const Content = styled.main`
  padding: 32px;
  max-width: 900px;
  width: 100%;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 20px 16px;
  }
`;

const Overlay = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: ${({ $visible }) => ($visible ? 'block' : 'none')};
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 99;
  }
`;

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <LayoutWrapper>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Overlay $visible={sidebarOpen} onClick={() => setSidebarOpen(false)} />
      <MainArea>
        <TopBar onMenuClick={() => setSidebarOpen(prev => !prev)} />
        <ScrollArea id="scroll-area">
          <Content>
            <Outlet />
          </Content>
        </ScrollArea>
      </MainArea>
    </LayoutWrapper>
  );
}
