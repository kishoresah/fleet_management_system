import { CONFIG } from 'src/config-global';

import { TripView } from 'src/sections/dailytrips/view';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <title>{`Trips - ${CONFIG.appName}`}</title>

      <TripView />
    </>
  );
}
