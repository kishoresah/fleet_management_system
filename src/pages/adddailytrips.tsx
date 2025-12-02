import { CONFIG } from 'src/config-global';

import { AddDailyTrip } from 'src/sections/dailytrips/add/trips-add';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <title>{`Trips - ${CONFIG.appName}`}</title>

      <AddDailyTrip />
    </>
  );
}
