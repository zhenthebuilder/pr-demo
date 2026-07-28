function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function reverse(s) {
  return [...s].reverse().join('')
}

module.exports = { capitalize, reverse }
