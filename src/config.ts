import categories from './categories';
import globalGroups from './globalGroups';
import apps from './rawApps';
import type { RawSubscription } from './types';

const distUrl =
  'https://raw.githubusercontent.com/lancy69/gkd-subscription/main/dist';

const subsConfig: RawSubscription = {
  id: 0,
  version: 0,
  name: 'Default Subscription',
  author: 'lancy69',
  supportUri: 'https://github.com/lancy69/gkd-subscription',
  updateUrl: `${distUrl}/gkd.json5`,
  checkUpdateUrl: `${distUrl}/gkd.version.json`,
  globalGroups,
  categories,
  apps,
};

export default subsConfig;
