// Flatten nested arrays from @raycast/eslint-config
// (raycast.configs.recommended is an array but not spread in the config)
module.exports = require("@raycast/eslint-config").flat();
