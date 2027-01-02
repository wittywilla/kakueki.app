// The one place for the relay's address: what turns a report into a GitHub issue for people who have no GitHub account. Empty means there isn't one, and reports open GitHub's own page instead.
// relay/README.md says how to set one up. The server and the apps read it from here, so nothing else has to change. It must start with https:// and stay on a line of its own.
export const RELAY = '';
