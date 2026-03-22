import { Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './layouts/dashboard-layout';
import { OverviewPage } from '@/pages/overview';
import { FileBrowserPage } from '@/pages/file-browser';
import { TrackingDetailPage } from '@/pages/tracking-detail';
import { ROUTES } from '@/shared/config';

export function AppRouter(): JSX.Element {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path={ROUTES.OVERVIEW} element={<OverviewPage />} />
        <Route path={ROUTES.FILES} element={<FileBrowserPage />} />
        <Route path={ROUTES.TRACKING} element={<TrackingDetailPage />} />
      </Route>
    </Routes>
  );
}
