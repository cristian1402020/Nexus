const providers = [
  require("../providers/tioanime"),
  require("../providers/hianime"),
  require("../providers/kickassanime"),
  require("../providers/reanime"),
  require("../providers/avanime1")
];

async function findStreams(args) {
  // Cada proveedor debe devolver streams directos autorizados y reproducibles.
  // Fallos individuales no deben impedir que respondan los demás proveedores.
  const results = await Promise.allSettled(
    providers.map(provider => provider.searchEpisode(args))
  );

  return results
    .filter(result => result.status === "fulfilled")
    .flatMap(result => result.value || []);
}

module.exports = { findStreams };
