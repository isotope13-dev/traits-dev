// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";

contract GovernanceUpgradeForkTest is Test {
    address constant MULTISIG = 0x1111111111111111111111111111111111111111;
    address constant PROXY = 0x2222222222222222222222222222222222222222;
    address constant NEW_IMPL = 0x3333333333333333333333333333333333333333;

    function setUp() public {
        vm.createSelectFork(vm.envString("MAINNET_RPC_URL"));
    }

    function testUpgradeImplementation() public {
        vm.startPrank(MULTISIG);
        (bool ok, bytes memory ret) = PROXY.call(
            abi.encodeWithSignature("upgradeToAndCall(address,bytes)", NEW_IMPL, "")
        );
        if (!ok) assembly { revert(add(ret, 32), mload(ret)) }
        vm.stopPrank();
        assertTrue(ok);
    }
}
