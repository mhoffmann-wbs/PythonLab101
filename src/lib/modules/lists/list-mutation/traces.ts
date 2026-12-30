// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs lists/list-mutation`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `alias` is a second name for the playlist, `saved` a copy.
	playlist: {
		code: String.raw`playlist = ["intro", "song"]
alias = playlist
alias.append("outro")
print(playlist)
saved = playlist.copy()
playlist[0] = "opener"
print(saved)
print(playlist)
print(alias)`
	},
	// `+=` changes the shared list in place; `plan = plan + [...]` builds a new list and moves only
	// `plan`, so `week` stays behind.
	plusEquals: {
		code: String.raw`week = ["mon", "tue"]
plan = week
plan += ["wed"]
print(week, plan is week)
plan = plan + ["thu"]
print(week, plan is week)`
	}
} satisfies Record<string, TraceSpec>;
