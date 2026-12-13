// Double Up for omp: the shared adapter bound to this host's config
// directory. Everything else lives in @doubleuptech/doubleup-core.

import { getAgentDir } from '@oh-my-pi/pi-coding-agent'
import { doubleupPiExtension } from '@doubleuptech/doubleup-core/pi'

export default doubleupPiExtension({ harness: 'omp', agentDir: getAgentDir })
