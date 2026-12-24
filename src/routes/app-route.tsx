import React from 'react';
import { RouteObject } from 'react-router-dom';

import { NotFoundPage } from '@/core/error';
import LandingPage from '@/features/landing/pages/LandingPage';

const appRoutes: Array<RouteObject> = [
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export default appRoutes;
