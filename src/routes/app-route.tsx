import React from 'react';
import { RouteObject } from 'react-router-dom';

import { NotFoundPage } from '@/core/error';

const appRoutes: Array<RouteObject> = [
  {
    path: '/',
    element: (
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-2xl font-semibold">Cybar AI UI</h1>
      </div>
    ),
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export default appRoutes;
