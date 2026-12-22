package fixture
var body = `<!DOCTYPE r [<!ENTITY a "1"><!ENTITY b "&a;&a;&a;&a;&a;&a;">]><r>&b;</r>`
