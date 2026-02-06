import { accountTools } from "./account/index.js";
import { containerDomainsTools } from "./container-domains/index.js";
import { containerProxyFilesTools } from "./container-proxy-files/index.js";
import { containerSchedulesTools } from "./container-schedules/index.js";
import { containersTools } from "./containers/index.js";
import { containersAnalyticsTools } from "./containers-analytics/index.js";
import { containersResourcesTools } from "./containers-resources/index.js";
import { resourceTools } from "./resource/index.js";

export const tools = [
  ...containersTools,
  ...containerProxyFilesTools,
  ...containerDomainsTools,
  ...containerSchedulesTools,
  ...containersAnalyticsTools,
  ...containersResourcesTools,
  ...resourceTools,
  ...accountTools,
];