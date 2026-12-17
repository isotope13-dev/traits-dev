// A client records who turned on disappearing messages: the local user.
const disappearingMode = {
    initiator: 1,
    trigger: 1,
    initiatedByMe: true,
    initiatedByUser: true,
    initiatedByAdmin: false,
};

module.exports = { disappearingMode };
