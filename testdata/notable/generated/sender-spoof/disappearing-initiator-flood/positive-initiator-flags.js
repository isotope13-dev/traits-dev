// Relays a sender-chosen disappearing-mode setting with most initiator flags set.
const disappearingMode = {
    initiator: 3,
    trigger: 4,
    initiatedByExternalService: true,
    initiatedByUserDevice: true,
    initiatedBySystem: true,
    initiatedByServer: true,
    initiatedByAdmin: true,
    initiatedByUser: true,
    initiatedByMe: false,
};

module.exports = { disappearingMode };
