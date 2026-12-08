import React from 'react';
import { Badge } from '@bruceblay/materia-ui';
import { useLocation } from 'react-router';

const routeLabels: Record<string, string> = {
  '/': 'home',
  '/experience': 'experience',
  '/hobbies': 'hobbies',
  '/asher-zone': 'asher zone',
};

const DynamicChip: React.FC = () => {
  const { pathname } = useLocation();
  const label = routeLabels[pathname] ?? pathname.split('/')[1];

  return <Badge variant="cyan">{label}</Badge>;
};

export default DynamicChip;
