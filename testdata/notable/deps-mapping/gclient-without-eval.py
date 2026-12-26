"""Describe checkout pins without executing their source."""
path = "checkout/DEPS"
namespace = {"Var": lambda name: name}
pins = namespace.get('deps')
