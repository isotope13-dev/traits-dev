#include <stdint.h>
#include <string.h>

#define DEVICE_MAC_ADDR 0x76000

extern void flash_read_page(uint32_t addr, uint32_t len, uint8_t *buf);
extern void mesh_security_enable(int enable);
extern int bls_ll_setAdvData(uint8_t *data, uint8_t len);

void init_ble_beacon(void) {
    uint8_t adv_pkt[31];
    uint8_t dev_mac[6];

    mesh_security_enable(1);
    flash_read_page(DEVICE_MAC_ADDR, sizeof(dev_mac), dev_mac);

    memset(adv_pkt, 0, sizeof(adv_pkt));
    adv_pkt[0] = 0x02;
    adv_pkt[1] = 0x01;
    adv_pkt[2] = 0x06;
    adv_pkt[3] = 10;
    adv_pkt[4] = 0x09;
    memcpy(&adv_pkt[5], "SmartBulb", 9);

    bls_ll_setAdvData(adv_pkt, 14);
}
