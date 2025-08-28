import React from 'react';
import Head from 'next/head';
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Header = styled.header`
  padding: 1rem;
  background-color: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
`;

const Main = styled.main`
  flex: 1;
  padding: 1rem;
`;

const Footer = styled.footer`
  padding: 1rem;
  background-color: #f8f9fa;
  border-top: 1px solid #e9ecef;
  text-align: center;
`;

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title = 'UI Generator' }) => {
  return (
    <Container>
      <Head>
        <title>{title}</title>
        <meta name="description" content="Generate UI from text descriptions" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <Header>
        <h1>UI Generator</h1>
      </Header>
      
      <Main>{children}</Main>
      
      <Footer>
        <p>UI Generator &copy; {new Date().getFullYear()}</p>
      </Footer>
    </Container>
  );
};

export default Layout;

// Made with Bob
