import React from 'react';
import SectionContainer from '../../components/SectionContainer/SectionContainer';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';

const NotFound = () => {
  return (
    <SectionContainer>
      <div style={{ textAlign: 'center', padding: '6rem 0' }}>
        <h1>404 - Page Not Found</h1>
        <p style={{ marginBottom: '2rem' }}>The page you are looking for does not exist.</p>
        <Link to="/">
          <Button variant="primary">Return Home</Button>
        </Link>
      </div>
    </SectionContainer>
  );
};

export default NotFound;
