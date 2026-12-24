export const subdomains = {
  "koz": "koz",
  "sancak": "sancak",
  "Argus-Second-Eye": "argussecondeye",
  "OdyssNet": "odyssnet",
  "DollarBars": "dollarbars",
  "The_Key": "thekey",
  "AlienLifeEngine": "alienlife",
  "llm-edge-bench": "bench",
  "sample-ol": "gis",
  "Trade-Evo-Lab": "tradeevo",
  "basira": "basira",
  "EMNS": "emns",
  "UTI": "uti",
  "who-put-this-here": "whoputthishere",
  "Charlie7": "charlie7",
  "WebRTC-Sunucusuz-Chat": "chat"
};
export function live(repo) {
  const name = subdomains[repo];
  if (!name) throw Error('Missing project host for '+repo);
  return `https://${name}.cahitkarahan.com/`;
}
